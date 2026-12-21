'use client';

import React, { useState, useCallback } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import styles from '@/styles/animations.module.css';

/* ──────────────── 中文读法（0‑10000） ──────────────── */
function numberToChinese(n: number): string {
  if (n === 0) return '零';
  if (n === 10000) return '一万';
  const d = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  const q = Math.floor(n / 1000);
  const h = Math.floor((n % 1000) / 100);
  const t = Math.floor((n % 100) / 10);
  const o = n % 10;

  let s = '';
  let needZero = false;
  if (q > 0) s += d[q] + '千';
  if (h > 0) {
    if (needZero) s += '零';
    s += d[h] + '百';
    needZero = false;
  } else if (s.length > 0 && (t > 0 || o > 0)) {
    needZero = true;
  }
  if (t > 0) {
    if (needZero) s += '零';
    if (s.length === 0 && t === 1) {
      s += '十';
    } else {
      s += d[t] + '十';
    }
    needZero = false;
  } else if (s.length > 0 && o > 0) {
    needZero = true;
  }
  if (o > 0) {
    if (needZero) s += '零';
    s += d[o];
  }
  return s;
}

/* ──────────────── 规则徽章 ──────────────── */
function getBadges(n: number): string[] {
  if (n === 0) return ['0 表示一个也没有'];
  if (n === 10000) return ['🎉 10个一千是一万！', '末尾 4 个 0 都不读'];
  const str = String(n);
  const badges: string[] = [];
  const trimmedEnd = str.replace(/0+$/, '');
  const trailingZeros = str.length - trimmedEnd.length;

  // 统计真正夹在非零数字中间的 0
  if (/00/.test(trimmedEnd)) {
    badges.push('中间连续两个0只读一个零');
  } else if (/0/.test(trimmedEnd)) {
    badges.push('中间的0要读出来');
  }
  if (trailingZeros > 0) {
    badges.push(`末尾 ${trailingZeros} 个 0 都不读`);
  }
  if (badges.length === 0) {
    badges.push('每一位都非 0，从高位依次读');
  }
  return badges;
}

/* ──────────────── 数的组成 ──────────────── */
function getComposition(n: number): string {
  if (n === 0) return '0（各位都是 0）';
  if (n === 10000) return '1个万（也就是 10个千）';
  const q = Math.floor(n / 1000);
  const h = Math.floor((n % 1000) / 100);
  const t = Math.floor((n % 100) / 10);
  const o = n % 10;
  const parts: string[] = [];
  if (q > 0) parts.push(`${q}个千`);
  if (h > 0) parts.push(`${h}个百`);
  if (t > 0) parts.push(`${t}个十`);
  if (o > 0) parts.push(`${o}个一`);
  return parts.join(' + ');
}

const POS_NAMES = ['万位', '千位', '百位', '十位', '个位'];
const POS_COLORS = ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'];
const BEAD_C = ['#c084fc', '#60a5fa', '#34d399', '#fbbf24', '#f87171'];
const POS_X = [110, 235, 360, 485, 610];
const PLACE_DELTAS = [10000, 1000, 100, 10, 1];

function getDigits(n: number): number[] {
  return [
    Math.floor(n / 10000),
    Math.floor((n % 10000) / 1000),
    Math.floor((n % 1000) / 100),
    Math.floor((n % 100) / 10),
    n % 10,
  ];
}

function highlightChinese(text: string): React.ReactNode[] {
  return text.split('').map((ch, i) => (
    <tspan key={i} fill={ch === '零' ? '#dc2626' : '#1e293b'} fontWeight={ch === '零' ? 800 : 700}>
      {ch}
    </tspan>
  ));
}

export default function Numbers10000Lab() {
  const [value, setValue] = useState(3005);
  const digits = getDigits(value);
  const chinese = numberToChinese(value);
  const badges = getBadges(value);
  const composition = getComposition(value);

  const addVal = useCallback((delta: number) => {
    setValue((v) => Math.max(0, Math.min(10000, v + delta)));
  }, []);

  const presets: [number, string][] = [
    [3005, '3005（中间双0）'],
    [4080, '4080（中末各0）'],
    [4500, '4500（末尾双0）'],
    [1999, '1999（拐弯+1）'],
    [9999, '9999（冲刺一万）'],
    [6248, '6248（无0四位数）'],
  ];

  const ctrlBtns: [string, () => void][] = [
    ['+1', () => addVal(1)],
    ['−1', () => addVal(-1)],
    ['+10', () => addVal(10)],
    ['+100', () => addVal(100)],
    ['+1000', () => addVal(1000)],
    ['归零', () => setValue(0)],
  ];

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#6366f1" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#4338ca' }}>10000以内数的认识 · 五档数位计数器</span>
        <button className={styles.controlBtn} onClick={() => setValue(3005)}>
          <RotateCcw size={14} /> 重置
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#f8fafc', borderRadius: 12, display: 'block' }}>
          {/* Title banner */}
          <rect x={16} y={12} width={688} height={30} rx={8} fill="#eef2ff" />
          <text x={360} y={32} textAnchor="middle" fontSize={14} fontWeight={700} fill="#4338ca">
            数位顺序表（从右往左：个位 → 十位 → 百位 → 千位 → 万位）· 点击各档 +1/−1 体验满十进一
          </text>

          {/* Counter base bar */}
          <rect x={48} y={208} width={624} height={8} rx={4} fill="#94a3b8" />

          {/* 5 place-value rods */}
          {POS_NAMES.map((name, i) => {
            const cx = POS_X[i];
            const digitVal = digits[i];
            const beadCount = Math.min(digitVal, 9);
            const isLeadingZero =
              (i === 0 && value < 10000) ||
              (i === 1 && value < 1000) ||
              (i === 2 && value < 100) ||
              (i === 3 && value < 10);

            return (
              <g key={name}>
                {/* Rod */}
                <rect x={cx - 3.5} y={58} width={7} height={152} rx={3.5} fill="#cbd5e1" />

                {/* Beads stacked from bottom up */}
                {Array.from({ length: beadCount }, (_, j) => {
                  const by = 198 - j * 15;
                  return (
                    <g key={j}>
                      <circle cx={cx} cy={by} r={7.8} fill={BEAD_C[i]} stroke="#ffffff" strokeWidth={1.4} />
                      <ellipse cx={cx - 2} cy={by - 2.5} rx={2.8} ry={1.8} fill="rgba(255,255,255,0.45)" />
                    </g>
                  );
                })}

                {/* Place label */}
                <rect x={cx - 30} y={222} width={60} height={22} rx={5} fill={POS_COLORS[i]} opacity={0.14} />
                <text x={cx} y={237} textAnchor="middle" fontSize={13} fontWeight={700} fill={POS_COLORS[i]}>
                  {name}
                </text>

                {/* Digit box */}
                <rect
                  x={cx - 22}
                  y={248}
                  width={44}
                  height={28}
                  rx={6}
                  fill="#ffffff"
                  stroke={isLeadingZero ? '#cbd5e1' : POS_COLORS[i]}
                  strokeWidth={2}
                />
                <text
                  x={cx}
                  y={269}
                  textAnchor="middle"
                  fontSize={20}
                  fontWeight={800}
                  fill={isLeadingZero ? '#cbd5e1' : POS_COLORS[i]}
                >
                  {digitVal}
                </text>

                {/* Zero placeholder note */}
                {digitVal === 0 && !isLeadingZero && (
                  <text x={cx} y={288} textAnchor="middle" fontSize={10} fontWeight={600} fill="#dc2626">
                    0 占位
                  </text>
                )}

                {/* +1 / -1 rod buttons */}
                <g
                  onClick={() => addVal(PLACE_DELTAS[i])}
                  style={{ cursor: 'pointer' }}
                >
                  <rect x={cx - 29} y={293} width={26} height={18} rx={4} fill={POS_COLORS[i]} opacity={0.9} />
                  <text x={cx - 16} y={306} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
                    +1
                  </text>
                </g>
                <g
                  onClick={() => addVal(-PLACE_DELTAS[i])}
                  style={{ cursor: 'pointer' }}
                >
                  <rect x={cx + 3} y={293} width={26} height={18} rx={4} fill="#94a3b8" />
                  <text x={cx + 16} y={306} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
                    −1
                  </text>
                </g>
              </g>
            );
          })}

          {/* Left card: writing & reading */}
          <rect x={20} y={322} width={334} height={88} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.5} />
          <text x={34} y={346} fontSize={12} fontWeight={700} fill="#64748b">
            ✏️ 写作：
          </text>
          <text x={96} y={348} fontSize={22} fontWeight={800} fill="#1e293b" fontFamily="'Courier New', monospace">
            {value}
          </text>

          <text x={34} y={374} fontSize={12} fontWeight={700} fill="#64748b">
            📖 读作：
          </text>
          <text x={96} y={375} fontSize={18} fontWeight={700}>
            {highlightChinese(chinese)}
          </text>

          {badges.slice(0, 2).map((badge, bi) => (
            <g key={badge}>
              <rect x={34 + bi * 158} y={385} width={152} height={18} rx={5} fill="#fef3c7" stroke="#fde68a" strokeWidth={1} />
              <text x={110 + bi * 158} y={398} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#92400e">
                {badge}
              </text>
            </g>
          ))}

          {/* Right card: composition */}
          <rect x={366} y={322} width={334} height={88} rx={10} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1.5} />
          <text x={380} y={344} fontSize={12} fontWeight={700} fill="#64748b">
            🧩 数的组成（位值拆解）
          </text>
          <text x={380} y={372} fontSize={15} fontWeight={700} fill="#1e293b">
            {composition}
          </text>
          <rect x={380} y={385} width={306} height={18} rx={5} fill="#eff6ff" stroke="#bfdbfe" strokeWidth={1} />
          <text x={533} y={398} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#1d4ed8">
            {value === 9999
              ? '🔥 试试点个位 +1：9999 连续进位变成 10000！'
              : value === 10000
              ? '🎉 满 10 个千向万位进 1：10 × 1000 = 10000！'
              : '💡 口诀：中间有0只读一个零，末尾有0都不读'}
          </text>
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {presets.map(([val, label]) => (
            <button
              key={label}
              className={`${styles.controlBtn} ${value === val ? styles.controlBtnActive : ''}`}
              onClick={() => setValue(val)}
            >
              {label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          {ctrlBtns.map(([label, fn]) => (
            <button key={label} className={styles.controlBtn} onClick={fn}>
              {label === '归零' ? (
                <>
                  <RotateCcw size={12} /> 归零
                </>
              ) : (
                label
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
