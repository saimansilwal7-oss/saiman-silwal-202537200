const fs = require("node:fs/promises");
const path = require("node:path");

async function listFiles(directory = __dirname) {
  try {
    const entries = await fs.readdir(directory, { withFileTypes: true });
    const files = await Promise.all(entries.filter(entry => entry.isFile()).map(async entry => {
      const fullPath = path.join(directory, entry.name);
      const stats = await fs.stat(fullPath);
      return { name: entry.name, bytes: stats.size };
    }));
    console.table(files);
    return files;
  } catch (error) {
    console.error("Could not list files:", error.message);
    process.exitCode = 1;
    return [];
  }
}

if (require.main === module) listFiles(process.argv[2] ? path.resolve(process.argv[2]) : __dirname);
module.exports = listFiles;