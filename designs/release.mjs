/**
 * [INPUT]: 依赖 ../public/releases.json（应用内更新与站点共用的发布源）。
 * [OUTPUT]: 对外提供 RELEASE（最新一条正式版）与 RELEASES（正式版列表，含短日期与精炼能力标签）。
 * [POS]: designs 生成页的唯一版本事实来源；首页与获取页在构建时读取，发版只需更新 releases.json。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */
import { readFileSync } from 'node:fs';

const isHttpUrl = (value) => typeof value === 'string' && /^https?:\/\//.test(value);
const feed = JSON.parse(readFileSync(new URL('../public/releases.json', import.meta.url), 'utf8'));
if (!Array.isArray(feed)) throw new Error('releases.json 必须是数组');

const published = feed.filter((entry) => (
  entry && !entry.draft && !entry.prerelease
  && typeof entry.tag_name === 'string' && entry.tag_name.trim()
  && typeof entry.sha256 === 'string' && entry.sha256.trim()
  && isHttpUrl(entry.html_url) && isHttpUrl(entry.dmg_url)
));
const latest = published[0];
if (!latest) throw new Error('releases.json 缺少可用的正式版条目（tag_name / html_url / dmg_url / sha256）');

const TAG_RULES = [
  [/全量加密备份|加密灾备|上线安全检查/, '全量加密备份'],
  [/五栏工作台|对称通道拓扑/, '五栏工作台'],
  [/Tailscale/, 'Tailscale 兼容'],
  [/静默归档|Shadow Archive|三模态/, '静默归档'],
  [/生命周期|墓碑账本|KYC/, '生命周期治理'],
  [/离线商业授权|Ed25519|激活码/, '离线授权'],
  [/会话重铸|Session Remint/, '会话重铸'],
  [/波动掉线|波动自愈|退避重连/, '波动自愈'],
  [/多通道|副通道/, '多通道'],
  [/Desktop 冻结|冻结/, 'Desktop 冻结'],
  [/看门狗/, '看门狗'],
  [/自动核验/, '自动核验'],
  [/自动恢复/, '自动恢复'],
  [/休眠/, '休眠锁闸'],
  [/系统扩展/, '系统扩展'],
  [/公证版/, '公证版'],
  [/隔离/, '会话隔离'],
];

const extractTags = (body) => {
  const text = typeof body === 'string' ? body : '';
  const tags = [];
  for (const [pattern, label] of TAG_RULES) {
    if (pattern.test(text) && !tags.includes(label)) tags.push(label);
    if (tags.length === 2) return tags;
  }
  if (tags.length) return tags;
  const fallback = text.replace(/（[^）]*）/g, '').split(/[：。，、]/)[0].trim().slice(0, 8);
  return [fallback || '版本更新'];
};

const toRelease = (entry) => {
  const date = typeof entry.published_at === 'string' ? entry.published_at.slice(0, 10) : '';
  return Object.freeze({
    version: entry.tag_name.trim(),
    date,
    shortDate: date ? date.slice(5) : '',
    tags: Object.freeze(extractTags(entry.body)),
    notes: entry.html_url,
    dmg: entry.dmg_url,
    sha: entry.sha256.slice(0, 8),
  });
};

export const RELEASES = Object.freeze(published.map(toRelease));
export const RELEASE = RELEASES[0];
