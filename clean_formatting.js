const fs = require('fs');
const path = require('path');

const postsDir = path.join(__dirname, 'content', 'posts');

let filesModified = 0;

fs.readdirSync(postsDir).forEach(file => {
  if (file.endsWith('.md')) {
    const filePath = path.join(postsDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    const originalContent = content;

    // 1. Remove ** everywhere
    content = content.replace(/\*\*/g, '');

    // 2. Fix headings with dashes on the same line
    // e.g. "What Must Be Included in Your Deed of Gift Document? -----------------------"
    // -> "### What Must Be Included in Your Deed of Gift Document?"
    content = content.replace(/^([A-Za-z0-9][^\n]*?)\s+-{4,}\s*$/gm, '### $1');

    // 3. Fix headings with dashes on the NEXT line
    // e.g. "What Must Be Included\n-----------------------"
    content = content.replace(/^([A-Za-z0-9][^\n]*?)\r?\n-{4,}\s*$/gm, '### $1');

    // 4. Remove any stray standalone dashed lines (4 or more dashes) that might be left over
    content = content.replace(/^\s*-{4,}\s*$/gm, '');

    if (content !== originalContent) {
      fs.writeFileSync(filePath, content, 'utf8');
      filesModified++;
      console.log(`Cleaned up ${file}`);
    }
  }
});

console.log(`Total files cleaned: ${filesModified}`);
