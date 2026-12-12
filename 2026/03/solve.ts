import { readInput } from "../lib/readTextFile.ts";

function solve(input: string): number {
  let squareNumber = 0;

  let map: string[][] = [];
  const lines = input.split("\n");
  for (const line of lines) {
    map.push(line.split(""));
  }

  let trees: { x: number; y: number }[] = [];
  const nRows = lines.length;
  const nCols = lines[0].length;
  for (let x = 0; x < nCols; x++) {
    for (let y = 0; y < nRows; y++) {
      const value = lines[y][x];
      if (value == "#") trees.push({ x, y });
    }
  }

  // console.log(trees);

  // Take a tree #1
  // Find a tree #2 down on the same column as #1
  // Find a tree #3 on the right on the same row as #2
  // Check that there is a #4 on the top right corner
  for (const tree1 of trees) {
    // Check on the same column,
    // console.log("");

    // console.log("Tree1:", tree1);
    const downTrees = trees.filter((t) => t.x == tree1.x && t.y > tree1.y);
    for (const tree2 of downTrees) {
      // console.log("Tree2:", tree2);
      const squareSize = tree1.y - tree2.y;
      const rightTrees = trees.filter(
        (t) => t.y == tree2.y && t.x == tree2.x + squareSize,
      );
      for (const tree3 of rightTrees) {
        // console.log("Tree3:", tree3);
        const tree4Exists: boolean = trees.some(
          (t) => t.x == tree3.x && t.y == tree1.y,
        );
        // console.log(tree4Exists);
        if (tree4Exists) {
          squareNumber++;
        }
      }
    }
  }

  return squareNumber;
}

// Part 1 : Count the number of squares in the map
const input = readInput("03");
const testInput = `#####
#####
#####
#####
#####`;
console.log(solve(input));
console.log(solve(testInput));

// Part 2
function solve2(input: string): number {
  let squareNumber = 0;

  let map: string[][] = [];
  const lines = input.split("\n");
  for (const line of lines) {
    map.push(line.split(""));
  }

  let trees: { x: number; y: number }[] = [];
  const nRows = lines.length;
  const nCols = lines[0].length;
  for (let x = 0; x < nCols; x++) {
    for (let y = 0; y < nRows; y++) {
      const value = lines[y][x];
      if (value == "#") trees.push({ x, y });
    }
  }

  // console.log(trees);

  // Take a tree #1
  // Find a tree #2 down on the same column as #1
  // Find a tree #3 on the right on the same row as #2
  // Check that there is a #4 on the top right corner
  for (const t1 of trees) {
    const downTrees = trees.filter((t2) => t2.x <= t1.x && t2.y > t1.y);
    for (const t2 of downTrees) {
      // console.log("Tree2:", tree2);
      const rightTrees = trees.filter(
        (t3) => t3.y - t2.y == t1.x - t2.x && t3.x - t2.x == t2.y - t1.y,
      );
      for (const t3 of rightTrees) {
        // console.log("Tree3:", tree3);
        const tree4Exists: boolean = trees.some(
          (t4) => t3.y - t4.y == t2.y - t1.y && t4.x - t3.x == t1.x - t2.x,
        );
        // console.log(tree4Exists);
        if (tree4Exists) {
          squareNumber++;
        }
      }
    }
  }

  return squareNumber;
}

const testR1 = `
#...#
.....
.....
.....
#...#`.trim();
console.log(solve2(testR1));

const testR2 = `
.#...
....#
.....
#....
...#.`.trim();
console.log(solve2(input));
