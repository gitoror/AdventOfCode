import { readInput } from "../lib/readTextFile.ts";

function parseNumbers(input: string): number[] {
  return input.trim().split(/\s+/).map(Number);
}

function countFrequencies(numbers: number[]): Map<number, number> {
  const frequencies = new Map<number, number>();

  for (const number of numbers) {
    frequencies.set(number, (frequencies.get(number) ?? 0) + 1);
  }

  return frequencies;
}

function solve(input: string): number {
  const frequencies = countFrequencies(parseNumbers(input));
  const topThree = Array.from(frequencies.entries())
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  return topThree.reduce((product, entry) => product * entry.value, 1);
}

function solvePart2(input: string): number {
  const frequencies = countFrequencies(parseNumbers(input));
  const topThree = Array.from(frequencies.entries())
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => a.count - b.count)
    .slice(0, 3);

  return topThree.reduce((product, entry) => product * entry.value, 1);
}


const input = readInput("01");
// Part 1: Find the product of the three most frequent numbers in the input.
console.log(solve(input));

// Part 2: Find the product of the three least frequent numbers in the input.
console.log(solvePart2(input));



