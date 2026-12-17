const { chromium } = require('playwright');

const BASE = 'http://localhost:3200';
const results = [];
let failures = 0;

function check(name, ok, extra = '') {
  results.push({ name, ok, extra });
  if (!ok) failures++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? '  — ' + extra : ''}`);
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error' && !m.text().includes('WebSocket') && !m.text().includes('websocket')) errors.push(m.text()); });

  // 1. Home page
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  check('首页 Hero 标题', await page.locator('.aiinfra-hero-title').count() === 1, await page.locator('.aiinfra-hero-title').first().textContent());
  check('首页分类卡片(≥5)', (await page.locator('.aiinfra-cat-card').count()) >= 5, `cards=${await page.locator('.aiinfra-cat-card').count()}`);
  check('首页统计', await page.locator('.stat-card').count() === 4);
  check('首页学习路径', await page.locator('.learning-path').count() === 1);
  check('首页无JS错误', errors.length === 0, errors.slice(0, 2).join(' | '));

  // 2. Module landing
  await page.goto(BASE + '/aiinfra/cuda', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  const moduleTitle = await page.locator('.aiinfra-hero-title').first().textContent();
  check('CUDA 模块落地页', moduleTitle.includes('CUDA'), moduleTitle);

  // 3. Guide page with mermaid + images (推理优化第7章 7.3)
  await page.goto(BASE + '/aiinfra/inference/模块四-推理优化/第7章-PD解耦架构/7.3-KV-Cache传输与Connector', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  const imgs = await page.locator('.aiinfra-prose img').count();
  const broken = [];
  for (let i = 0; i < imgs; i++) {
    const src = await page.locator('.aiinfra-prose img').nth(i).getAttribute('src');
    if (src && src.startsWith('/images/')) {
      const resp = await page.request.get(BASE + src);
      if (resp.status() !== 200) broken.push(`${src}->${resp.status()}`);
    }
  }
  check('指南页图片加载', broken.length === 0, `imgs=${imgs}${broken.length ? ' broken:' + broken.join(',') : ''}`);
  check('指南页面包屑/正文', await page.locator('.aiinfra-prose').count() === 1);
  const prevNext = await page.locator('.prev-next, a[href*="/aiinfra/inference/"]').count();
  check('指南页上一篇/下一篇链接', prevNext >= 2, `links=${prevNext}`);
  // mermaid 懒渲染：滚动到图所在区域后应出现 SVG
  let mermaidSvgs = 0;
  for (let i = 0; i < 12 && mermaidSvgs === 0; i++) {
    await page.mouse.wheel(0, 1500);
    await page.waitForTimeout(400);
    mermaidSvgs = await page.locator('.aiinfra-prose svg').count();
  }
  check('指南页 mermaid 渲染出 SVG', mermaidSvgs >= 1, `svgs=${mermaidSvgs}`);
  check('指南页无JS错误', errors.length === 0, errors.slice(0, 2).join(' | '));

  // 3b. CUDA 指南：代码块复制按钮 + KaTeX
  await page.goto(BASE + '/aiinfra/cuda/模块二-CUDA编程与算子优化/5.1-CUDA%20Softmax朴素实现优化', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  const codeBlocks = await page.locator('pre.md-code-block').count();
  const copyBtns = await page.locator('pre.md-code-block .md-copy-btn').count();
  check('CUDA 指南代码块', codeBlocks >= 3, `blocks=${codeBlocks}`);
  check('CUDA 指南复制按钮', copyBtns >= 3, `btns=${copyBtns}`);
  const katexSpans = await page.locator('.katex').count();
  check('CUDA 指南 KaTeX 公式', katexSpans >= 1, `katex=${katexSpans}`);

  // 5. Interview index + detail
  await page.goto(BASE + '/aiinfra/interview', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  const companyCards = await page.locator('a[href*="/aiinfra/interview/"]').count();
  check('面试索引有公司/题目链接', companyCards >= 5, `links=${companyCards}`);
  const firstLink = await page.locator('a[href*="/aiinfra/interview/"]').first().getAttribute('href');
  if (firstLink) {
    await page.goto(BASE + firstLink, { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);
    check('面试详情页正文', await page.locator('.aiinfra-prose').count() === 1);
  }

  // 6. Update log
  await page.goto(BASE + '/aiinfra/blog/update-log', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  check('更新日志正文', await page.locator('.aiinfra-prose').count() === 1);

  // 7. Dark mode toggle
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  const themeBtn = page.locator('button[aria-label*="切换明暗主题"]');
  check('主题切换按钮存在', await themeBtn.count() === 1);
  await themeBtn.click();
  await page.waitForTimeout(300);
  const isDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
  check('点击后 html.dark 生效', isDark === true);
  const darkBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  check('深色下 body 背景', darkBg.includes('11') || darkBg.includes('rgb(11') || darkBg.includes('0, 0, 0'), darkBg);

  // 8. TopNav 搜索
  await page.fill('.topnav-search-input', 'Attention');
  await page.waitForTimeout(400);
  const searchResults = await page.locator('.topnav-search-result').count();
  check('顶部搜索有结果', searchResults >= 1, `results=${searchResults}`);
  if (searchResults > 0) {
    await page.locator('.topnav-search-result').first().click();
    await page.waitForTimeout(500);
    check('搜索点击跳转', page.url().includes('/aiinfra/'), page.url());
  }

  // 9. Sidebar 跟随顶部菜单：知识库页显示完整 AIInfra 树，无 Tab 按钮
  await page.goto(BASE + '/aiinfra', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  check('侧边栏无 Tab 按钮', (await page.locator('.sidebar-tab').count()) === 0);
  const brandText = ((await page.locator('.sidebar-brand').textContent()) ?? '').trim();
  check('侧边栏标题=AI Infra 知识库', brandText === 'AI Infra 知识库', brandText);
  const sidebarGroups = await page.locator('.sidebar-group').count();
  check('侧边栏分类分组(≥4)', sidebarGroups >= 4, `groups=${sidebarGroups}`);

  // 9b. 顶部菜单联动：CUDA 分类页显示 CUDA 子目录，LLM 模块页显示模块目录
  await page.goto(BASE + '/aiinfra/cuda', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const cudaBrand = ((await page.locator('.sidebar-brand').textContent()) ?? '').trim();
  check('联动: CUDA 页侧栏标题', cudaBrand === 'CUDA 算子优化', cudaBrand);
  await page.goto(BASE + '/overview', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const llmBrand = ((await page.locator('.sidebar-brand').textContent()) ?? '').trim();
  check('联动: LLM模块页侧栏标题', llmBrand === 'LLM 推理框架', llmBrand);
  await page.goto(BASE + '/deepinfer/index', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const deepBrand = ((await page.locator('.sidebar-brand').textContent()) ?? '').trim();
  check('联动: DeepInfer页侧栏标题', deepBrand === 'DeepInfer', deepBrand);

  // 10. 页面内站内链接跳转
  await page.goto(BASE + '/aiinfra/guides/AI%20Infra%E5%AD%A6%E4%B9%A0%E8%B7%AF%E7%BA%BF', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  check('学习路线指南页', await page.locator('.aiinfra-prose').count() === 1, page.url());

  console.log(`\n===== 共 ${results.length} 项检查，失败 ${failures} 项 =====`);
  console.log('页面 JS 错误汇总:', errors.length ? errors.slice(0, 5) : '无');
  await browser.close();
  process.exit(failures ? 1 : 0);
})();
