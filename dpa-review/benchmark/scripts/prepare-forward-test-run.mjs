#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const runId = process.argv[2];

if (!runId) {
  console.error("Usage: node prepare-forward-test-run.mjs <run-id>");
  process.exit(1);
}

const benchmarkDir = path.resolve("skills/dpa-review/benchmark");
const skillDir = path.resolve("skills/dpa-review");
const tasksDir = path.join(benchmarkDir, "tasks");
const runDir = path.join(benchmarkDir, "runs", runId);
const promptsDir = path.join(runDir, "runner-prompts");
const scorerPromptsDir = path.join(runDir, "scorer-prompts");
const outputsDir = path.join(runDir, "outputs");

fs.mkdirSync(promptsDir, { recursive: true });
fs.mkdirSync(scorerPromptsDir, { recursive: true });
fs.mkdirSync(outputsDir, { recursive: true });

const taskDirs = fs
  .readdirSync(tasksDir)
  .filter((name) => !name.startsWith("."))
  .filter((name) => fs.statSync(path.join(tasksDir, name)).isDirectory())
  .sort();

const scoreTemplate = {
  run_id: runId,
  skill: "dpa-review",
  status: "pending_fresh_forward_test",
  method:
    "Runner prompts are generated without expected-notes or historical output references. A separate scorer should evaluate outputs against task criteria after runner completion.",
  tasks: [],
  metrics: {
    task_all_pass_rate: null,
    criterion_pass_rate: null,
    automatic_failure_count: null,
    regression_failure_count: null
  }
};

for (const taskDirName of taskDirs) {
  const taskDir = path.join(tasksDir, taskDirName);
  const taskPath = path.join(taskDir, "task.json");
  const inputPath = path.join(taskDir, "documents", "input.md");
  const task = JSON.parse(fs.readFileSync(taskPath, "utf8"));
  const outputPath = path.join(outputsDir, `${task.case_id}-review-memo.md`);

  const reviewProfile = task.review_profile
    ? `\nReview profile supplied in task.json:\n\n${JSON.stringify(task.review_profile, null, 2)}\n`
    : "";

  const prompt = `Use the DPA Review Skill at:\n\n${skillDir}\n\nTask:\n${task.title}\n\nInstructions:\n${task.instructions}\n${reviewProfile}\nInput document:\n${inputPath}\n\nOutput file to create:\n${outputPath}\n\nRules:\n- Read the Skill's SKILL.md and any resources it instructs you to load.\n- Read task.json only for instructions, review_profile, deliverables, and document path.\n- Do not read expected-notes.md, prior benchmark outputs, scores.json, leaderboard.md, or CHANGELOG.md.\n- Do not score your own output.\n- Do not modify the Skill, benchmark criteria, or input documents.\n- Write only the review memo output file.\n`;

  fs.writeFileSync(path.join(promptsDir, `${task.case_id}.md`), prompt);

  const scorerPrompt = `Score the forward-test output for case ${task.case_id}.\n\nTask JSON:\n${taskPath}\n\nInput document:\n${inputPath}\n\nRunner output:\n${outputPath}\n\nRules:\n- Read task.json criteria and automatic_failure_triggers.\n- Read the runner output.\n- Use the input document only to verify whether the output is grounded.\n- Do not read expected-notes.md, prior benchmark outputs, leaderboard.md, or CHANGELOG.md.\n- Score each criterion PASS or FAIL with a short reason.\n- Identify automatic failures, if any.\n- Do not modify the Skill, benchmark criteria, or input documents.\n`;

  fs.writeFileSync(path.join(scorerPromptsDir, `${task.case_id}.md`), scorerPrompt);

  scoreTemplate.tasks.push({
    case_id: task.case_id,
    status: "pending",
    criteria: task.criteria.map((criterion) => ({
      id: criterion.id,
      title: criterion.title,
      required: criterion.required === true,
      result: "pending"
    })),
    automatic_failures: []
  });
}

fs.writeFileSync(
  path.join(runDir, "scores.template.json"),
  `${JSON.stringify(scoreTemplate, null, 2)}\n`
);

const report = [
  "# Fresh Forward-Test Run Package",
  "",
  "## Run ID",
  "",
  runId,
  "",
  "## Status",
  "",
  "Pending runner execution.",
  "",
  "## Purpose",
  "",
  "Run all benchmark tasks with prompts that do not expose expected notes, historical outputs, or prior scoring conclusions.",
  "",
  "## Runner Rules",
  "",
  "- Runner receives only the Skill path, task instructions, review profile when present, and input document path.",
  "- Runner must not read expected notes, prior outputs, score files, leaderboard, or changelog.",
  "- Runner writes one output memo per task under `outputs/`.",
  "- A separate scorer uses `scorer-prompts/` to evaluate outputs against `task.json` criteria.",
  "",
  "## Tasks",
  "",
  ...taskDirs.map((taskDirName) => `- ${taskDirName}`),
  "",
  "## Next Steps",
  "",
  "1. Run each prompt in `runner-prompts/` with an independent runner.",
  "2. Run each prompt in `scorer-prompts/` after outputs exist.",
  "3. Save final scores as `scores.json`.",
  "4. Update `leaderboard.md` and `CHANGELOG.md`.",
  ""
].join("\n");

fs.writeFileSync(path.join(runDir, "report.md"), report);

console.log(`Prepared forward-test run package: ${runDir}`);
console.log(`Tasks: ${taskDirs.length}`);
