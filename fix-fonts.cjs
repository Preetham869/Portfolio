const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      results.push(file);
    }
  });
  return results;
}

const files = walk('c:/Users/preet/OneDrive/LinkedIn Certificates/preetham-kumar---interactive-cyber-portfolio/src/components');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;

  const regex = /className="([^"]+)" style=\{\{ fontFamily: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif" \}\}/g;
  content = content.replace(regex, 'className="$1 font-impact"');

  if (content !== originalContent) {
    fs.writeFileSync(file, content);
    console.log('Updated: ' + file);
  }
});
