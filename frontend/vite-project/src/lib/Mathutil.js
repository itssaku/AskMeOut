// src/utils/mathUtils.js
export function normalizeMath(content) {
  if (!content) return content;

  let s = content.replace(/\\\\/g, "\\");
  s = s.replace(/\\\[(.*?)\\\]/gs, (_, inner) => `$$${inner}$$`);
  s = s.replace(/\\\((.*?)\\\)/gs, (_, inner) => `$${inner}$`);
  return s;
}

