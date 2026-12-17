# Day 5 — Rhythmic Factory

- Start at `0` and sum each reachable display value once.
- **Part 1** allows up to three presses with no display limit.
- **Part 2** allows unlimited presses. Results above `9999` leave the display unchanged, so there are at most 10,000 states.

## Button design patterns

- **Command** gives every button a `press(value)` method. A string union keeps `kind` type-safe.
- **Rule-based factory** parses each label once. The first matching rule creates the command and captures its operands.

## Why breadth-first search?

- Three nested loops only checked sequences of exactly three presses. Different sequences often reached the same value.
- From each value, try every button independently. This covers both `[1][2]` and `[2][1]`, even with a fixed button order.
- BFS reaches each value in the fewest presses, leaving the most presses available. Revisiting it cannot unlock new results.
- In [solve.ts](./solve.ts), one `Map` doubles as the queue and the visited set. It preserves insertion order and records each value’s depth.
- Both parts use `sumReachable`. Add each value to the sum when first discovered, then stop at the depth limit or when no new values remain.
