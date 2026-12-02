// Eight Million Integers, Least CPU Wins — make.fun entry
// Node 22, no dependencies. Reads whitespace-separated integers from stdin
// (up to 8,000,000, each in [-1e9, 1e9], at least one per case) and prints
// exactly four lines: count, sum, min, max.
//
// Speed notes:
//  - One blocking read of all of stdin into a Buffer (fs.readFileSync(0)) —
//    a single syscall path, no per-chunk event-loop overhead.
//  - One manual byte loop over the Buffer: no String conversion, no split(),
//    no regex, no per-token allocation.
//  - Sum stays a Number: |sum| <= 8e6 * 1e9 = 8e15 < 2^53 (~9.007e15), so
//    every partial sum is exactly representable — no BigInt cost.
'use strict';

const fs = require('node:fs');

const buf = fs.readFileSync(0);
const n = buf.length;

let count = 0;
let sum = 0;
let min = Infinity;
let max = -Infinity;

let num = 0;
let neg = false;
let inNum = false;

for (let i = 0; i < n; i++) {
  const c = buf[i];
  if (c === 45) { // '-'
    neg = true;
    inNum = true;
  } else if (c >= 48 && c <= 57) { // '0'..'9'
    num = num * 10 + (c - 48);
    inNum = true;
  } else if (inNum) { // any other byte ends the current integer
    if (neg) num = -num;
    count++;
    sum += num;
    if (num < min) min = num;
    if (num > max) max = num;
    num = 0;
    neg = false;
    inNum = false;
  }
}
// Input may end without trailing whitespace.
if (inNum) {
  if (neg) num = -num;
  count++;
  sum += num;
  if (num < min) min = num;
  if (num > max) max = num;
}

process.stdout.write(count + '\n' + sum + '\n' + min + '\n' + max + '\n');
