"use client";
import { useEffect } from "react";

// A tiny 5-row block font, just enough letters for the banner.
const FONT: Record<string, string[]> = {
  J: ["..###", "...#.", "...#.", "#..#.", ".##.."],
  E: ["####.", "#....", "###..", "#....", "####."],
  W: ["#...#", "#...#", "#.#.#", "##.##", "#...#"],
  L: ["#....", "#....", "#....", "#....", "####."],
  M: ["#...#", "##.##", "#.#.#", "#...#", "#...#"],
  I: ["###", ".#.", ".#.", ".#.", "###"],
  N: ["#...#", "##..#", "#.#.#", "#..##", "#...#"],
  S: [".###.", "#....", ".###.", "....#", ".###."],
};

function banner(word: string) {
  return [0, 1, 2, 3, 4]
    .map((row) =>
      word
        .split("")
        .map((ch) => (FONT[ch]?.[row] ?? "").replace(/#/g, "█").replace(/\./g, " "))
        .join("  "),
    )
    .join("\n");
}

/** Says hello in the browser console, once per page load. */
export default function ConsoleSignature() {
  useEffect(() => {
    const w = window as unknown as { __jimSigned?: boolean };
    if (w.__jimSigned) return;
    w.__jimSigned = true;

    const ruby = "color:#c8202c;font-family:monospace;font-size:13px;line-height:1.1";
    const plain = "color:inherit;font-family:system-ui,sans-serif;font-size:13px";

    console.log(`%c\n${banner("JEWEL")}\n\n${banner("MINES")}\n`, ruby);
    console.log("%cHello! Stories of discovery, faith, and adventure.", plain);
    console.log("%c- Read      https://www.jewelinthemines.com", plain);
    console.log("%c- Built by  Marabi Made It: https://marabimadeit.co.ke", plain);
  }, []);

  return null;
}
