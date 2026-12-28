import { execFileSync } from "node:child_process";
import fs from "node:fs";

const entry = fs.readFileSync(".hallmark/log-entry.json", "utf8");
const theme = "C:\\Users\\BHARADWAJA REDDY\\.config\\opencode\\skills\\hallmark\\scripts\\theme.mjs";
const out = execFileSync(process.execPath, [theme, "log", "--entry", entry], { encoding: "utf8" });
console.log(out);
