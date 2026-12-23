const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const webDir = path.join(root, "www");
const files = [
  "index.html",
  "questionnaire.html",
  "directory.html",
  "resources.html",
  "chat.html",
  "style.css",
  "breathing.svg",
  "data.js",
  "directory.js",
  "quiz.js",
  "chat.js",
  "config.js"
];

fs.mkdirSync(webDir, { recursive: true });

for (const file of files) {
  fs.copyFileSync(path.join(root, file), path.join(webDir, file));
}

console.log(`Copied ${files.length} website files to www/.`);
