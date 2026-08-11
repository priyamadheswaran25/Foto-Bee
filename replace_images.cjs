const fs = require('fs');
const path = require('path');

const servicesDataPath = 'e:/footbee-photography/src/data/servicesData.ts';
let content = fs.readFileSync(servicesDataPath, 'utf8');

const folderMap = {
  'wedding-photography': 'wedding folder',
  'pre-wedding-photography': 'pre wedding',
  'event-photography': 'event',
  'fashion-photography': 'fashion',
  'product-photography': 'product',
  'corporate-photography': 'corporate',
  'portrait-photography': 'portrait',
  'baby-maternity-photography': 'baby',
  'candid-photography': 'candid',
  'cinematic-photography': 'cinematic',
  'custom-photography': 'custom',
  'traditional-photography': 'traditional',
  'drone-photography': 'drone',
  'street-photography': 'street',
  'festival-photography': 'festival',
  'travel-photography': 'travel',
};

const baseDir = 'e:/footbee-photography/public/wedding';

for (const [slug, folder] of Object.entries(folderMap)) {
  const folderPath = path.join(baseDir, folder);
  let files = [];
  if (fs.existsSync(folderPath)) {
    files = fs.readdirSync(folderPath).filter(f => f.match(/\.(jpg|jpeg|png|webp|avif)$/i));
  }
  
  if (files.length > 0) {
    const webPaths = files.map(f => `/wedding/${encodeURIComponent(folder).replace(/%20/g, '%20')}/${encodeURIComponent(f)}`);
    
    const heroImage = webPaths[0];
    const cardImage = webPaths[0];
    const galleryImagesStr = webPaths.map(p => `"${p}"`).join(',\n      ');
    
    const blockRegex = new RegExp(`(id:\\s*"${slug}"[\\s\\S]*?heroImage:\\s*")[^"]+("[\\s\\S]*?cardImage:\\s*")[^"]+("[\\s\\S]*?galleryImages:\\s*\\[)[^\\]]*(\\])`, 'i');
    
    content = content.replace(blockRegex, (match, p1, p2, p3, p4) => {
      return `${p1}${heroImage}${p2}${cardImage}${p3}\n      ${galleryImagesStr}\n    ${p4}`;
    });
  }
}

fs.writeFileSync(servicesDataPath, content, 'utf8');
console.log('Update complete!');
