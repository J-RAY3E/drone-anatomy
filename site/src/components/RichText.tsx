import { Fragment, type ReactNode } from 'react';
import { GLOSSARY_MAP } from '../data/glossary';
import type { Lang } from '../data/types';
import { UI } from '../data/ui';

interface Props {
  text: string;
  lang: Lang;
  onGlossary?: (id: string) => void;
}

/**
 * Inline course typography. Three lightweight marks keep long explanations
 * scannable without turning them into a wall of plain text:
 *   **important**            → bold lead-in
 *   *aside or term*          → italic nuance
 *   [[termId|visible label]] → underlined glossary link
 * Markup can nest (for example a glossary link inside bold).
 */
const INLINE = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]|\*\*([\s\S]+?)\*\*|\*([^*\n]+)\*/g;

function renderInline(
  text: string,
  lang: Lang,
  onGlossary: ((id: string) => void) | undefined,
  depth = 0,
): ReactNode[] {
  if (!text) return [];
  if (depth > 6) return [text];

  const out: ReactNode[] = [];
  let last = 0;
  let index = 0;
  // Each level owns its regex: recursive calls for nested **bold** / *italic*
  // must never reset the lastIndex of the outer scan.
  const re = new RegExp(INLINE.source, INLINE.flags);
  let match: RegExpExecArray | null;

  while ((match = re.exec(text))) {
    if (match.index > last) out.push(text.slice(last, match.index));

    if (match[1] !== undefined) {
      const id = match[1].trim();
      const entry = GLOSSARY_MAP[id];
      const label = (match[2] ?? entry?.term[lang] ?? id).trim();
      if (entry) {
        const aria = UI[lang].glossaryOpenAria.replace('{term}', entry.term[lang]);
        out.push(
          <button
            key={`g${index++}`}
            type="button"
            className="gloss-link"
            onClick={() => onGlossary?.(id)}
            title={aria}
            aria-label={aria}
          >
            {label}
          </button>,
        );
      } else {
        out.push(label);
      }
    } else if (match[3] !== undefined) {
      out.push(
        <strong key={`b${index++}`}>{renderInline(match[3], lang, onGlossary, depth + 1)}</strong>,
      );
    } else if (match[4] !== undefined) {
      out.push(<em key={`i${index++}`}>{renderInline(match[4], lang, onGlossary, depth + 1)}</em>);
    }

    last = re.lastIndex;
  }

  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function RichText({ text, lang, onGlossary }: Props) {
  return <Fragment>{renderInline(text, lang, onGlossary)}</Fragment>;
}
