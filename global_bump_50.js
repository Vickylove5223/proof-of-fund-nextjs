const fs = require('fs');
const path = require('path');

const postsDir = path.join(__dirname, 'content', 'posts');

let totalModified = 0;

fs.readdirSync(postsDir).forEach(file => {
  if (file.endsWith('.md')) {
    const filePath = path.join(postsDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    const originalContent = content;

    // Replace 50 million -> 500 million
    content = content.replace(/(?<!\d)50(\s*million)/gi, '500$1');
    
    // Replace 50m -> 500m (case insensitive)
    content = content.replace(/(?<!\d)50(m\b)/gi, '500$1');
    
    // Replace 50,000,000 -> 500,000,000
    content = content.replace(/(?<!\d)50(,000,000)/g, '500$1');

    if (content !== originalContent) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Updated 50 to 500 in ${file}`);
      totalModified++;
    }
  }
});

console.log(`Finished updating. Total files modified: ${totalModified}`);
