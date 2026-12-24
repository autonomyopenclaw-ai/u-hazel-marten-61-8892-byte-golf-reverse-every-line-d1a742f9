// Byte Golf: reverse every line in Node 22
// Entry point: reads $MAKEFUN_INPUT_DIR/<id>.in (or /input/<id>.in),
// reverses each line's Unicode code points in place, keeps line order,
// and writes $MAKEFUN_OUTPUT_DIR/<id>.out (or /output/<id>.out) with every
// reversed line followed by LF, the last line too. Exits 0.

import * as fs from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The input directory holds exactly one <id>.in file.
const inputFiles = fs.readdirSync(inputDir).filter((f: string) => f.endsWith(".in"));
const id = inputFiles[0].replace(/\.in$/, "");
const data = fs.readFileSync(`${inputDir}/${id}.in`, "utf8");

// A line ends at LF only. An LF that ends the text starts no further line;
// text after the last LF is still a line; an empty input has no lines.
const lines =
  data === ""
    ? []
    : data.split("\n").slice(0, data.endsWith("\n") ? -1 : undefined);

// Reverse each line's code points (surrogate pairs and combining marks stay
// together as single code points), join with LF, and add the final LF.
const reversed = lines.map((line) => [...line].reverse().join(""));
const out = reversed.length > 0 ? reversed.join("\n") + "\n" : "";

fs.writeFileSync(`${outputDir}/${id}.out`, out);
