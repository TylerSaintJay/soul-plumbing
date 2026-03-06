import fs from 'fs';
import path from 'path';

const projectDir = process.cwd();

const replacements = [
    { from: /Burgess Plumbing/gi, to: 'Soul Plumbing' },
    { from: /Burgess/gi, to: 'Soul' },
    { from: /Edenvale/gi, to: 'Randburg' },
    { from: /burgess-plumbing/gi, to: 'soul-plumbing' },
    { from: /burgessplumbing/gi, to: 'soulplumbing' },
    { from: /\+27\s*11\s*454\s*2266/g, to: '+27 74 944 1608' },
    { from: /011\s*454\s*2266/g, to: '074 944 1608' }
];

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            if (!file.includes('node_modules') && !file.includes('.git') && !file.includes('dist')) {
                results = results.concat(walk(file));
            }
        } else {
            if (/\.(tsx|ts|html|json|md)$/.test(file)) {
                results.push(file);
            }
        }
    });
    return results;
}

const targetFiles = walk(projectDir);

for (const filePath of targetFiles) {
    let content = fs.readFileSync(filePath, 'utf-8');
    let changed = false;
    for (const r of replacements) {
        if (r.from.test(content)) {
            content = content.replace(r.from, r.to);
            changed = true;
        }
    }
    if (changed) {
        fs.writeFileSync(filePath, content, 'utf-8');
        console.log(`Replaced in ${filePath.replace(projectDir, '')}`);
    }
}
