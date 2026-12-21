'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface YearDef {
  y: number;
  leap: boolean;
  label: string;
  formula: string;
}

const YEARS: YearDef[] = [
  { y: 2024, leap: true, label: '2024年(闰年)', formula: '2024 ÷ 4 = 506 ✓ → 闰年' },
  { y: 2025, leap: false, label: '2025年(平年)', formula: '2025 ÷ 4 = 506……1 ✗ → 平年' },
  { y: 2028, leap: true, label: '2028年(闰年)', formula: '2028 ÷ 4 = 507 ✓ → 闰年' },
  { y: 2000, leap: true, label: '2000年(400倍数闰年)', formula: '2000 ÷ 400 = 5 ✓ → 闰年' },
  { y: 1900, leap: false, label: '1900年(百年不闰!)', formula: '1900 ÷ 400 = 4……300 ✗ → 平年' },
];

const MD = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const BIG = [1, 3, 5, 7, 8, 10, 12];
const SMALL = [4, 6, 9, 11];

const INFO: Record<number, string> = {
  1: '1月：大月 31 天（元旦新年）',
  2: '2月最特殊！平年 28 天，闰年 29 天——2月29日每 4 年才过一次生日哦！',
  3: '3月：大月 31 天（植树节）',
  4: '4月：小月 30 天（清明节）',
  5: '5月：大月 31 天（劳动节）',
  6: '6月：小月 30 天（儿童节）',
  7: '7月：大月 31 天！注意：7月和 8月是连续两个大月！',
  8: '8月：大月 31 天！拳头数到 7 月再回起点，所以 7、8 月连大！',
  9: '9月：小月 30 天（教师节）',
  10: '10月：大月 31 天（国庆节）',
  11: '11月：小月 30 天（“冬”月）',
  12: '12月：大月 31 天（“腊”月，一年最后一个月）',
};

export default function CalendarSecretsLab() {
  const [yr, setYr] = useState<YearDef>(YEARS[0]);
  const [sel, setSel] = useState(2);
  const [filter, setFilter] = useState<'all' | 'big' | 'small' | 'feb'>('all');

  const febDays = yr.leap ? 29 : 28;
  const totalDays = yr.leap ? 366 : 365;

  const getOpacity = (m: number) => {
    if (filter === 'big' && !BIG.includes(m)) return 0.28;
    if (filter === 'small' && !SMALL.includes(m)) return 0.28;
    if (filter === 'feb' && m !== 2) return 0.28;
    return 1;
  };

  const getCardColor = (m: number) => {
    if (m === 2) return yr.leap ? '#f97316' : '#ef4444';
    if (BIG.includes(m)) return '#2563eb';
    return '#16a34a';
  };

  const getCardLabel = (m: number) => {
    if (m === 2) return yr.leap ? '29天·闰年' : '28天·平年';
    if (BIG.includes(m)) return '31天·大月';
    return '30天·小月';
  };

  const filterBtns: { key: 'all' | 'big' | 'small' | 'feb'; label: string }[] = [
    { key: 'all', label: '全部显示' },
    { key: 'big', label: '高亮 7 个大月' },
    { key: 'small', label: '高亮 4 个小月' },
    { key: 'feb', label: '高亮特殊 2 月' },
  ];

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={18} color="#db2777" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#9d174d' }}>年历中的秘密 · 大月小月与平年闰年</span>
        <span
          style={{
            background: yr.leap ? '#dcfce7' : '#fef3c7',
            color: yr.leap ? '#166534' : '#92400e',
            padding: '2px 10px',
            borderRadius: 8,
            fontSize: 12.5,
            fontWeight: 700,
            marginLeft: 'auto',
          }}
        >
          {`${yr.y}年 = ${yr.leap ? '闰年' : '平年'}（${totalDays}天）`}
        </span>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#f8fafc', borderRadius: 12, display: 'block' }}>
          {/* Top title & leap-year check formula */}
          <text x={360} y={28} textAnchor="middle" fontSize={15.5} fontWeight={800} fill="#1e293b">
            {`${yr.y}年 全年 12 个月（共 ${totalDays} 天）｜ 判定：${yr.formula}`}
          </text>

          {/* 12 month cards: 2 rows × 6 cols */}
          {Array.from({ length: 12 }, (_, i) => {
            const m = i + 1;
            const col = i % 6;
            const row = Math.floor(i / 6);
            const cx = 22 + col * 114;
            const cy = 46 + row * 128;
            const cw = 104;
            const ch = 114;
            const color = getCardColor(m);
            const days = m === 2 ? febDays : MD[m - 1];
            const selected = sel === m;

            return (
              <g key={m} style={{ cursor: 'pointer' }} onClick={() => setSel(m)} opacity={getOpacity(m)}>
                <rect
                  x={cx}
                  y={cy}
                  width={cw}
                  height={ch}
                  rx={10}
                  fill={selected ? color : '#ffffff'}
                  stroke={color}
                  strokeWidth={selected ? 3 : 1.8}
                />
                <circle cx={cx + cw / 2} cy={cy + 30} r={19} fill={selected ? 'rgba(255,255,255,0.92)' : color} />
                <text
                  x={cx + cw / 2}
                  y={cy + 36}
                  textAnchor="middle"
                  fontSize={17}
                  fontWeight={900}
                  fill={selected ? color : '#ffffff'}
                >
                  {`${m}月`}
                </text>
                <text
                  x={cx + cw / 2}
                  y={cy + 72}
                  textAnchor="middle"
                  fontSize={15}
                  fontWeight={800}
                  fill={selected ? '#ffffff' : color}
                >
                  {`${days} 天`}
                </text>
                <text
                  x={cx + cw / 2}
                  y={cy + 96}
                  textAnchor="middle"
                  fontSize={11.5}
                  fontWeight={700}
                  fill={selected ? 'rgba(255,255,255,0.92)' : '#64748b'}
                >
                  {getCardLabel(m)}
                </text>
              </g>
            );
          })}

          {/* Selected month info */}
          <rect x={22} y={308} width={676} height={42} rx={10} fill="#e0f2fe" stroke="#38bdf8" strokeWidth={1.5} />
          <text x={360} y={334} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#0c4a6e">
            {`📌 ${INFO[sel]}`}
          </text>

          {/* Mnemonic rhyme bar */}
          <rect x={22} y={362} width={676} height={46} rx={10} fill="#fefce8" stroke="#facc15" strokeWidth={1.5} />
          <text x={360} y={381} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#854d0e">
            🎵 记忆歌诀：一三五七八十腊，三十一天永不差；四六九冬三十整，
          </text>
          <text x={360} y={399} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#b45309">
            平年二月二十八，闰年二月二十九！（四年一闰，百年不闰，四百年又闰）
          </text>
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {YEARS.map((y) => (
            <button
              key={y.y}
              className={`${styles.controlBtn} ${yr.y === y.y ? styles.controlBtnActive : ''}`}
              onClick={() => {
                setYr(y);
                setSel(2);
              }}
            >
              {y.label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          {filterBtns.map((fb) => (
            <button
              key={fb.key}
              className={`${styles.controlBtn} ${filter === fb.key ? styles.controlBtnActive : ''}`}
              onClick={() => setFilter(fb.key)}
            >
              {fb.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
