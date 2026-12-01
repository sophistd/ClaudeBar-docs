/**
 * [INPUT]: 依赖 ../public/scripts/site-navigation.mjs 的 renderSiteNavigation、./release.mjs 的最新正式版、./kit-source.mjs 的 kitButton、
 *          ./home-tokens.mjs 的 GATES/CAMERA/trailCss；公开事实取自 concepts/security、guides/multi-account-isolation、concepts/network-egress。
 * [OUTPUT]: 对外提供 renderHome() → 山路纸带首页完整 HTML、portalMark() 品牌标记、CHAPTERS 章节表。
 * [POS]: 首页四层柔性编码的第三层（组件与自适应组合），也是文案与结构的唯一来源，由 build.mjs 写成 index.html。
 *        组件只声明「我是第几章（data-chapter / data-shot）、我是哪颗珠子（data-bead）、哪张层标签（data-chip）」；
 *        镜头、路头、分层与卡片显隐都由 home.mjs 按滚动换算，样式归 home.css。没有脚本或 WebGL 时，同一份 HTML 是一页从上往下读的黑底长文。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */
import { renderSiteNavigation } from '../public/scripts/site-navigation.mjs';
import { RELEASE, RELEASES } from './release.mjs';
import { kitButton } from './kit-source.mjs';
import { GATES, CAMERA, trailCss } from './home-tokens.mjs';

const docs = (path = '') => `/ClaudeBar-docs/zh/${path}`;
const esc = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const releasesUrl = RELEASE.notes.replace(/\/tag\/[^/]+$/, '');
const arrow = '<svg class="arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></svg>';
const downloadIcon = '<svg class="icon" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2.5v8m-3.5-3.5L8 10.5 11.5 7M3 13.5h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></svg>';

/** 应用图标的门框几何：只作页头与页脚的品牌标记，不进 3D 场景。 */
export const portalMark = (cls = 'mark') => `<svg class="${cls}" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M15.2 6v-.4a2.8 2.8 0 0 0-2.8-2.8H5.6a2.8 2.8 0 0 0-2.8 2.8v6.8a2.8 2.8 0 0 0 2.8 2.8h6.8a2.8 2.8 0 0 0 2.8-2.8V12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="10" cy="9" r="1.2" fill="currentColor"/></svg>`;

// ============================================================================
//  章节：id、索引名、镜头下标。山顶之后的平常滚动章节按访问频率排布（更新 → 路线）
// ============================================================================
export const CHAPTERS = [
  ['top', '总览', 0], ['start', '起点', 1], ['session', '隔离', 2], ['env', '对齐', 3], ['leak', '封堵', 4],
  ['gate', '门禁', 5], ['layers', '分层', 6], ['summit', '下载', 7], ['workbench', '工作台', 7],
  ['concepts', '概念', 7], ['architecture', '架构', 7], ['updates', '更新', 7], ['roadmap', '路线', 7],
];

// 对象与概念框架（每条直达对应公开文档；标题、摘要、图标、链接）
const CONCEPTS = [
  ['档案 · 通道 · 入口', '账号档案绑定独立回环端口与受控应用。', '<rect x="3" y="4" width="7" height="16" rx="1"/><rect x="14" y="4" width="7" height="16" rx="1"/>', docs('guides/multi-account-isolation/')],
  ['门禁状态机', '放行、宽限、熔断与待核四态单向受控。', '<path d="M12 3l7 3v5c0 4.5-3 7.8-7 10-4-2.2-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>', docs('reference/states/')],
  ['22 探针 · 17 超边', '按五层诊断出口、会话、DNS 与指纹碰撞。', '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>', docs('guides/diagnostics/')],
  ['上报治理 · 额度窗', '同源或静默上报，同步 5h/7d 与本地用量。', '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 20h8M12 18v2"/>', docs('guides/configuration/')],
];

// 架构与流程矢量图解（复用 public/diagrams 授权机制图）
const DIAGRAMS = [
  ['arch', '分层架构', 'architecture-zh.svg', 780, 348, 'ClaudeBar 三层协作架构：档案配置驱动探测核验，核验基线控制本地回环门禁与受控应用'],
  ['routes', '流量与路由', 'routes-zh.svg', 780, 326, '受控客户端流量经本地回环端口与核验基线转发至指定上游代理，未过核验时拦截'],
  ['recovery', '五步闭环自愈', 'recovery-zh.svg', 780, 330, '出口漂移检测、宽限期冻结、探针溯因、可逆修复与复验放行的五步闭环流程'],
];

// 四阶段公开演进路线（与 src/content/docs/zh/project/roadmap.mdx 保持同一口径；符号 + 阶段名 + 状态徽标）
const ROADMAP = [
  ['事前分舱', 'v0.6.0', true, '<rect x="3" y="4" width="7" height="16" rx="1"/><rect x="14" y="4" width="7" height="16" rx="1"/>'],
  ['事中自愈', 'v0.6.4', true, '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>'],
  ['会话重铸', 'v0.6.5', true, '<path d="M7 7h11l-3-3M17 17H6l3 3"/>'],
  ['特权证成', '规划中', false, '<path d="M12 3l7 3v5c0 4.5-3 7.8-7 10-4-2.2-7-5.5-7-10V6l7-3z"/>'],
];

/** 读数：键 · 值。全页只在页脚说一次「示意」。 */
const readout = (rows) => `<dl class="readout">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const edge = (text) => `<p class="edge">${text}</p>`;
const textLink = (text, href) => `<a class="text-link" href="${href}">${text}${arrow}</a>`;
const card = (id, kicker, title, body, extra = '', bead = '') => `<section class="chapter" id="${id}" data-chapter data-shot="${CHAPTERS.find(([c]) => c === id)[2]}" aria-labelledby="${id}-title">
  <div class="hold"><article class="card glass"${bead ? ` data-card-bead="${bead}"` : ''}>
    <p class="kicker">${bead ? `<i class="dot" data-for="${bead}" aria-hidden="true"></i>` : ''}${kicker}</p>
    <h2 id="${id}-title">${title}</h2>
    <p class="body">${body}</p>
    ${extra}
  </article></div>
</section>`;

const gateCards = [
  card('start', '起点 · 你的 Mac', '一个账号，一份档案。', '走哪条上游、开哪个浏览器，档案里写定。',
    readout([['档案', 'work-jp'], ['浏览器', 'Chrome'], ['上游', 'SOCKS5']]), 's'),
  card('session', '第一关 · 会话隔离', '各用各的抽屉。', 'Cookie、CLI 的 userID、Desktop 设备目录，各存一份。',
    readout([['Cookie', '独立'], ['userID', '独立'], ['P19 碰撞', '未发现']]) + edge('同内核多开，硬件指纹仍相同。') + textLink('看会话隔离', 'sessions.html'), 'session'),
  card('env', '第二关 · 环境对齐', '出口在东京，钟也在东京。', '时区和语言跟着出口走，宿主的杂变量先剥掉。',
    readout([['时区', 'Asia/Tokyo'], ['语言', 'ja-JP'], ['宿主变量', '已剥离']]), 'env'),
  card('leak', '第三关 · 暗道封堵', '不许抄近路。', 'DNS 走远端；IPv6、STUN、QUIC 用启动参数关掉。',
    readout([['DNS', '远端'], ['IPv6', '已关'], ['STUN · QUIC', '参数缓解']]) + edge('宿主仍有公网 IPv6，只算参数缓解。'), 'leak'),
  card('gate', '第四关 · 出口门禁', '出口一变，立刻停下。', '启动前先核出口、记基线；对不上就拦下或隔离。',
    readout([['基线', 'JP · AS2516'], ['本次', 'JP · AS2516'], ['多源', '3 / 3 一致']]) + textLink('看门禁路径', 'network.html'), 'gate'),
  card('layers', '拆开看', '四层，一层不少。', '请求逐层穿过。再往下，是工具管不到的地方。', edge('不承诺防封。')),
];

// 当前版本工作台的截图（演示数据）
const SHOTS = [
  ['launchpad', '监控台', 'workbench-overview-dark.png', 'ClaudeBar 监控台：顶部展示门禁放行中（US 22/22）、通道与受控入口态势、用量热力图与底部使用统计 Bento'],
  ['repair', '检查与修复', 'workbench-topology-dark.png', 'ClaudeBar 检查与修复：出口、检查、同一出口与风险四项指标，左侧风险关系，右侧 22 项检查'],
  ['preflight', '发前预检', 'workbench-preflight-dark.png', 'ClaudeBar 发前预检：分阶段判定，左侧原文与改写结果，右侧风险分布'],
  ['ledger', '出口记录', 'workbench-ledger-dark.png', 'ClaudeBar 出口记录：近 6 小时与 30 天出口 IP 掩码、住宅线路 ASN 与线路波动日志'],
  ['settings', '隔离与偏好', 'workbench-settings-dark.png', 'ClaudeBar 系统偏好：独立配置空间、独立 Desktop 数据、宽限期冻结与机房 ASN 拦截开关'],
];

const FOOTER_COLUMNS = [
  ['产品', [['门禁路径', 'network.html'], ['会话隔离', 'sessions.html'], ['获取方式', 'access.html']]],
  ['文档', [['认识 ClaudeBar', docs('start/introduction/')], ['首次配置', docs('start/first-setup/')], ['诊断指南', docs('guides/diagnostics/')], ['命令行参考', docs('reference/cli/')]]],
  ['项目', [['演进路线图', docs('project/roadmap/')], ['最近更新', '#updates'], ['保护边界', docs('concepts/security/')], ['验证记录', docs('project/status/')], ['常见问题', docs('project/faq/')], ['发布说明', RELEASE.notes]]],
];

const bead = (key, inner) => `<span class="bead" data-bead="${key}" data-state="idle">${inner}</span>`;
const icon = (paths) => `<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
const overlay = () => `<div class="overlay" data-overlay aria-hidden="true">
  ${bead('s', '<b>S</b>')}
  ${GATES.map((g) => bead(g.key, icon(g.icon))).join('\n  ')}
  ${bead('flag', icon('<path d="M6 21V4h11l-2.5 4L17 12H6"/>'))}
  ${GATES.map((g, i) => `<span class="chip glass" data-chip="${i}"><i data-for="${g.key}"></i>0${i + 1} ${g.name}</span>`).join('\n  ')}
</div>`;

const sections = () => `<section class="chapter hero" id="top" data-chapter data-shot="0" aria-labelledby="top-title">
  <div class="hold"><div class="hero-copy">
    <h1 id="top-title">出口不对，<br/>就不出发。</h1>
    <p class="body">ClaudeBar 在菜单栏，替你先过四道关。</p>
  </div></div>
</section>
${gateCards.join('\n')}
<section class="chapter summit" id="summit" data-chapter data-shot="7" aria-labelledby="summit-title">
  <div class="hold"><div class="board">
    <h2 id="summit-title">只走核过的那条路。</h2>
    <p class="body">装进菜单栏，每次出发前先核一遍。</p>
    <p class="actions"><a class="get" href="${RELEASE.dmg}">${downloadIcon}<span>下载 ClaudeBar</span></a>${textLink('读安装说明', docs('start/installation/'))}${textLink('看演进路线图', docs('project/roadmap/'))}</p>
    <p class="meta">${RELEASE.version} · macOS 14+ · Apple Silicon · SHA-256 <code>${RELEASE.sha}</code></p>
  </div></div>
</section>
<section class="chapter workbench" id="workbench" data-chapter data-shot="7" aria-labelledby="workbench-title">
  <div class="bench glass">
    <h2 id="workbench-title">状态在菜单栏，细节在工作台。</h2>
    <div class="device" data-gallery>
      <div class="seg tabs" role="tablist" aria-label="工作台界面">
        ${SHOTS.map(([id, label], i) => `<button type="button" role="tab" id="tab-${id}" aria-controls="shot-${id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${label}</button>`).join('')}
      </div>
      ${SHOTS.map(([id, , file, alt], i) => `<figure class="shot" id="shot-${id}" role="tabpanel" aria-labelledby="tab-${id}"${i ? ' hidden' : ''}><img src="../public/screenshots/${file}" width="2080" height="1360" alt="${alt}" loading="lazy" decoding="async"/></figure>`).join('')}
    </div>
  </div>
</section>
<section class="chapter panel-section" id="concepts" data-chapter data-shot="7" aria-labelledby="concepts-title">
  <div class="geist-panel cb-panel">
    <div class="panel-head">
      <h2 id="concepts-title" class="text-heading-24">对象与概念框架</h2>
      ${kitButton(`<span>概念总览</span>${arrow}`, { href: docs('concepts/architecture/'), variant: 'ghost small', className: 'cb-button' })}
    </div>
    <ul class="feature-grid">${CONCEPTS.map(([title, desc, paths, href]) => `<li><a class="feature-card" href="${href}">
      <span class="stage-icon" aria-hidden="true">${icon(paths)}</span>
      <span class="feature-copy"><span class="feature-title">${title}</span><span class="feature-desc">${desc}</span></span>
      ${arrow}
    </a></li>`).join('')}</ul>
  </div>
</section>
<section class="chapter panel-section" id="architecture" data-chapter data-shot="7" aria-labelledby="architecture-title">
  <div class="geist-panel cb-panel">
    <div class="panel-head">
      <h2 id="architecture-title" class="text-heading-24">架构与流程解析</h2>
      ${kitButton(`<span>图解导读</span>${arrow}`, { href: docs('concepts/visual-guide/'), variant: 'ghost small', className: 'cb-button' })}
    </div>
    <div class="diagram-gallery" data-gallery>
      <div class="seg tabs" role="tablist" aria-label="架构与流程解析">
        ${DIAGRAMS.map(([id, label], i) => `<button type="button" role="tab" id="tab-diag-${id}" aria-controls="diag-${id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${label}</button>`).join('')}
      </div>
      ${DIAGRAMS.map(([id, , file, w, h, alt], i) => `<figure class="shot diagram-shot" id="diag-${id}" role="tabpanel" aria-labelledby="tab-diag-${id}"${i ? ' hidden' : ''}><img src="../public/diagrams/${file}" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async"/></figure>`).join('')}
    </div>
  </div>
</section>
<section class="chapter panel-section" id="updates" data-chapter data-shot="7" aria-labelledby="updates-title">
  <div class="geist-panel cb-panel">
    <div class="panel-head">
      <h2 id="updates-title" class="text-heading-24">更新</h2>
      ${kitButton(`<span>全部发布</span>${arrow}`, { href: esc(releasesUrl), variant: 'ghost small', className: 'cb-button' })}
    </div>
    <ul class="update-list">${RELEASES.slice(0, 3).map((r, i) => `<li><a class="update-row" href="${esc(r.notes)}">
      <span class="cb-badge${i === 0 ? ' success' : ''}">${esc(r.version)}</span>
      <span class="update-tags">${r.tags.map((tag) => `<span class="tag-chip">${esc(tag)}</span>`).join('')}</span>
      ${r.date ? `<time class="update-date" datetime="${esc(r.date)}">${esc(r.shortDate)}</time>` : '<span class="update-date"></span>'}
      ${arrow}
    </a></li>`).join('')}</ul>
  </div>
</section>
<section class="chapter panel-section" id="roadmap" data-chapter data-shot="7" aria-labelledby="roadmap-title">
  <div class="geist-panel cb-panel">
    <div class="panel-head">
      <h2 id="roadmap-title" class="text-heading-24">路线</h2>
      ${kitButton(`<span>完整路线</span>${arrow}`, { href: docs('project/roadmap/'), variant: 'ghost small', className: 'cb-button' })}
    </div>
    <ol class="roadmap-grid">${ROADMAP.map(([name, tag, done, paths]) => `<li class="roadmap-item">
      <span class="stage-icon" aria-hidden="true">${icon(paths)}</span>
      <span class="stage-name">${name}</span>
      <span class="cb-badge${done ? ' success' : ''}">${tag}</span>
    </li>`).join('')}</ol>
  </div>
</section>`;

const footer = () => `<footer class="foot"><div class="foot-inner">
  <div class="foot-lead"><a href="/ClaudeBar-docs/" class="brand" aria-label="ClaudeBar 首页">${portalMark()}<span>ClaudeBar</span></a></div>
  ${FOOTER_COLUMNS.map(([title, items]) => `<nav class="foot-col" aria-label="${title}"><h2>${title}</h2><ul>${items.map(([label, href]) => `<li><a href="${href}">${label}</a></li>`).join('')}</ul></nav>`).join('')}
  <div class="foot-base"><span>ClaudeBar 是独立项目，与 Anthropic 无隶属，也未获其背书。</span><span>卡片读数为示意。</span></div>
</div></footer>`;

export function renderHome() {
  if (CHAPTERS.length < CAMERA.length) throw new Error('章节少于镜头数量');
  return `<!doctype html>
<!-- [INPUT]: home-source.mjs 的公开文案与结构、home.css、assets/home.bundle.js。
     [OUTPUT]: ClaudeBar 山路纸带产品首页。
     [POS]: designs 的生成页面，请修改 home-source.mjs。
     [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md -->
<html lang="zh-CN" data-theme="dark"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/>
<meta name="description" content="ClaudeBar：Mac 菜单栏里的出口门禁。会话、环境、暗道、出口四道关，哪一道没过就不出发。"/>
<meta name="theme-color" content="#0f0f10"/><meta name="color-scheme" content="dark"/>
<title>ClaudeBar · 出口不对，就不出发</title><link rel="canonical" href="https://sophistd.github.io/ClaudeBar-docs/"/>
<link rel="icon" href="../public/favicon.svg" type="image/svg+xml"/>
<link rel="preload" href="../public/fonts/Geist-Variable.woff2" as="font" type="font/woff2" crossorigin/>
<link rel="stylesheet" href="../public/styles/geist.css"/><link rel="stylesheet" href="../public/styles/ui-kit.css"/><style data-tokens>${trailCss()}</style><link rel="stylesheet" href="home.css?v=${esc(RELEASE.version)}-2"/><script>document.documentElement.classList.add('js')</script><script type="module" src="assets/home.bundle.js"></script></head>
<body class="home"><a class="skip" href="#main">跳至正文</a>
<canvas class="stage" data-stage aria-hidden="true"></canvas>
${overlay()}
<svg class="leaders" data-leaders aria-hidden="true"></svg>
<header class="bar"><div class="bar-inner">
  <a href="/ClaudeBar-docs/" class="brand" aria-label="ClaudeBar 首页">${portalMark()}<span>ClaudeBar</span></a>
  ${renderSiteNavigation('product')}
  <span class="spacer"></span>
  <div class="seg glass mode" role="group" aria-label="视图" data-mode-switch><button type="button" data-mode="2d" aria-pressed="false" aria-label="2D 平面视图" disabled>2D</button><button type="button" data-mode="3d" aria-pressed="true" aria-label="3D 立体视图" disabled>3D</button></div>
  ${kitButton(`${downloadIcon}<span>下载</span>`, { href: RELEASE.dmg, variant: 'small', className: 'cb-button bar-get', attributes: `aria-label="下载 ClaudeBar ${RELEASE.version}"` })}
</div></header>
<nav class="index" aria-label="章节" data-index><ol>${CHAPTERS.map(([id, label], i) => `<li><a href="#${id}" data-chapter-link><em>${String(i + 1).padStart(2, '0')}</em><span>${label}</span></a></li>`).join('')}</ol><p class="index-count" aria-hidden="true"><b data-count>01</b> / ${String(CHAPTERS.length).padStart(2, '0')}</p></nav>
<main id="main">${sections()}</main>
${footer()}
</body></html>`;
}
