function sanitizeRichHtml(raw) {
  if (!raw) {
    return "";
  }
  return raw.replace(/<(script|iframe|object|embed|style|form|input|button|textarea)[^>]*>[\s\S]*?<\/\1>/gi, "").replace(/<(script|iframe|object|embed|style|form|input|button|textarea)[^>]*\/?>/gi, "").replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "").replace(/(href|src)\s*=\s*(['"])\s*javascript:[^'"]*\2/gi, '$1="#"');
}
export {
  sanitizeRichHtml as s
};
//# sourceMappingURL=sanitize-3BYVDiTM.js.map
