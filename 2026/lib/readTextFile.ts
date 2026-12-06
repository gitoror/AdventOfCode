import { readFileSync } from "node:fs";

function readTextFile(path: string | URL): string {
  return readFileSync(path, "utf8");
}

export function readInput(day: string): string {
  return readTextFile(new URL(`../inputs/${day}.txt`, import.meta.url));
}
