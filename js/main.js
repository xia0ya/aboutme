// 内容配置
const siteContent = {
  whoami: {
    command: 'whoami',
    type: 'text',
    output: [
      '跨境电商从业者，专注自动化运营',
      '用代码提升效率，写脚本减少重复工作',
      '关注 AI + 电商的结合',
      '持续折腾中'
    ]
  },
  projects: {
    command: 'ls -la ./projects/',
    type: 'projects',
    output: [
      { name: 'Agent-Reach', desc: '让 AI agent 搜索全网的 CLI 工具', tech: ['Python'] },
      { name: 'annotated_deep_learning_paper_implementations', desc: '60+ 深度学习论文实现与笔记', tech: ['Python'] },
      { name: 'baoyu-skills', desc: '绘图相关技能集', tech: ['Python'] }
    ]
  },
  skills: {
    command: 'cat ./skills.md',
    type: 'skills',
    output: ['Python', 'R', 'Stata', 'SQL', 'Shell']
  },
  contact: {
    command: 'cat ./contact.txt',
    type: 'contact',
    output: [
      'GitHub: github.com/xia0ya',
      'Email: 2949774174@qq.com'
    ]
  }
};

// 工具函数
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

// 逐字打字效果
async function typeWriter(element, text, delay = 40) {
  element.textContent = '';
  for (const char of text) {
    element.textContent += char;
    await sleep(delay);
  }
}

// 渲染项目卡片
function renderProject(project) {
  const card = document.createElement('div');
  card.className = 'project-card';

  const name = document.createElement('div');
  name.className = 'project-name';
  name.textContent = project.name;

  const desc = document.createElement('div');
  desc.className = 'project-desc';
  desc.textContent = project.desc;

  const tech = document.createElement('div');
  tech.className = 'project-tech';
  tech.textContent = project.tech.join(' | ');

  card.appendChild(name);
  card.appendChild(desc);
  card.appendChild(tech);

  return card;
}

// 渲染技能徽章
function renderSkillBadge(skill) {
  const badge = document.createElement('span');
  badge.className = 'skill-badge';
  badge.textContent = skill;
  return badge;
}

// 渲染联系链接
function renderContactLink(text) {
  const link = document.createElement('a');
  link.className = 'contact-link';
  link.textContent = text;

  if (text.includes('github.com')) {
    link.href = `https://${text.replace('GitHub: ', '')}`;
    link.target = '_blank';
  } else if (text.startsWith('Email:')) {
    link.href = `mailto:${text.replace('Email: ', '')}`;
  } else if (text.includes('@') && text.includes('Twitter')) {
    link.href = `https://twitter.com/${text.replace('Twitter: @', '')}`;
    link.target = '_blank';
  }

  return link;
}

// 渲染整个内容区
async function renderContent() {
  const container = document.getElementById('content');

  for (const section of Object.values(siteContent)) {
    // 命令行
    const cmdLine = document.createElement('div');
    cmdLine.className = 'command-line';
    container.appendChild(cmdLine);
    await typeWriter(cmdLine, section.command, 40);
    await sleep(150);

    // 输出区
    const output = document.createElement('div');
    output.className = 'command-output';
    container.appendChild(output);

    if (section.type === 'text') {
      for (const line of section.output) {
        const p = document.createElement('p');
        output.appendChild(p);
        await typeWriter(p, line, 30);
        await sleep(80);
      }
    } else if (section.type === 'projects') {
      for (const project of section.output) {
        const card = renderProject(project);
        output.appendChild(card);
        await sleep(100);
      }
    } else if (section.type === 'skills') {
      const grid = document.createElement('div');
      grid.className = 'skills-grid';
      output.appendChild(grid);
      for (const skill of section.output) {
        const badge = renderSkillBadge(skill);
        grid.appendChild(badge);
        await sleep(80);
      }
    } else if (section.type === 'contact') {
      for (const line of section.output) {
        const link = renderContactLink(line);
        output.appendChild(link);
        await sleep(80);
      }
    }

    await sleep(250);
  }
}

// 启动
document.addEventListener('DOMContentLoaded', () => {
  // 触发淡入
  requestAnimationFrame(() => {
    document.body.classList.add('loaded');
  });
  renderContent();
});
