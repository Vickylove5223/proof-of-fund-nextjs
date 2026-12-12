const fs = require('fs');
const path = require('path');

const postsDir = path.join(__dirname, 'content', 'posts');

let filesModified = 0;

const emojiRegex = /[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu;

fs.readdirSync(postsDir).forEach(file => {
  if (file.endsWith('.md')) {
    const filePath = path.join(postsDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    const originalContent = content;

    // Split frontmatter from body safely
    let match = content.match(/^(---\r?\n[\s\S]*?\r?\n---)\r?\n([\s\S]*)$/);
    
    if (match) {
      let front = match[1];
      let body = match[2];

      // Remove horizontal rules (---, ***, ___) on their own line in the body
      body = body.replace(/^\s*(---|___|\*\*\*)\s*$/gm, '');

      // Remove Emojis from the body
      body = body.replace(emojiRegex, '');

      // Reconstruct
      content = front + '\n' + body;
    } else {
      // If no frontmatter, just clean everything
      content = content.replace(/^\s*(---|___|\*\*\*)\s*$/gm, '');
      content = content.replace(emojiRegex, '');
    }

    if (content !== originalContent) {
      fs.writeFileSync(filePath, content, 'utf8');
      filesModified++;
      console.log(`Cleaned AI elements from ${file}`);
    }
  }
});

console.log(`Total files cleaned: ${filesModified}`);
