export const escapeMarkdown = (text) => text.replace(/\s+/g, " ").trim().replace(/[\\`*_~[\]()<>#!|&+.-]/g, "\\$&");
