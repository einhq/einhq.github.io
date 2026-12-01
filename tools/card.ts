/**
 * A blog post's link card, the picture a link to it shows in a chat or a feed: `blog/<slug>/card.jpg`,
 * 1200 × 630, which tools/cards.ts draws from tools/card.html. The JPEG carries a stamp in its comment,
 * made from the post's title and date and the template, so tools/blog.ts can tell a card that no
 * longer matches its post without drawing it again.
 */
import { encodeHex } from '@std/encoding/hex';

export const CARD = { width: 1200, height: 630, file: 'card.jpg', template: 'tools/card.html' };

/** The stamp a post's card carries: what it was drawn from, hashed. */
export async function cardStamp(title: string, date: string): Promise<string> {
  const template = Deno.readTextFileSync(CARD.template);
  const bytes = new TextEncoder().encode(`${title}\n${date}\n${template}`);
  return `ein-card ${encodeHex(await crypto.subtle.digest('SHA-256', bytes)).slice(0, 16)}`;
}

/** The comment of a JPEG (its COM segment), or undefined when it has none or is no JPEG. */
export function jpegComment(bytes: Uint8Array): string | undefined {
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) return undefined;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  for (let at = 2; at + 4 <= bytes.length;) {
    if (bytes[at] !== 0xff) return undefined;
    const marker = bytes[at + 1];
    // The image's data starts at SOS; a comment comes before it.
    if (marker === 0xda) return undefined;
    const length = view.getUint16(at + 2);
    if (marker === 0xfe) return new TextDecoder().decode(bytes.subarray(at + 4, at + 2 + length)).replace(/\0+$/, '');
    at += 2 + length;
  }
  return undefined;
}

/** A post's title and date, read from its Markdown: what its card shows. */
export function cardText(markdown: string): { title: string; date: string } {
  const date = markdown.match(/^---\n[\s\S]*?^date:\s*(\S+)/m)?.[1] ?? '';
  const title = markdown.match(/^# (.+)$/m)?.[1].replace(/[`*_]/g, '').trim() ?? '';
  return { title, date };
}
