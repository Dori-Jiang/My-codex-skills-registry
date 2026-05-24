const fs = require('fs');
const path = require('path');

const skillsRoot = 'C:/Users/11691/.codex/skills';
const outRoot = path.resolve(__dirname, '..');

const zhDescriptions = {
  'pdf': '处理 PDF 文件的创建、读取和审阅，尤其适合需要关注渲染效果和版式的任务；优先通过页面渲染做视觉检查，并使用 reportlab、pdfplumber、pypdf 等 Python 工具生成或提取内容。',
  'playwright-interactive': '通过 js_repl 进行持久化浏览器和 Electron 交互，用于快速迭代 UI 调试。',
  'playwright': '在任务需要从终端自动化真实浏览器时使用，例如页面导航、表单填写、快照、截图、数据提取和 UI 流程调试；使用 playwright-cli 或内置封装脚本。',
  'screenshot': '当用户明确要求截取桌面、系统、特定应用/窗口或屏幕区域，或其他工具无法截图时使用操作系统级截图能力。',
  'api-and-interface-design': '指导稳定的 API 和接口设计。适用于设计 API、模块边界、REST/GraphQL 端点、类型契约，以及前后端或模块间边界。',
  'browser-testing-with-devtools': '通过 Chrome DevTools MCP 在真实浏览器中测试。适用于构建或调试浏览器应用，需要检查 DOM、控制台错误、网络请求、性能或真实运行时视觉效果的场景。',
  'ci-cd-and-automation': '配置和改进 CI/CD 流水线。适用于自动化质量门禁、配置 CI 测试运行器、建立构建和部署策略。',
  'code-review-and-quality': '进行多维度代码审查。适用于合并前审查自己、其他 agent 或人工写的代码，评估进入主分支前的质量风险。',
  'code-simplification': '在不改变行为的前提下简化代码。适用于代码可运行但可读性、可维护性或扩展性不足，或存在不必要复杂度的场景。',
  'context-engineering': '优化 agent 的上下文配置。适用于新会话开始、任务切换、输出质量下降，或需要为项目配置规则文件和上下文时。',
  'debugging-and-error-recovery': '指导系统化根因调试。适用于测试失败、构建失败、行为异常或任何意外错误，目标是定位根因而不是猜测修复。',
  'deprecation-and-migration': '管理废弃和迁移。适用于移除旧系统、API 或功能，迁移用户到新实现，或决定维护还是下线既有代码。',
  'documentation-and-adrs': '记录架构决策和文档。适用于做架构决策、改变公共 API、发布功能，或需要让未来工程师和 agent 理解背景的场景。',
  'doubt-driven-development': '对非平凡决策进行 fresh-context 对抗式审查。适用于正确性优先于速度、陌生代码、高风险生产/安全逻辑或不可逆操作。',
  'duan-yongping-perspective': '段永平的思维框架与表达方式。用于以段永平视角审视投资、经营、产品、品牌、人生选择和长期决策。',
  'figma': '使用 Figma MCP 获取设计上下文、截图、变量和资源，并将 Figma 节点转化为生产代码。适用于 Figma 链接、节点 ID、设计转代码或 Figma MCP 配置排障。',
  'find-skills': '帮助发现和安装 agent skills。适用于用户询问如何做某事、寻找某类 skill、询问是否存在某能力，或希望扩展 agent 能力的场景。',
  'frontend-ui-engineering': '构建生产级用户界面。适用于创建或修改面向用户的界面、组件、布局和状态管理，并要求结果不像 AI 生成的粗糙界面。',
  'git-workflow-and-versioning': '规范 git 工作流。适用于任何代码修改、提交、分支、冲突处理，或需要组织多条并行工作流的场景。',
  'gpt-image-2': '通过本地 Codex CLI 使用 GPT Image 2 生成和编辑图像，支持文生图、图生图、风格迁移和多参考图合成；适用于明确要求用 ChatGPT 图像能力生成或编辑图片的任务。',
  'hatch-pet': '创建、修复、验证、视觉 QA 并打包 Codex 动态宠物和精灵图。适用于从角色图、生成图、品牌元素或视觉参考制作 Codex pet。',
  'huashu-nuwa': '女娲造人：输入人名、主题或模糊需求，进行深度调研、提炼思维框架，并生成可运行的人物 Skill。',
  'idea-refine': '通过结构化发散和收敛思考，把粗糙想法打磨成清晰可执行的概念。适用于想法模糊、需要压力测试假设或先扩展选项再收敛的场景。',
  'incremental-implementation': '以增量方式交付改动。适用于涉及多个文件的功能或修改，避免一次性写入大量代码。',
  'interview-me': '通过一次一个问题的访谈，提取用户真正想要的东西。适用于需求不足、目标不清，或需要先澄清意图再规划/编码的场景。',
  'performance-optimization': '优化应用性能。适用于存在性能要求、疑似性能回归、Core Web Vitals 或加载时间需要改进，或分析发现瓶颈后需要修复。',
  'planning-and-task-breakdown': '把明确需求或 spec 拆成有序可实施任务。适用于任务过大、需要估算范围或可并行拆分的场景。',
  'security-and-hardening': '加固代码以抵御安全漏洞。适用于处理用户输入、认证、数据存储、外部集成，以及任何接收不可信数据或管理用户会话的功能。',
  'shipping-and-launch': '准备生产发布。适用于部署前检查、监控配置、分阶段发布计划或回滚策略。',
  'skillhub-preference': '在发现、安装、更新 skills 时优先使用 skillhub，若不可用或无匹配再回退到 clawhub。适用于用户询问 skills、插件或能力扩展。',
  'source-driven-development': '让每个实现决策基于官方文档。适用于希望代码有权威来源引用、避免过时模式，或使用框架/库且正确性重要的场景。',
  'spec-driven-development': '编码前先创建规格说明。适用于新项目、新功能或重大变更，尤其是需求不清、模糊或只有粗略想法时。',
  'test-driven-development': '用测试驱动开发。适用于实现逻辑、修复 bug 或修改行为，需要证明代码可工作时。',
  'understand': '分析代码库并生成交互式知识图谱，用于理解架构、组件和关系。',
  'understand-chat': '基于知识图谱向代码库提问，帮助理解代码。',
  'understand-dashboard': '启动交互式 Web dashboard，可视化代码库知识图谱。',
  'understand-diff': '分析 git diff 或 pull request，理解变更内容、受影响组件和风险。',
  'understand-domain': '从代码库提取业务领域知识，并生成交互式领域流程图；可独立轻量扫描，也可基于已有 /understand 知识图谱。',
  'understand-explain': '深入解释代码库中的特定文件、函数或模块。',
  'understand-knowledge': '分析 Karpathy 模式的 LLM wiki 知识库，生成包含实体抽取、隐含关系和主题聚类的交互式知识图谱。',
  'understand-onboard': '为加入项目的新成员生成 onboarding 指南。',
  'using-agent-skills': '发现和调用 agent skills 的元技能。适用于会话开始或需要判断当前任务应使用哪个 skill 时。',
};

function stripQuotes(value) {
  if (typeof value !== 'string') return value;
  const trimmed = value.trim();
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    return trimmed.slice(1, -1);
  }
  return value;
}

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
  const name = stripQuotes(fm.name || dirent.name);
  const description = stripQuotes(fm.description || '');
  entries.push({
    directory: dirent.name,
    name,
    description,
    description_zh: zhDescriptions[dirent.name] || zhDescriptions[name] || description,
    path: skillDir.replace(/\\/g, '/'),
  });
}
entries.sort((a, b) => a.name.localeCompare(b.name));

const generatedAt = new Date().toISOString();
const json = { generatedAt, count: entries.length, skills: entries };
fs.writeFileSync(path.join(outRoot, 'skills.json'), JSON.stringify(json, null, 2), 'utf8');

function cell(value) {
  return String(value || '').replace(/\r?\n/g, '<br>').replace(/\|/g, '\\|');
}

const readme = `# Codex Skills Registry\n\n生成时间：${generatedAt}\n\n本仓库记录当前安装在 \`C:/Users/11691/.codex/skills\` 下的 Codex skills。\n\n当前总数：${entries.length}\n\n## Skills\n\n| Skill | 目录 | 中文描述 |\n| --- | --- | --- |\n${entries.map(s => `| \`${s.name.replace(/`/g, '')}\` | \`${s.directory.replace(/`/g, '')}\` | ${cell(s.description_zh)} |`).join('\n')}\n\n## 文件\n\n- \`skills.json\`：机器可读清单，包含英文原始描述和中文描述。\n- \`README.md\`：人类可读清单，默认显示中文描述。\n- \`scripts/generate-skills-registry.js\`：重新生成清单的脚本。\n\n## 刷新方式\n\n安装或删除 skills 后运行：\n\n\`\`\`powershell\nnode scripts/generate-skills-registry.js\ngit add README.md skills.json scripts/generate-skills-registry.js\ngit commit -m "Update skills registry"\ngit push\n\`\`\`\n`;
fs.writeFileSync(path.join(outRoot, 'README.md'), readme, 'utf8');
console.log(`Generated ${entries.length} skills in ${outRoot}`);
