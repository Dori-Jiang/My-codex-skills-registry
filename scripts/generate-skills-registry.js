const fs = require('fs');
const path = require('path');

const skillsRoot = 'C:/Users/11691/.codex/skills';
const outRoot = 'C:/Users/11691/Documents/Codex/codex-skills-registry';

function parseFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const lines = match[1].split(/\r?\n/);
  const data = {};
  let key = null;
  for (const line of lines) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (kv) {
      key = kv[1];
      let value = kv[2];
      if (value === '|') value = '';
      data[key] = value;
    } else if (key && /^\s+/.test(line)) {
      data[key] += (data[key] ? '\n' : '') + line.trim();
    }
  }
  return data;
}

const entries = [];
for (const dirent of fs.readdirSync(skillsRoot, { withFileTypes: true })) {
  if (!dirent.isDirectory()) continue;
  if (dirent.name === '.system') continue;
  if (dirent.name.includes('.backup-')) continue;
  const skillDir = path.join(skillsRoot, dirent.name);
  const skillFile = path.join(skillDir, 'SKILL.md');
  if (!fs.existsSync(skillFile)) continue;
  const text = fs.readFileSync(skillFile, 'utf8');
  const fm = parseFrontmatter(text);
  entries.push({
    directory: dirent.name,
    name: fm.name || dirent.name,
    description: fm.description || '',
    path: skillDir.replace(/\\/g, '/'),
  });
}
entries.sort((a, b) => a.name.localeCompare(b.name));

const generatedAt = new Date().toISOString();
const json = { generatedAt, count: entries.length, skills: entries };
fs.writeFileSync(path.join(outRoot, 'skills.json'), JSON.stringify(json, null, 2), 'utf8');

const readme = `# Codex Skills Registry\n\nGenerated at: ${generatedAt}\n\nThis repository tracks the skills currently installed under \`C:/Users/11691/.codex/skills\`.\n\nTotal skills: ${entries.length}\n\n## Skills\n\n| Skill | Directory | Description |\n| --- | --- | --- |\n${entries.map(s => `| \`${s.name.replace(/`/g, '')}\` | \`${s.directory.replace(/`/g, '')}\` | ${String(s.description).replace(/\r?\n/g, '<br>').replace(/\|/g, '\\|')} |`).join('\n')}\n\n## Files\n\n- \`skills.json\`: machine-readable inventory.\n- \`README.md\`: human-readable inventory.\n\n## Refresh\n\nRun the generation script again after installing or removing skills.\n`;
fs.writeFileSync(path.join(outRoot, 'README.md'), readme, 'utf8');

const scriptDir = path.join(outRoot, 'scripts');
fs.mkdirSync(scriptDir, { recursive: true });
fs.copyFileSync(__filename, path.join(scriptDir, 'generate-skills-registry.js'));
console.log(`Generated ${entries.length} skills in ${outRoot}`);
