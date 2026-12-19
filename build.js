const fs = require("fs");
const path = require("path");

const root = __dirname;
const outDir = path.join(root, "dist", "assets", "img");
fs.mkdirSync(outDir, { recursive: true });

const files = fs.readdirSync(root).filter((f) => /^images-b64-\d+\.json$/.test(f)).sort();
let count = 0;
for (const f of files) {
  const data = JSON.parse(fs.readFileSync(path.join(root, f), "utf8"));
  for (const [name, b64] of Object.entries(data)) {
    fs.writeFileSync(path.join(outDir, name), Buffer.from(b64, "base64"));
    count++;
  }
}
console.log("decoded " + count + " images into dist/assets/img");
