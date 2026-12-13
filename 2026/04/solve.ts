import { readInput } from "../lib/readTextFile.ts";

function solve(input: string): number {
  // For each line
  // Find the shortest sequence repeating
  // The last occurence can be cut
  // "?"" could be any color
  // We can fill "?"" with one one the color already present in the line
  return input
    .split("\n")
    .reduce((total, line) => total + findShortestInstruction(line), 0);
}

function findShortestInstruction(line: string): number {
  // Try possible length of instruction from the shortest
  for (let size = 1; size <= line.length; size++) {
    if (isInstructionSizeValid(line, size)) {
      return size;
    }
  }
  return 0;
}

function isInstructionSizeValid(line: string, size: number): boolean {
  const pattern = new Map<number, string>();
  for (let i = 0; i < line.length; i++) {
    const color = line[i];
    // Positions k such as k % size == i % size should have the same value or "?"
    if (color == "?") {
      continue; // We don't check "?"
    }
    const position = i % size;
    const expectedColor = pattern.get(position);
    if (expectedColor != undefined && expectedColor != color) {
      return false;
    }
    pattern.set(position, color);
  }
  return true;
}

// Part 1 : Sum of the length of the instructions
const input = readInput("04");

console.log(solve(input));

// Part 2
console.log("Part 2");

function solve2(input: string): number {
  return findShortestInstruction(input.trim().split("\n").join(""));
}

console.log(solve2(input))

