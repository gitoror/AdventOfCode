import { readInput } from "../lib/readTextFile.ts";

type ButtonKind =
  | "append"
  | "multiply"
  | "divide"
  | "replaceDigit"
  | "toOctal"
  | "backspace";

// Command: each button encapsulates its operation behind press().
interface Button {
  readonly kind: ButtonKind;
  readonly label: string;
  press(value: number): number;
}

function sumReachable(
  buttons: readonly Button[],
  maxPresses: number,
  maxValue: number,
): number {
  // BFS in Map insertion order visits each value at its minimum depth.
  const visited = new Map<number, number>([[0, 0]]);
  let sum = 0;

  for (const [value, depth] of visited) {
    if (depth >= maxPresses) break;

    for (const button of buttons) {
      const next = button.press(value);
      if (next > maxValue || visited.has(next)) continue;

      visited.set(next, depth + 1);
      sum += next;
    }
  }

  return sum;
}

function parseButtons(input: string): Button[] {
  return input.trim().split(" ").map(parseButton);
}

interface ButtonRule {
  readonly pattern: RegExp;
  create(match: RegExpExecArray): Button;
}

function button(
  kind: ButtonKind,
  label: string,
  press: Button["press"],
): Button {
  return { kind, label, press };
}

function parseOperand(digits: string, label: string): number {
  const operand = Number(digits);
  if (!Number.isSafeInteger(operand))
    throw new Error(`Invalid operand in ${label}`);
  return operand;
}

const rules: readonly ButtonRule[] = [
  {
    pattern: /^\[bksp\]$/,
    create: ([label]) =>
      button("backspace", label, (value) => Math.floor(value / 10)),
  },
  {
    pattern: /^\[oct\]$/,
    create: ([label]) =>
      button("toOctal", label, (value) => Number(value.toString(8))),
  },
  {
    pattern: /^\[(\d+)\]$/,
    create: ([label, digits]) =>
      button("append", label, (value) => Number(String(value) + digits)),
  },
  {
    pattern: /^\[(\d+)->(\d+)\]$/,
    create: ([label, from, to]) =>
      button("replaceDigit", label, (value) =>
        Number(String(value).replaceAll(from, to)),
      ),
  },
  {
    pattern: /^\[\*(\d+)\]$/,
    create([label, digits]) {
      const factor = parseOperand(digits, label);
      return button("multiply", label, (value) => value * factor);
    },
  },
  {
    pattern: /^\[\/(\d+)\]$/,
    create([label, digits]) {
      const divisor = parseOperand(digits, label);
      if (divisor === 0) throw new Error(`Cannot divide by zero in ${label}`);
      return button("divide", label, (value) => Math.floor(value / divisor));
    },
  },
];

// Rule-based factory: the first matching rule creates the button.
// Simple if statements would also suffice for these six buttons.
function parseButton(button: string): Button {
  for (const rule of rules) {
    const match = rule.pattern.exec(button);
    if (match) return rule.create(match);
  }

  throw new Error(`Unknown button: ${button}`);
}

const input = readInput("05");
const inputTest = "[9] [*9] [/2] [1->9] [oct] [bksp]";
const buttons = parseButtons(input);

console.log(sumReachable(buttons, 3, Infinity)); // Part 1
console.log(sumReachable(buttons, Infinity, 9999)); // Part 2

/* Original solutions kept for comparison

// Part 1 — three nested loops
function solve(input: string): number {
  const buttons = parseButtons(input);
  // TODO: Enumerate sequences of up to three presses and sum their results.
  // These loops currently cover exactly three presses and allow repeated buttons.
  const possibleNumbers = new Set<number>([0]);
  for (let b1 of buttons) {
    for (let b2 of buttons) {
      for (let b3 of buttons) {
        possibleNumbers.add(pressButtons([b1, b2, b3]));
      }
    }
  }
  return [...possibleNumbers].reduce((sum, value) => sum + value, 0);
}

// Part 2 — BFS over a growing Set
function solve2(input: string): number {
  const buttons = parseButtons(input);
  // TODO: Enumerate sequences of up to three presses and sum their results.
  // These loops currently cover exactly three presses and allow repeated buttons.
  const possibleNumbers = new Set<number>([0]);
  for (const value of possibleNumbers) {
    // BFS Breadth First Search
    // Once every number, even the new ones, are explored then it stops.
    // Because of the 4 digit limit there will be a time where no new number will be added
    for (const button of buttons) {
      const nextValue = pressButtons([button], value);
      possibleNumbers.add(nextValue);
    }
  }

  return [...possibleNumbers].reduce((sum, value) => sum + value, 0);
}

function pressButtons(buttons: readonly Button[], initialValue = 0): number {
  return buttons.reduce((value, button) => button.press(value), initialValue);
}

// The original factory applied the four-digit limit to both parts.
function button(
  kind: ButtonKind,
  label: string,
  press: Button["press"],
): Button {
  const pressFunction = (value: number): number => {
    const next = press(value);
    return next > 9999 ? value : next;
  };
  return { kind, label, press: pressFunction };
}

// Part 1
console.log(solve(input));

// Part 2
console.log(solve2(input));
*/

