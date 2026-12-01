export const escapeMarkdown = (text: string) =>
  text.replace(/\s+/g, " ").trim().replace(/[\\`*_~[\]()<>#!|&+.-]/g, "\\$&")
