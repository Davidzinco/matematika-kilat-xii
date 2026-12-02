import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
  inline?: boolean;
}

interface MathBlockProps {
  tex: string;
  className?: string;
}

interface MathSlot {
  display: boolean;
  html: string;
}

const ESCAPED_DOLLAR_TOKEN = '\uE000ESCAPED_DOLLAR\uE001';
const SLOT_REGEX = /\uE002M(\d+)\uE003/g;

function renderKatex(tex: string, displayMode: boolean): string {
  return katex.renderToString(tex.trim(), {
    displayMode,
    throwOnError: false,
    strict: false,
    trust: false,
  });
}

function hydrateSlots(
  chunk: string,
  slots: MathSlot[],
  inline: boolean,
  keyPrefix: string
): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const regex = new RegExp(SLOT_REGEX.source, 'g');
  let partIdx = 0;

  while ((match = regex.exec(chunk)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(chunk.slice(lastIndex, match.index).replaceAll(ESCAPED_DOLLAR_TOKEN, '$'));
    }

    const slot = slots[Number(match[1])];
    if (slot) {
      if (slot.display && !inline) {
        nodes.push(
          <span
            key={`${keyPrefix}-disp-${partIdx}`}
            className="math-display-wrap block overflow-x-auto my-2 py-1 text-center"
            dangerouslySetInnerHTML={{ __html: slot.html }}
          />
        );
      } else if (slot.display && inline) {
        nodes.push(
          <span
            key={`${keyPrefix}-disp-inl-${partIdx}`}
            className="inline-block align-middle mx-0.5"
            dangerouslySetInnerHTML={{ __html: slot.html }}
          />
        );
      } else {
        nodes.push(
          <span
            key={`${keyPrefix}-inl-${partIdx}`}
            className="inline-block align-baseline"
            dangerouslySetInnerHTML={{ __html: slot.html }}
          />
        );
      }
    }

    lastIndex = regex.lastIndex;
    partIdx++;
  }

  if (lastIndex < chunk.length) {
    nodes.push(chunk.slice(lastIndex).replaceAll(ESCAPED_DOLLAR_TOKEN, '$'));
  }

  return nodes;
}

function renderFormattedLines(
  tokenized: string,
  slots: MathSlot[],
  inline: boolean
): React.ReactNode[] {
  const lines = tokenized.split('\n');
  const nodes: React.ReactNode[] = [];

  lines.forEach((line, lineIdx) => {
    if (lineIdx > 0) {
      nodes.push(<br key={`br-${lineIdx}`} />);
    }

    // Match **bold**, *italic* (non-whitespace bounded), and `code` across math slot placeholders
    const tokenRegex = /(\*\*(?:(?!\*\*).)+?\*\*|\*(?!\s)(?:[^*\n])+?(?<!\s)\*|`[^`\n]+`)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let partIdx = 0;

    while ((match = tokenRegex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        nodes.push(
          ...hydrateSlots(
            line.slice(lastIndex, match.index),
            slots,
            inline,
            `p-${lineIdx}-${partIdx}`
          )
        );
      }

      const token = match[0];
      if (token.startsWith('**') && token.endsWith('**')) {
        nodes.push(
          <strong
            key={`b-${lineIdx}-${partIdx}`}
            className="font-semibold text-zinc-900 dark:text-zinc-50"
          >
            {hydrateSlots(token.slice(2, -2), slots, inline, `bi-${lineIdx}-${partIdx}`)}
          </strong>
        );
      } else if (token.startsWith('*') && token.endsWith('*')) {
        nodes.push(
          <em key={`i-${lineIdx}-${partIdx}`} className="italic">
            {hydrateSlots(token.slice(1, -1), slots, inline, `ii-${lineIdx}-${partIdx}`)}
          </em>
        );
      } else if (token.startsWith('`') && token.endsWith('`')) {
        nodes.push(
          <code
            key={`c-${lineIdx}-${partIdx}`}
            className="font-mono text-[0.9em] px-1.5 py-0.5 rounded bg-[#F3EFE8] dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200"
          >
            {hydrateSlots(token.slice(1, -1), slots, inline, `ci-${lineIdx}-${partIdx}`)}
          </code>
        );
      }

      lastIndex = tokenRegex.lastIndex;
      partIdx++;
    }

    if (lastIndex < line.length) {
      nodes.push(
        ...hydrateSlots(line.slice(lastIndex), slots, inline, `tail-${lineIdx}`)
      );
    }
  });

  return nodes;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '', inline = false }) => {
  if (!text) return null;

  // Step 1: Protect escaped \$
  const safeText = text.replace(/\\\$/g, ESCAPED_DOLLAR_TOKEN);

  // Step 2: Extract $$...$$ and $...$ into indexed KaTeX slots before markdown parsing
  const slots: MathSlot[] = [];
  const mathRegex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  const tokenized = safeText.replace(mathRegex, (_full, dispTex?: string, inlTex?: string) => {
    const idx = slots.length;
    if (dispTex !== undefined) {
      const tex = dispTex.replaceAll(ESCAPED_DOLLAR_TOKEN, '\\$');
      slots.push({ display: true, html: renderKatex(tex, !inline) });
    } else if (inlTex !== undefined) {
      const tex = inlTex.replaceAll(ESCAPED_DOLLAR_TOKEN, '\\$');
      slots.push({ display: false, html: renderKatex(tex, false) });
    }
    return `\uE002M${idx}\uE003`;
  });

  // Step 3 & 4: Parse markdown formatting across whole string, then hydrate KaTeX slots
  const parts = renderFormattedLines(tokenized, slots, inline);

  return <span className={className}>{parts}</span>;
};

export const MathBlock: React.FC<MathBlockProps> = ({ tex, className = '' }) => {
  if (!tex) return null;
  const trimmed = tex.trim();

  // If the string mixes prose and $...$ delimiters, delegate to MathText
  const unescaped = trimmed.replace(/\\\$/g, '');
  if (unescaped.includes('$')) {
    const isSingleDisplay =
      unescaped.startsWith('$$') &&
      unescaped.endsWith('$$') &&
      unescaped.slice(2, -2).indexOf('$$') === -1;
    const isSingleInline =
      !unescaped.startsWith('$$') &&
      unescaped.startsWith('$') &&
      unescaped.endsWith('$') &&
      unescaped.slice(1, -1).indexOf('$') === -1;

    if (isSingleDisplay) {
      const inner = trimmed.slice(2, -2).trim();
      const html = renderKatex(inner, true);
      return (
        <div
          className={`math-display-wrap overflow-x-auto py-1 ${className}`}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }
    if (isSingleInline) {
      const inner = trimmed.slice(1, -1).trim();
      const html = renderKatex(inner, true);
      return (
        <div
          className={`math-display-wrap overflow-x-auto py-1 ${className}`}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }
    return (
      <div className={`math-display-wrap overflow-x-auto py-1 ${className}`}>
        <MathText text={trimmed} />
      </div>
    );
  }

  const html = renderKatex(trimmed, true);
  return (
    <div
      className={`math-display-wrap overflow-x-auto py-1 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export default MathText;
