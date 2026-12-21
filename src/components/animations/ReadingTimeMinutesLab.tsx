'use client';

import React, { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const pad = (n: number) => String(n).padStart(2, '0');

const FIVE_MNEMONICS: Record<number, string> = {
  1: '一五得五（5分）',
  2: '二五一十（10分）',
  3: '三五十五（15分）',
  4: '四五二十（20分）',
  5: '五五二十五（25分）',
  6: '五六三十（30分）',
  7: '五七三十五（35分）',
  8: '五八四十（40分）',
  9: '五九四十五（45分）',
  10: '10个5分 = 50分',
  11: '11个5分 = 55分',
};

function getFiveMnemonic(m: number): { line1: string; line2: string } {
  const f = Math.floor(m / 5);
  const r = m % 5;
  if (m === 0) {
    return { line1: '分针正指 12，走了 0 小格', line2: '整点时刻，分钟记作 00 分' };
  }
  if (f === 0) {
    return { line1: `分针刚过 12，数 ${r} 小格`, line2: `不足 10 分十位补 0 → 0${r} 分` };
  }
  const base = FIVE_MNEMONICS[f];
  if (r === 0) {
    return { line1: `分针正指 ${f}：${base}`, line2: `5 × ${f} = ${m} 分` };
  }
  return {
    line1: `分针刚过 ${f}：${base}`,
    line2: `再往后数 ${r} 小格 → ${f * 5} + ${r} = ${m} 分`,
  };
}

function getCN(h: number, m: number): string {
  const ms = pad(m);
  if (m === 0) return `${h}时（${h}时整）`;
  if (m === 30) return `${h}时30分（也叫${h}时半）`;
  return `${h}时${ms}分`;
}

export default function ReadingTimeMinutesLab() {
  const [hour, setHour] = useState(4);
  const [minute, setMinute] = useState(5);
  const [showLabels, setShowLabels] = useState(true);

  const cx = 200;
  const cy = 198;
  const R = 132;

  const mAng = minute * 6;
  const hAng = (hour % 12) * 30 + minute * 0.5;
  const mRad = ((mAng - 90) * Math.PI) / 180;
  const hRad = ((hAng - 90) * Math.PI) / 180;

  const mTip = { x: cx + 96 * Math.cos(mRad), y: cy + 96 * Math.sin(mRad) };
  const hTip = { x: cx + 66 * Math.cos(hRad), y: cy + 66 * Math.sin(hRad) };

  const presets: [number, number, string][] = [
    [4, 5, '4:05（补0）'],
    [7, 30, '7:30（半点）'],
    [9, 45, '9:45（痛点）'],
    [11, 55, '11:55（极易错！）'],
    [2, 18, '2:18（精确到1分）'],
  ];

  const adjH = (d: number) => setHour((h) => ((h - 1 + d + 12) % 12) + 1);
  const adjM = (d: number) => {
    const total = (hour % 12) * 60 + minute + d;
    const wrapped = ((total % 720) + 720) % 720;
    const nextHour = Math.floor(wrapped / 60);
    setHour(nextHour === 0 ? 12 : nextHour);
    setMinute(wrapped % 60);
  };

  const nextH = hour === 12 ? 1 : hour + 1;
  const showPain = minute >= 45;
  const mn = getFiveMnemonic(minute);

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#6366f1" />
        <span style={{ fontWeight: 700, fontSize: 17, color: '#4338ca' }}>认识时间：几时几分</span>
        <button
          className={styles.controlBtn}
          onClick={() => {
            setHour(4);
            setMinute(5);
            setShowLabels(true);
          }}
        >
          <RotateCcw size={14} /> 重置
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ display: 'block', borderRadius: 12 }}>
          <rect width="720" height="420" rx="12" fill="#f8fafc" />

          {/* Clock face */}
          <circle cx={cx} cy={cy} r={R + 6} fill="#e0e7ff" stroke="#a5b4fc" strokeWidth={3} />
          <circle cx={cx} cy={cy} r={R} fill="white" stroke="#818cf8" strokeWidth={2.5} />

          {/* Pain-point highlight sector */}
          {showPain && (() => {
            const sA = (((hour % 12) * 30 - 90) * Math.PI) / 180;
            const eA = (((hour % 12) * 30 + 30 - 90) * Math.PI) / 180;
            const iR2 = R - 46;
            const oR2 = R - 2;
            return (
              <path
                d={`M${cx + iR2 * Math.cos(sA)},${cy + iR2 * Math.sin(sA)} L${cx + oR2 * Math.cos(sA)},${cy + oR2 * Math.sin(sA)} A${oR2},${oR2} 0 0,1 ${cx + oR2 * Math.cos(eA)},${cy + oR2 * Math.sin(eA)} L${cx + iR2 * Math.cos(eA)},${cy + iR2 * Math.sin(eA)} A${iR2},${iR2} 0 0,0 ${cx + iR2 * Math.cos(sA)},${cy + iR2 * Math.sin(sA)} Z`}
                fill="rgba(251,191,36,0.35)"
              />
            );
          })()}

          {/* Tick marks */}
          {Array.from({ length: 60 }, (_, i) => {
            const a = ((i * 6 - 90) * Math.PI) / 180;
            const isH = i % 5 === 0;
            const oR = R - 2;
            const iR = isH ? R - 15 : R - 7;
            return (
              <line
                key={`t${i}`}
                x1={cx + oR * Math.cos(a)}
                y1={cy + oR * Math.sin(a)}
                x2={cx + iR * Math.cos(a)}
                y2={cy + iR * Math.sin(a)}
                stroke={isH ? '#374151' : '#9ca3af'}
                strokeWidth={isH ? 2.6 : 1}
              />
            );
          })}

          {/* Hour numbers */}
          {Array.from({ length: 12 }, (_, i) => {
            const n = i + 1;
            const a = ((n * 30 - 90) * Math.PI) / 180;
            const dR = R - 28;
            return (
              <text
                key={`h${n}`}
                x={cx + dR * Math.cos(a)}
                y={cy + dR * Math.sin(a)}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={18}
                fontWeight={700}
                fill="#1e293b"
              >
                {n}
              </text>
            );
          })}

          {/* Outer 5-min labels */}
          {showLabels &&
            Array.from({ length: 12 }, (_, i) => {
              const n = (i + 1) * 5;
              const a = ((n * 6 - 90) * Math.PI) / 180;
              const dR = R + 21;
              return (
                <g key={`l${i}`}>
                  <rect
                    x={cx + dR * Math.cos(a) - 14}
                    y={cy + dR * Math.sin(a) - 9}
                    width={28}
                    height={18}
                    rx={9}
                    fill="#dcfce7"
                    stroke="#86efac"
                    strokeWidth={1}
                  />
                  <text
                    x={cx + dR * Math.cos(a)}
                    y={cy + dR * Math.sin(a)}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={10}
                    fontWeight={700}
                    fill="#16a34a"
                  >
                    {pad(n)}
                  </text>
                </g>
              );
            })}

          {/* Hour hand */}
          <line
            x1={cx - 8 * Math.cos(hRad)}
            y1={cy - 8 * Math.sin(hRad)}
            x2={hTip.x}
            y2={hTip.y}
            stroke="#1e293b"
            strokeWidth={5.5}
            strokeLinecap="round"
          />

          {/* Minute hand */}
          <line
            x1={cx - 10 * Math.cos(mRad)}
            y1={cy - 10 * Math.sin(mRad)}
            x2={mTip.x}
            y2={mTip.y}
            stroke="#ef4444"
            strokeWidth={3}
            strokeLinecap="round"
          />

          {/* Center dot */}
          <circle cx={cx} cy={cy} r={7} fill="#6366f1" />
          <circle cx={cx} cy={cy} r={3} fill="white" />

          {/* Bottom left caption under clock (non-overlapping) */}
          <rect
            x={26}
            y={376}
            width={348}
            height={28}
            rx={8}
            fill={showPain ? '#fef3c7' : '#e0e7ff'}
            stroke={showPain ? '#f59e0b' : '#a5b4fc'}
            strokeWidth={1.2}
          />
          <text
            x={200}
            y={390}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={12}
            fontWeight={700}
            fill={showPain ? '#b45309' : '#4338ca'}
          >
            {showPain
              ? `时针刚过 ${hour}，还没到 ${nextH}，所以还是 ${hour} 时！`
              : `1 大格 = 5 分，1 圈 = 60 分 = 1 时`}
          </text>

          {/* Right panels */}
          <rect x={402} y={14} width={300} height={70} rx={12} fill="#eef2ff" stroke="#a5b4fc" strokeWidth={2} />
          <text x={552} y={32} textAnchor="middle" fontSize={12} fontWeight={600} fill="#6366f1">
            电子表计时法（不足10分十位补0）
          </text>
          <text
            x={552}
            y={67}
            textAnchor="middle"
            fontSize={34}
            fontWeight={800}
            fill="#3730a3"
            fontFamily="'Courier New', monospace"
          >
            {`${hour}:${pad(minute)}`}
          </text>

          <rect x={402} y={96} width={300} height={64} rx={12} fill="#f0fdf4" stroke="#86efac" strokeWidth={2} />
          <text x={552} y={115} textAnchor="middle" fontSize={12} fontWeight={600} fill="#16a34a">
            中文读法
          </text>
          <text x={552} y={144} textAnchor="middle" fontSize={20} fontWeight={700} fill="#15803d">
            {getCN(hour, minute)}
          </text>

          <rect x={402} y={172} width={300} height={86} rx={12} fill="#fefce8" stroke="#fde047" strokeWidth={2} />
          <text x={552} y={193} textAnchor="middle" fontSize={12} fontWeight={700} fill="#a16207">
            🔑 5分5分数 · 口诀巧读分针
          </text>
          <text x={552} y={220} textAnchor="middle" fontSize={14} fontWeight={700} fill="#92400e">
            {mn.line1}
          </text>
          <text x={552} y={243} textAnchor="middle" fontSize={13} fontWeight={600} fill="#b45309">
            {mn.line2}
          </text>

          {showPain ? (
            <g>
              <rect x={402} y={270} width={300} height={86} rx={12} fill="#fef2f2" stroke="#fca5a5" strokeWidth={2} />
              <text x={552} y={293} textAnchor="middle" fontSize={13} fontWeight={700} fill="#dc2626">
                ⚠️ 二年级头号易错提醒
              </text>
              <text x={552} y={317} textAnchor="middle" fontSize={14} fontWeight={700} fill="#b91c1c">
                {`时针快到 ${nextH} 了，但还没越过 ${nextH}！`}
              </text>
              <text x={552} y={341} textAnchor="middle" fontSize={14} fontWeight={700} fill="#b91c1c">
                {`正确读作 ${hour} 时 ${pad(minute)} 分，不是 ${nextH} 时！`}
              </text>
            </g>
          ) : (
            <g>
              <rect x={402} y={270} width={300} height={86} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
              <text x={552} y={295} textAnchor="middle" fontSize={13} fontWeight={700} fill="#334155">
                👀 读钟面两步走
              </text>
              <text x={552} y={319} textAnchor="middle" fontSize={13} fill="#475569">
                {`1. 短粗时针刚过 ${hour} → 定为 ${hour} 时`}
              </text>
              <text x={552} y={342} textAnchor="middle" fontSize={13} fill="#475569">
                {`2. 细长分针走 ${minute} 小格 → 定为 ${pad(minute)} 分`}
              </text>
            </g>
          )}

          <rect x={402} y={376} width={300} height={28} rx={8} fill="#e0e7ff" />
          <text
            x={552}
            y={390}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={12}
            fontWeight={700}
            fill="#4338ca"
          >
            口诀：时针过几是几时，没过线就不算到！
          </text>
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '10px 4px' }}>
          {presets.map(([h, m, label]) => (
            <button
              key={label}
              className={`${styles.controlBtn} ${hour === h && minute === m ? styles.controlBtnActive : ''}`}
              onClick={() => {
                setHour(h);
                setMinute(m);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '0 4px 10px' }}>
          <button className={styles.controlBtn} onClick={() => adjH(-1)}>
            −1时
          </button>
          <button className={styles.controlBtn} onClick={() => adjH(1)}>
            +1时
          </button>
          <button className={styles.controlBtn} onClick={() => adjM(-5)}>
            −5分
          </button>
          <button className={styles.controlBtn} onClick={() => adjM(5)}>
            +5分
          </button>
          <button className={styles.controlBtn} onClick={() => adjM(-1)}>
            −1分
          </button>
          <button className={styles.controlBtn} onClick={() => adjM(1)}>
            +1分
          </button>
          <button
            className={`${styles.controlBtn} ${showLabels ? styles.controlBtnActive : ''}`}
            onClick={() => setShowLabels((v) => !v)}
          >
            {showLabels ? '隐藏' : '显示'}外圈5分刻度
          </button>
        </div>
      </div>
    </div>
  );
}
