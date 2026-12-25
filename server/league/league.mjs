import { randomBytes, randomInt } from 'node:crypto';
import { duel, relay, publicQuestion } from './questions.mjs';

const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const bankVersion = 'league-v001';
const newCode = () => Array.from({ length: 6 }, () => alphabet[randomInt(alphabet.length)]).join('');

export class LeagueError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
const conflict = message => { throw new LeagueError(409, message); };

export function createLeague({ now = Date.now, answerMs = 90_000, synthesisMs = 60_000, reviewMs = 30_000,
  expireMs = 30 * 60_000, capacity = 100 } = {}) {
  const rooms = new Map();

  function reap() {
    const time = now();
    for (const [code, room] of rooms) {
      if (room.lastActionAt + expireMs <= time) rooms.delete(code);
    }
  }

  function findRoom(code) {
    reap();
    const room = rooms.get(String(code).trim().toUpperCase());
    if (!room) throw new LeagueError(404, 'Room unavailable. Check the code or start a new match.');
    return room;
  }

  function participant(room, token) {
    if (typeof token !== 'string' || !/^[a-f0-9]{48}$/.test(token)) {
      throw new LeagueError(401, 'A player token is needed to reopen this seat.');
    }
    const seat = room.players.findIndex(player => player.token === token);
    if (seat < 0) throw new LeagueError(401, 'A player token is needed to reopen this seat.');
    return seat;
  }

  function addPlayer(room, name) {
    if (typeof name !== 'string' || !name.trim() || name.trim().length > 24) {
      throw new LeagueError(400, 'Enter a display name of 1–24 characters.');
    }
    const seat = room.players.length;
    const token = randomBytes(24).toString('hex');
    room.players.push({ name: name.trim(), token });
    room.lastActionAt = now();
    return { code: room.code, seat, token };
  }

  function round(room) {
    return room.rounds[room.index];
  }

  function challenge(room, index, seat) {
    if (room.mode === 'duel') return duel[index];
    return seat === index % 2 ? relay[index].table : relay[index].equation;
  }

  function startRound(room) {
    room.rounds.push({ answers: [undefined, undefined], ready: [false, false], synthesis: undefined });
    room.phase = 'solve';
    room.deadline = now() + answerMs;
  }

  function reveal(room) {
    room.phase = 'review';
    room.deadline = now() + reviewMs;
  }

  function nextRound(room) {
    const total = room.mode === 'duel' ? duel.length : relay.length;
    if (room.index + 1 === total) {
      room.phase = 'results';
      room.deadline = null;
    } else {
      room.index++;
      startRound(room);
    }
  }

  function settle(room) {
    const time = now();
    if (room.phase === 'solve') {
      const current = round(room);
      const expired = time >= room.deadline;
      if (!expired && current.answers.some(answer => answer === undefined)) return;
      if (expired) current.answers = current.answers.map(answer => answer ?? null);
      if (room.mode === 'relay' && current.answers.every(answer => answer !== null)) {
        room.phase = 'synthesis';
        room.deadline = time + synthesisMs;
      } else {
        reveal(room);
      }
    } else if (room.phase === 'synthesis' && time >= room.deadline) {
      round(room).synthesis = null;
      reveal(room);
    } else if (room.phase === 'review' && time >= room.deadline) {
      nextRound(room);
    }
  }

  function scores(room) {
    const players = [0, 0];
    let synthesis = 0;
    room.rounds.forEach((record, index) => {
      const hidden = index === room.index && ['solve', 'synthesis'].includes(room.phase);
      if (hidden) return;
      for (const seat of [0, 1]) {
        players[seat] += Number(record.answers[seat] === challenge(room, index, seat).key);
      }
      if (room.mode === 'relay') synthesis += Number(record.synthesis === relay[index].synthesis.key);
    });
    return { players, synthesis, team: players[0] + players[1] + synthesis };
  }

  function reviewedQuestion(question, answer) {
    return { ...publicQuestion(question), answer: answer ?? null,
      correct: answer === question.key, key: question.key, explanation: question.explanation };
  }

  function buildReview(room, index) {
    const record = room.rounds[index];
    const subtasks = [0, 1].map(seat => reviewedQuestion(challenge(room, index, seat), record.answers[seat]));
    const synthesis = room.mode === 'relay' && record.synthesis !== undefined
      ? reviewedQuestion(relay[index].synthesis, record.synthesis)
      : undefined;
    return { subtasks, synthesis };
  }

  function view(room, seat) {
    const current = round(room);
    const phase = room.phase;
    const visible = {
      code: room.code, bankVersion, mode: room.mode, phase, seat,
      names: room.players.map(player => player.name),
      totalRounds: room.mode === 'duel' ? duel.length : relay.length,
      roundIndex: phase === 'lobby' ? null : room.index,
      deadline: room.deadline, serverNow: now(), scores: scores(room),
    };
    if (phase === 'lobby') return visible;
    visible.locked = current.answers.map(answer => answer !== undefined);
    if (room.mode === 'relay') {
      visible.scenario = relay[room.index].title;
      visible.tableSeat = room.index % 2;
      visible.synthesisSeat = 1 - visible.tableSeat;
    }
    if (phase === 'solve') {
      visible.question = publicQuestion(challenge(room, room.index, seat));
      visible.ownAnswer = current.answers[seat];
    } else if (phase === 'synthesis') {
      visible.evidence = current.answers.map((answer, otherSeat) => ({
        ...publicQuestion(challenge(room, room.index, otherSeat)), answer,
      }));
      visible.question = publicQuestion(relay[room.index].synthesis);
    } else if (phase === 'review') {
      visible.review = buildReview(room, room.index);
      visible.ready = [...current.ready];
    } else if (phase === 'results') {
      visible.reviews = room.rounds.map((_, index) => buildReview(room, index));
      const [left, right] = visible.scores.players;
      if (room.mode === 'duel') visible.winnerSeat = left === right ? null : Number(left < right);
    }
    return visible;
  }

  function authenticate(code, token) {
    const room = findRoom(code);
    const seat = participant(room, token);
    settle(room);
    return { room, seat };
  }

  function answerRound(room, seat, { index, answer }) {
    const record = room.rounds[index];
    if (record?.answers[seat] === answer && typeof answer === 'string') return;
    if (room.phase !== 'solve' || index !== room.index || record.answers[seat] !== undefined) {
      conflict('This answer is already locked or the round has closed.');
    }
    if (!challenge(room, index, seat).choices.some(option => option.id === answer)) {
      throw new LeagueError(400, 'Choose one of the displayed answers.');
    }
    record.answers[seat] = answer;
    settle(room);
  }

  function answerSynthesis(room, seat, { index, answer }) {
    if (room.mode !== 'relay' || seat !== 1 - index % 2) conflict('Your teammate submits the synthesis this round.');
    const record = room.rounds[index];
    if (record?.synthesis === answer && typeof answer === 'string') return;
    if (room.phase !== 'synthesis' || index !== room.index) conflict('The synthesis has closed.');
    if (!relay[index].synthesis.choices.some(option => option.id === answer)) {
      throw new LeagueError(400, 'Choose one of the displayed answers.');
    }
    record.synthesis = answer;
    reveal(room);
  }

  function ready(room, seat, { index }) {
    if (room.rounds[index]?.ready[seat]) return;
    if (room.phase !== 'review' || index !== room.index) conflict('The round is not ready for review.');
    round(room).ready[seat] = true;
    if (!round(room).ready.every(Boolean)) return;
    nextRound(room);
  }

  return {
    create(name, mode) {
      if (!['duel', 'relay'].includes(mode)) throw new LeagueError(400, 'Choose duel or relay.');
      reap();
      if (rooms.size >= capacity) throw new LeagueError(503, 'The prototype is at room capacity.');
      let code = newCode();
      while (rooms.has(code)) code = newCode();
      const room = { code, mode, players: [], phase: 'lobby', index: 0, rounds: [], deadline: null };
      const identity = addPlayer(room, name);
      rooms.set(code, room);
      return { identity, state: view(room, 0) };
    },
    join(code, name) {
      const room = findRoom(code);
      if (room.phase !== 'lobby' || room.players.length === 2) conflict('Both seats are already taken.');
      const identity = addPlayer(room, name);
      return { identity, state: view(room, 1) };
    },
    state(code, token) {
      const { room, seat } = authenticate(code, token);
      return view(room, seat);
    },
    act(code, token, command) {
      const { room, seat } = authenticate(code, token);
      // A strict round index avoids treating an old request as an answer to a new question.
      if (command.action !== 'start' &&
          (!Number.isSafeInteger(command.index) || command.index < 0 || command.index > room.index)) {
        conflict('This action does not match an active round.');
      }
      switch (command.action) {
        case 'start':
          if (seat !== 0 || room.players.length !== 2) conflict('The host starts after both players join.');
          if (room.phase === 'lobby') startRound(room);
          break;
        case 'answer': answerRound(room, seat, command); break;
        case 'synthesis': answerSynthesis(room, seat, command); break;
        case 'ready': ready(room, seat, command); break;
        default: throw new LeagueError(400, 'Unknown match action.');
      }
      room.lastActionAt = now();
      return view(room, seat);
    },
  };
}
