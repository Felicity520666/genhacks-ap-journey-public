import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createLeague } from './league.mjs';
import { createLeagueServer } from '../league-server.mjs';

async function harness(t) {
  let time = 1_000_000;
  const league = createLeague({ now: () => time, answerMs: 90_000, synthesisMs: 60_000, reviewMs: 30_000 });
  const server = createLeagueServer({ league });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve())));
  const base = 'http://127.0.0.1:' + server.address().port;

  function client() {
    let identity;
    async function call(path, body, status = 200) {
      const response = await fetch(base + path, {
        method: body ? 'POST' : 'GET', body: body ? JSON.stringify(body) : undefined,
        headers: { ...(body ? { 'Content-Type': 'application/json' } : {}),
          ...(identity ? { Authorization: 'Bearer ' + identity.token } : {}) },
      });
      const result = await response.json();
      assert.equal(response.status, status, JSON.stringify(result));
      if (result.identity) identity = result.identity;
      return result.state ?? result;
    }
    return {
      create: (name, mode) => call('/api/rooms', { name, mode }, 201),
      join: (code, name, status = 200) => call('/api/rooms/' + code + '/join', { name }, status),
      state: (code = identity.code, status = 200) => call('/api/rooms/' + code, undefined, status),
      act: (action, index, answer, status = 200) =>
        call('/api/rooms/' + identity.code + '/action', { action, index, answer }, status),
      resume: saved => { identity = structuredClone(saved); },
      save: () => structuredClone(identity),
    };
  }
  return { client, base, elapse: ms => { time += ms; } };
}

async function start(h, mode) {
  const host = h.client();
  const guest = h.client();
  const lobby = await host.create('Mina', mode);
  assert.equal(lobby.phase, 'lobby');
  await host.act('start', null, undefined, 409);
  await guest.join(lobby.code, 'Theo');
  await h.client().join(lobby.code, 'Extra', 409);
  await guest.act('start', null, undefined, 409);
  const state = await host.act('start', null);
  assert.equal(state.phase, 'solve');
  return { host, guest, first: state };
}

test('two HTTP clients finish a five-round duel, verify privacy, resume and reach a draw', async t => {
  const h = await harness(t);
  const { host, guest, first } = await start(h, 'duel');
  const page = await fetch(h.base);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /AP Journey/);
  assert.doesNotMatch(await (await fetch(h.base + '/questions.mjs')).text(), /export const duel/);
  await h.client().state(first.code, 401);
  assert.equal(first.totalRounds, 5);
  assert.deepEqual(first.question, (await guest.state()).question);
  assert.ok(!('key' in first.question) && !('explanation' in first.question));
  const locked = await host.act('answer', 0, '3');
  assert.deepEqual(locked.scores.players, [0, 0]);
  assert.equal((await host.act('answer', 0, '3')).ownAnswer, '3');
  await host.act('answer', 0, '1', 409);
  const reconnect = h.client();
  reconnect.resume(host.save());
  assert.equal((await reconnect.state()).ownAnswer, '3');
  assert.ok(!('ownAnswer' in await guest.state()));
  const reveal = await guest.act('answer', 0, '3');
  assert.equal(reveal.review.subtasks[0].key, '3');
  assert.deepEqual(reveal.scores.players, [1, 1]);
  assert.deepEqual(reveal.review, (await reconnect.state()).review);
  await reconnect.act('ready', 0);
  await guest.act('ready', 0);
  await reconnect.act('ready', 0); // delayed retry cannot advance the new round.
  assert.equal((await reconnect.state()).roundIndex, 1);
  await guest.act('answer', 0, '1', 409);
  for (const [index, key] of ['1', '4', '2', '3'].entries()) {
    const roundIndex = index + 1;
    await Promise.all([reconnect.act('answer', roundIndex, key), guest.act('answer', roundIndex, key)]);
    assert.equal((await reconnect.state()).phase, 'review');
    await Promise.all([reconnect.act('ready', roundIndex), guest.act('ready', roundIndex)]);
  }
  const final = await reconnect.state();
  assert.equal(final.phase, 'results');
  assert.deepEqual(final.scores.players, [5, 5]);
  assert.equal(final.winnerSeat, null);
  assert.equal(final.reviews.length, 5);
});

test('relay sends different evidence, scores the synthesis, and swaps roles', async t => {
  const h = await harness(t);
  const { host, guest, first } = await start(h, 'relay');
  assert.ok(first.question.table);
  assert.ok(!(await guest.state()).question.table);
  await host.act('answer', 0, '2');
  const combine = await guest.act('answer', 0, '1');
  assert.equal(combine.phase, 'synthesis');
  assert.ok(combine.evidence.every(item => !('key' in item)));
  assert.deepEqual(combine.scores.players, [0, 0]);
  assert.equal(combine.synthesisSeat, 1);
  await host.act('synthesis', 0, '1', 409);
  const reveal = await guest.act('synthesis', 0, '2');
  assert.deepEqual(reveal.scores, { players: [1, 0], team: 1, synthesis: 0 });
  assert.equal(reveal.review.synthesis.key, '1');
  await host.act('ready', 0);
  await guest.act('ready', 0);
  assert.equal((await host.state()).tableSeat, 1);
  assert.ok((await guest.state()).question.table);
  await host.act('answer', 1, '2');
  await guest.act('answer', 1, '3');
  assert.equal((await host.act('synthesis', 1, '4')).scores.synthesis, 1);
});

test('missing and late submissions resolve at the server deadline', async t => {
  const h = await harness(t);
  const { host, guest } = await start(h, 'duel');
  await host.act('answer', 0, '3');
  h.elapse(90_000);
  await guest.act('answer', 0, '3', 409);
  const review = await host.state();
  assert.equal(review.phase, 'review');
  assert.equal(review.review.subtasks[1].answer, null);
  h.elapse(30_000);
  const next = await host.state();
  assert.equal(next.roundIndex, 1);
  assert.deepEqual(next.scores.players, [1, 0]);
  h.elapse(30 * 60_000);
  assert.match((await host.state(undefined, 404)).error, /Room unavailable/);
});

test('relay reports a skipped team explanation when its timer expires', async t => {
  const h = await harness(t);
  const { host, guest } = await start(h, 'relay');
  await host.act('answer', 0, '2');
  await guest.act('answer', 0, '3');
  h.elapse(60_000);
  const view = await guest.state();
  assert.equal(view.phase, 'review');
  assert.equal(view.review.synthesis.answer, null);
  assert.equal(view.scores.team, 2);
});
