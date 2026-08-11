const fs = require('fs');
const path = require('path');

const portfolioDataPath = 'e:/footbee-photography/src/data/portfolioData.ts';
let content = fs.readFileSync(portfolioDataPath, 'utf8');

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
    
    // Sort files alphabetically to ensure consistent ordering, e.g. 1.jpg, 2.jpg...
    files.sort();
  }
  
  // Get the 5th image (index 4), or fallback to the last image if less than 5
  if (files.length > 0) {
    let targetImageFile = files[4] || files[files.length - 1]; 
    if (folder === 'wedding folder' && files.find(f => f.includes('5'))) {
      targetImageFile = files.find(f => f.includes('5'));
    } else {
      // Find the file that starts with 5 or contains 5
      const file5 = files.find(f => f.startsWith('5.') || f.includes('5'));
      if (file5) targetImageFile = file5;
    }

    const webPath = `/wedding/${encodeURIComponent(folder).replace(/%20/g, '%20')}/${encodeURIComponent(targetImageFile)}`;
    
    // Update all occurrences of image in portfolioData for this serviceSlug
    // Using regex to find block for this slug, but since there might be multiple blocks with same slug, we can replace image globally within those blocks.
    
    // Actually, it's easier to use a regex that matches `serviceSlug: "slug",` followed by `image: "..."`
    const regex = new RegExp(`(serviceSlug:\\s*"${slug}",\\s*image:\\s*")[^"]+(")`, 'gi');
    content = content.replace(regex, `$1${webPath}$2`);
  }
}

fs.writeFileSync(portfolioDataPath, content, 'utf8');
console.log('Portfolio updated!');
