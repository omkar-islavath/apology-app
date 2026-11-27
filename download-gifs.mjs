import fs from 'fs';
import path from 'path';

const GIFS = [
  {
    name: 'begging-knees.gif',
    url: 'https://media1.tenor.com/m/kw2xrhnN1U8AAAAC/tkthao219-bubududu.gif',
  },
  {
    name: 'kissing.gif',
    url: 'https://media1.tenor.com/m/D1CAg1rBD6wAAAAC/tkthao219-bubududu.gif',
  },
  {
    name: 'hugging.gif',
    url: 'https://media1.tenor.com/m/2tlTR6jscocAAAAC/kiss-bubu-dudu.gif',
  },
  {
    name: 'snack-treat.gif',
    url: 'https://media1.tenor.com/m/mePZoUpf-uMAAAAC/dudu-bubu.gif',
  },
  {
    name: 'love-forever.gif',
    url: 'https://media1.tenor.com/m/8qJ4hnUIKD0AAAAC/bubu-kiss-dudu-i-kiss-you.gif',
  },
];

const targetDir = 'C:/Users/omkar/.gemini/antigravity/scratch/apology-app/public/gifs';
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

async function downloadAll() {
  for (const g of GIFS) {
    try {
      console.log(`Downloading ${g.name}...`);
      const res = await fetch(g.url);
      if (res.ok) {
        const buffer = Buffer.from(await res.arrayBuffer());
        fs.writeFileSync(path.join(targetDir, g.name), buffer);
        console.log(`Saved ${g.name} (${buffer.length} bytes)`);
      } else {
        console.warn(`Failed ${g.name}: HTTP ${res.status}`);
      }
    } catch (err) {
      console.warn(`Error downloading ${g.name}:`, err.message);
    }
  }
}

downloadAll();
