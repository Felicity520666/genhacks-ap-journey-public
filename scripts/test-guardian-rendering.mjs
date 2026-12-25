import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { default: GuardianResponse, normalizeMathDelimiters } =
    await server.ssrLoadModule('/src/components/GuardianResponse.tsx');

  const source = [
    '**Bold guidance** and [a helpful link](https://example.com).',
    'Inline: $x^2$, \\(\\frac{d}{dx}x^2\\), and \\(\\lim_{x\\to 0}\\frac{\\sin x}{x}=1\\).',
    '',
    '$$\\int_0^1 x^2\\,dx=\\frac13$$',
    '',
    '\\[e^{2x}=y\\]',
    '',
    '`\\(not math\\)`',
    '',
    '```latex',
    '\\[also not math\\]',
    '```',
  ].join('\n');
  const normalized = normalizeMathDelimiters(source);
  assert.ok(normalized.includes('$\\frac{d}{dx}x^2$'));
  assert.ok(normalized.includes('\n$$\n\\int_0^1 x^2\\,dx=\\frac13\n$$\n'));
  assert.ok(normalized.includes('`\\(not math\\)`'));
  assert.ok(normalized.includes('```latex\n\\[also not math\\]\n```'));

  const html = renderToStaticMarkup(h(GuardianResponse, { content: source }));
  assert.ok(html.includes('<strong>Bold guidance</strong>'));
  assert.ok(html.includes('<a href="https://example.com">a helpful link</a>'));
  assert.ok((html.match(/class="katex"/g) ?? []).length >= 5, 'all supported math delimiters render');
  assert.ok((html.match(/class="katex-display"/g) ?? []).length >= 2, 'both display math syntaxes render as display equations');
  assert.ok(html.includes('class="katex-mathml"'), 'rendered equations include accessible MathML');
  assert.ok(html.includes('<code>\\(not math\\)</code>'), 'inline code is left untouched');
  assert.ok(html.includes('also not math') && !html.includes('katex-error">\\[also not math'), html);

  const malformed = renderToStaticMarkup(h(GuardianResponse, { content: '$\\frac{1}{$' }));
  assert.ok(malformed.includes('katex-error'), 'invalid LaTeX remains visible as a graceful error');

  const hostile = renderToStaticMarkup(h(GuardianResponse, {
    content: '<img src=x onerror=alert(1)> <script>alert(1)</script>',
  }));
  assert.ok(!hostile.includes('<img'));
  assert.ok(!hostile.includes('<script'));
  assert.ok(hostile.includes('&lt;img'));
  assert.ok(hostile.includes('&lt;script'));

  const css = await import('node:fs/promises').then(fs => fs.readFile('src/components/TutorLessons.css', 'utf8'));
  assert.ok(css.includes('.guardian-chat__thread { max-block-size: 28rem; overflow: auto;'));
  assert.ok(css.includes('.guardian-chat__message .katex-display'));

  console.log('PASS: Markdown, $, $$, \\(...\\), \\[...\\], common calculus notation, accessible MathML, code spans, malformed LaTeX, and unsafe HTML handling.');
} finally {
  await server.close();
}
