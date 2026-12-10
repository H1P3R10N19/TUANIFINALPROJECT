/**
 * ALTO RIO IMÓVEIS — Otimizador de Imagens (sharp)
 * Uso opcional: npm install sharp && node scripts/otimizar-imagens.js ./pasta-fotos-originais
 * Gera automaticamente 3 larguras em WebP (480, 960 e 1600px) dentro de assets/img/.
 */
const fs = require('fs');
const path = require('path');

let sharp;
try {
  sharp = require('sharp');
} catch (err) {
  console.error('Pacote "sharp" não encontrado. Instale com: npm install sharp');
  process.exit(1);
}

const inputDir = process.argv[2] || path.resolve(__dirname, '../fotos-originais');
const outputDir = path.resolve(__dirname, '../assets/img');
const widths = [480, 960, 1600];

if (!fs.existsSync(inputDir)) {
  console.error('Pasta de origem não encontrada:', inputDir);
  process.exit(1);
}
fs.mkdirSync(outputDir, { recursive: true });

const files = fs.readdirSync(inputDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));

(async () => {
  for (const file of files) {
    const base = path.basename(file, path.extname(file));
    const src = path.join(inputDir, file);
    for (const w of widths) {
      const dest = path.join(outputDir, `${base}-${w}.webp`);
      await sharp(src)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(dest);
      console.log('Gerado:', dest);
    }
  }
})();
