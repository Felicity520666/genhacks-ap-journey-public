import ReactMarkdown from 'react-markdown';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import 'katex/dist/katex.min.css';

type DelimiterToken = '\\(' | '\\)' | '\\[' | '\\]' | '$$';

function isEscaped(source: string, index: number) {
  let slashes = 0;
  for (let cursor = index - 1; cursor >= 0 && source[cursor] === '\\'; cursor -= 1) slashes += 1;
  return slashes % 2 === 1;
}

function skipCode(source: string, index: number) {
  if (source[index] === '`' && (index === 0 || source[index - 1] !== '`')) {
    let length = 1;
    while (source[index + length] === '`') length += 1;
    const marker = '`'.repeat(length);
    const end = source.indexOf(marker, index + length);
    return end < 0 ? source.length : end + length;
  }

  if ((index === 0 || source[index - 1] === '\n') &&
      (source.startsWith('```', index) || source.startsWith('~~~', index))) {
    const marker = source.slice(index, index + 3);
    const lineEnd = source.indexOf('\n', index);
    const end = lineEnd < 0 ? -1 : source.indexOf(`\n${marker}`, lineEnd);
    if (end < 0) return source.length;
    const closingLineEnd = source.indexOf('\n', end + 1);
    return closingLineEnd < 0 ? source.length : closingLineEnd + 1;
  }

  return index;
}

function delimiterAt(source: string, index: number): DelimiterToken | undefined {
  if (source.startsWith('$$', index) && !isEscaped(source, index)) return '$$';
  if (source[index] !== '\\' || isEscaped(source, index)) return undefined;
  const token = source.slice(index, index + 2);
  return token === '\\(' || token === '\\)' || token === '\\[' || token === '\\]' ? token : undefined;
}

function isStandaloneDelimiter(source: string, index: number, length: number) {
  const lineStart = source.lastIndexOf('\n', index - 1) + 1;
  const lineEnd = source.indexOf('\n', index + length);
  return source.slice(lineStart, index).trim() === '' &&
    source.slice(index + length, lineEnd < 0 ? source.length : lineEnd).trim() === '';
}

/** Convert alternate math delimiters outside Markdown code spans for remark-math. */
export function normalizeMathDelimiters(source: string) {
  const replacements = new Map<number, { end: number; value: string }>();
  let open: { close: DelimiterToken; start: number; end: number; replacement: string; standalone: boolean } | undefined;

  for (let index = 0; index < source.length;) {
    const codeEnd = skipCode(source, index);
    if (codeEnd !== index) {
      index = codeEnd;
      continue;
    }

    const token = delimiterAt(source, index);
    if (!token) {
      index += 1;
      continue;
    }

    const isOpen = token === '$$' || token === '\\(' || token === '\\[';
    const isClose = token === '$$' || token === '\\)' || token === '\\]';
    const replacement = token === '\\(' || token === '\\)' ? '$'
      : token === '$$' ? (isStandaloneDelimiter(source, index, 2) ? '$$' : '\n$$\n')
      : '\n$$\n';

    if (isOpen && !open) {
      open = {
        close: token === '\\(' ? '\\)' : token === '\\[' ? '\\]' : '$$',
        start: index,
        end: index + token.length,
        replacement,
        standalone: token === '$$' && isStandaloneDelimiter(source, index, token.length),
      };
      index += token.length;
      continue;
    }
    if (isClose && open?.close === token) {
      const value = token === '$$' && open.standalone &&
        isStandaloneDelimiter(source, index, token.length) ? '$$' : open.replacement;
      replacements.set(open.start, { end: open.end, value });
      replacements.set(index, { end: index + token.length, value });
      open = undefined;
      index += token.length;
      continue;
    }

    index += 1;
  }

  if (!replacements.size) return source;
  let result = '';
  for (let index = 0; index < source.length;) {
    const replacement = replacements.get(index);
    if (replacement) {
      result += replacement.value;
      index = replacement.end;
    } else {
      result += source[index];
      index += 1;
    }
  }
  return result;
}

export default function GuardianResponse({ content }: { content: string }) {
  return <ReactMarkdown
    remarkPlugins={[remarkMath]}
    rehypePlugins={[[rehypeKatex, { output: 'htmlAndMathml', throwOnError: false, trust: false, strict: 'ignore' }]]}
  >{normalizeMathDelimiters(content)}</ReactMarkdown>;
}
