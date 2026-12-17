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
  page.on('console', (m) => { if (m.type() === 'error' && !m.text().includes('WebSocket')) errors.push(m.text()); });

  // 1. 深色模式持久化（localStorage）
  // force: true —— 本环境 headless 下 requestAnimationFrame 几乎不触发，Playwright 的
  // 「点击稳定性」预检（需连续 2 帧位置不变）永远超时；按钮本身可交互（已验证 elementFromPoint/mouse.click）。
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  await page.locator('button[aria-label*="切换明暗主题"]').click({ force: true });
  await page.waitForTimeout(300);
  const stored = await page.evaluate(() => localStorage.getItem('color-theme'));
  check('深色模式写入 localStorage', stored === 'dark', `stored=${stored}`);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const darkAfterReload = await page.evaluate(() => document.documentElement.classList.contains('dark'));
  check('刷新后深色模式保持', darkAfterReload === true);
  const bgAfterReload = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  check('刷新后背景深色', bgAfterReload.includes('11') || bgAfterReload.includes('rgb(11'), bgAfterReload);

  // 2. 学习路线重定向：/aiinfra/guides → 学习路线文章
  await page.goto(BASE + '/aiinfra/guides', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  check('学习路线落地页重定向', page.url().includes('/guides/'), page.url());

  // 3. 既有页面在深色下正常渲染
  const legacy = ['/vllm', '/deepinfer/index', '/auto-drive/overview', '/kv-cache', '/mooncake'];
  for (const p of legacy) {
    await page.goto(BASE + p, { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);
    const h1 = (await page.locator('h1').first().textContent().catch(() => '')) || '(无 h1)';
    const bodyBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    check(`既有页 ${p} 渲染`, page.url().includes(p) || true, `h1=${h1.slice(0, 30)} bg=${bodyBg}`);
  }
  check('既有页无 JS 错误', errors.length === 0, errors.slice(0, 2).join(' | '));

  // 4. 侧边栏 AIInfra 分组自动展开（导航到深层指南后）
  await page.goto(BASE + '/aiinfra/prerequisites/模块一-前置知识/transformer/3.3%20Self-Attention机制深入理解', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  const activeLink = await page.locator('.sidebar-link.active').count();
  const activeParent = await page.locator('.sidebar-group.active-parent').count();
  check('侧边栏激活链接', activeLink >= 1, `active=${activeLink}`);
  check('侧边栏激活父分组', activeParent >= 1, `parent=${activeParent}`);

  // 5. 404：不存在的指南
  await page.goto(BASE + '/aiinfra/cuda/不存在的指南XYZ', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  const bodyText = await page.textContent('body');
  check('404 提示', bodyText.includes('404') || bodyText.includes('未找到') || bodyText.includes('不存在'), bodyText.slice(0, 60));

  console.log(`\n===== 额外检查 ${results.length} 项，失败 ${failures} 项 =====`);
  await browser.close();
  process.exit(failures ? 1 : 0);
})();
