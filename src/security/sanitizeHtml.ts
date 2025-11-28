// src/security/sanitizeHtml.ts
export const sanitizeHtml = (input: string): string => {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
};

export const sanitizeInput = (input: string): string => {
  // Базовая защита от SQL injection и XSS
  return input
    .replace(/[;'"\\<>()]/g, '')
    .replace(/script/gi, '')
    .replace(/javascript/gi, '')
    .trim();
};