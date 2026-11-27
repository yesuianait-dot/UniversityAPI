const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "..", "data");
const fileOf = name => path.join(dataDir, `${name}.json`);

function load(name) {
  return JSON.parse(fs.readFileSync(fileOf(name), "utf8"));
}

function save(name, list) {
  fs.writeFileSync(fileOf(name), JSON.stringify(list, null, 2), "utf8");
}

function nextId(list) {
  return list.length ? Math.max(...list.map(x => x.id)) + 1 : 1;
}

module.exports = { load, save, nextId };
