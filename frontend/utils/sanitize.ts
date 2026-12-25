/**
 * Lightweight, SSR-safe HTML sanitizer for CMS RichEditor fields.
 * Strips dangerous tags (script, iframe, object, embed, style, form) and inline event handlers
 * so HTML coming from the admin CMS renders safely without exposing XSS vectors.
 */
export function sanitizeRichHtml(raw: string | null | undefined): string {
  if (!raw) {
    return ''
  }

  return raw
    .replace(/<(script|iframe|object|embed|style|form|input|button|textarea)[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<(script|iframe|object|embed|style|form|input|button|textarea)[^>]*\/?>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*(['"])\s*javascript:[^'"]*\2/gi, '$1="#"')
}
