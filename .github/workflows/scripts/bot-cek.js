const fs = require("fs");
const path = require("path");

const outDir = path.join(process.cwd(), "data");
const outFile = path.join(outDir, "gunluk-maclar.json");

fs.mkdirSync(outDir, { recursive: true });

const payload = {
  guncelleme_zamani: new Date().toISOString(),
  kaynak: "Gunluk Bot",
  maclar: []
};

fs.writeFileSync(outFile, JSON.stringify(payload, null, 2), "utf8");
console.log("Basarili: data/gunluk-maclar.json guncellendi.");
