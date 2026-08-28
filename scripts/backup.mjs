import { execSync } from "node:child_process";

function run(cmd) {
  try {
    return execSync(cmd, { stdio: "inherit", cwd: process.cwd() });
  } catch (e) {
    process.exitCode = 1;
    throw e;
  }
}

const now = new Date();
const stamp = `backup ${now.toISOString()}`;

console.log("=> Staging all changes...");
run("git add -A");

let committed = false;
try {
  run(`git commit -m "${stamp}"`);
  committed = true;
} catch (e) {
  const msg = String(e?.stderr || e);
  if (msg.includes("nothing to commit") || msg.includes("no changes")) {
    console.log("=> Nothing new to commit.");
  } else {
    throw e;
  }
}

console.log("=> Pushing to GitHub...");
run("git push");

console.log("\nBackup to GitHub complete.");
