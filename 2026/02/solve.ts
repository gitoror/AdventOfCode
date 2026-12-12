import { readInput } from "../lib/readTextFile.ts";

const pattern = "roygbv";

function solve(instructions: string): number {
  let position = 0;

  for (const instruction of instructions) {
    if (pattern[position % pattern.length] === instruction) {
      position++;
    }
    while (pattern[position % pattern.length] !== instruction) {
      position++;
    }
  }

  return position;
}

function solvePart2(instructions: string): number {
  let position = 0;

  // Frequency of each color
  const freq: Map<string, number> = new Map<string, number>();
  for (const inst of instructions) {
    freq.set(inst, (freq.get(inst) ?? 0) + 1);
  }

  // For each color
  for (let p = 0; p < pattern.length; p++) {
    // Find the farthest color from the current position
    for (let offset = 0; offset < pattern.length; offset++) {
      const index = (position + pattern.length - offset) % pattern.length;
      const color = pattern.charAt(index);
      if ((freq.get(color) ?? 0) > 0) {
        // Travel to the next position. Once you're there, the farthest position will be on
        // the same color so if there is is still occurences of that color we travel 6
        position +=
          pattern.length -
          offset +
          ((freq.get(color) ?? 0) - 1) * pattern.length;
        freq.set(color, 0);
        break;
      }
    }
  }

  return position;
}

// Part 1: Find the distance traveled byt the robot after folloing the instructions in the input file
const input = readInput("02");
console.log(solve(input));

// Part 2: Find the distance traveled by the robot after following the instructions in the input file
console.log(solvePart2(input));
