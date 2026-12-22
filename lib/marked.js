// In content.js, [[key|words]] marks the words that matter in a line. Returns the line in pieces, with draw(key, words) making each marked piece
export const marked = (line, draw) =>
  line.split(/\[\[(\w+)\|([^\]]+)\]\]/).map((bit, i, all) => (i % 3 === 0 ? bit : i % 3 === 1 ? draw(bit, all[i + 1]) : null));
