const GLYPHS: Record<string, string> = {
   A: "01110 10001 10001 11111 10001 10001 10001",
   D: "11110 10001 10001 10001 10001 10001 11110",
   E: "11111 10000 10000 11110 10000 10000 11111",
   H: "10001 10001 10001 11111 10001 10001 10001",
   J: "00111 00010 00010 00010 00010 10010 01100",
   L: "10000 10000 10000 10000 10000 10000 11111",
   O: "01110 10001 10001 10001 10001 10001 01110",
   R: "11110 10001 10001 11110 10100 10010 10001",
   U: "10001 10001 10001 10001 10001 10001 01110",
   W: "10001 10001 10001 10101 10101 11011 10001",
   Y: "10001 10001 01010 00100 00100 00100 00100",
   ";": "00 11 11 00 11 11 10",
   ")": "1100 0110 0011 0011 0011 0110 1100",
};

export type Cell = [number, number];

export const GLYPH_HEIGHT = 7;

export const lineWidth = (line: string) =>
   [...line].reduce(
      (width, letter) => width + GLYPHS[letter].indexOf(" ") + 1,
      -1,
   );

export const textCells = (lines: string[], lineGap = 1) => {
   const width = Math.max(...lines.map(lineWidth));
   const height = lines.length * (GLYPH_HEIGHT + lineGap) - lineGap;
   const cells: Cell[] = [];

   lines.forEach((line, lineIndex) => {
      let left = 0;
      const top = lineIndex * (GLYPH_HEIGHT + lineGap);
      for (const letter of line) {
         const rows = GLYPHS[letter].split(" ");
         rows.forEach((row, y) =>
            [...row].forEach((bit, x) => {
               if (bit === "1") cells.push([left + x, top + y]);
            }),
         );
         left += rows[0].length + 1;
      }
   });

   return { cells, width, height };
};
