// Refactoring must not change the behavior of the program.
// This script runs every iteration and compares its output with the output of iteration 0.
// If one line is different, the script shows it and fails.
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const iterationsDir = path.join(__dirname, "..", "iterations");
const iterations = fs.readdirSync(iterationsDir).sort();

function run(folder) {
  const dir = path.join(iterationsDir, folder);
  const entry = fs.existsSync(path.join(dir, "index.js")) ? "index.js" : "cart.js";
  return execFileSync("node", [path.join(dir, entry)], { encoding: "utf8" });
}

const reference = run(iterations[0]);
let allSame = true;

for (const folder of iterations) {
  const output = run(folder);
  if (output === reference) {
    console.log(`OK    ${folder} (${output.split("\n").length - 1} lines, same output as ${iterations[0]})`);
    continue;
  }
  allSame = false;
  const expected = reference.split("\n");
  const actual = output.split("\n");
  const line = expected.findIndex((text, i) => text !== actual[i]);
  console.log(`FAIL  ${folder}: line ${line + 1} is different`);
  console.log(`      expected: ${expected[line]}`);
  console.log(`      actual:   ${actual[line]}`);
}

process.exit(allSame ? 0 : 1);
