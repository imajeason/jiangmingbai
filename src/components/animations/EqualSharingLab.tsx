'use client';

import React, { useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const PROBS = [
  { total: 12, groups: 3, name: '橘子', color: '#f97316' },
  { total: 15, groups: 5, name: '草莓', color: '#ef4444' },
  { total: 18, groups: 6, name: '糖果', color: '#a855f7' },
  { total: 8, groups: 4, name: '苹果', color: '#22c55e' },
];

export default function EqualSharingLab() {
  const [pi, setPi] = useState(0);
  const [dist, setDist] = useState<number[]>(() => Array(PROBS[0].groups).fill(0));
  const prob = PROBS[pi];
  const per = prob.total / prob.groups;
  const rem = prob.total - dist.reduce((a, b) => a + b, 0);
  const done = rem === 0;
  const canGiveTwo = rem >= prob.groups * 2;

  const reset = () => setDist(Array(prob.groups).fill(0));
  const switchP = (i: number) => {
    setPi(i);
    setDist(Array(PROBS[i].groups).fill(0));
  };
  const give = (n: number) => {
    if (done) return;
    const perPlate = Math.min(n, Math.floor(rem / prob.groups));
    if (perPlate <= 0) return;
    setDist((prev) => prev.map((c) => c + perPlate));
  };
  const autoAll = () => setDist(Array(prob.groups).fill(per));

  const pW = 640 / prob.groups;
  const pR = Math.min(pW * 0.4, 42);
  const pY = 316;

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#ea580c" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#9a3412' }}>平均分（等分）：按指定份数轮流发</span>
        <button className={styles.controlBtn} onClick={reset}>
          <RotateCcw size={14} /> 重新放回篮子
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#f8fafc', borderRadius: 12, display: 'block' }}>
          {/* Basket */}
          <path d="M235,44 Q225,24 265,16 L455,16 Q495,24 485,44 Z" fill="#d97706" stroke="#92400e" strokeWidth={2} />
          <rect x={242} y={44} width={236} height={58} rx={14} fill="#fef3c7" stroke="#d97706" strokeWidth={2} />
          <text x={360} y={67} textAnchor="middle" fontSize={14} fontWeight={800} fill="#78350f">
            {`🧺 把 ${prob.total} 个${prob.name}平均分到 ${prob.groups} 个盘子里`}
          </text>
          <text x={360} y={91} textAnchor="middle" fontSize={17} fontWeight={900} fill={rem > 0 ? '#dc2626' : '#16a34a'}>
            {rem > 0 ? `篮子里还剩：${rem} 个${prob.name}` : '✅ 篮子已全部分完！'}
          </text>

          {/* Remaining items preview */}
          {rem > 0 && (
            <g>
              {Array.from({ length: rem }, (_, i) => {
                const spacing = Math.min(24, 520 / Math.max(rem, 1));
                const startX = 360 - ((rem - 1) * spacing) / 2;
                return (
                  <circle
                    key={`f${i}`}
                    cx={startX + i * spacing}
                    cy={132}
                    r={8.5}
                    fill={prob.color}
                    stroke="#ffffff"
                    strokeWidth={1.5}
                  />
                );
              })}
            </g>
          )}

          {/* Status or Victory banner */}
          {done ? (
            <g>
              <rect x={60} y={160} width={600} height={66} rx={14} fill="#dcfce7" stroke="#22c55e" strokeWidth={2.2} />
              <text x={360} y={185} textAnchor="middle" fontSize={15.5} fontWeight={800} fill="#166534">
                {`🎉 每盘都是 ${per} 个，同样多 = 平均分！`}
              </text>
              <text x={360} y={211} textAnchor="middle" fontSize={17} fontWeight={900} fill="#15803d">
                {`算式：${prob.total} ÷ ${prob.groups} = ${per}（总数 ÷ 份数 = 每份数）`}
              </text>
            </g>
          ) : (
            <g>
              <rect x={110} y={164} width={500} height={42} rx={10} fill="#eff6ff" stroke="#bfdbfe" strokeWidth={1.4} />
              <text x={360} y={190} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#1d4ed8">
                点击下方「1个1个发」或「2个2个发」，让每个盘子分得一样多！
              </text>
            </g>
          )}

          {/* Plates */}
          {dist.map((cnt, i) => {
            const cx = 40 + pW * i + pW / 2;
            const cols = Math.min(Math.max(cnt, 1), 3);
            const rows = Math.ceil(cnt / cols);
            return (
              <g key={`p${i}`}>
                <ellipse cx={cx} cy={pY + 14} rx={pR + 4} ry={9} fill="#cbd5e1" />
                <ellipse cx={cx} cy={pY} rx={pR} ry={13} fill="#ffffff" stroke={done ? '#22c55e' : '#94a3b8'} strokeWidth={2} />
                {Array.from({ length: cnt }, (_, j) => {
                  const col = j % cols;
                  const row = Math.floor(j / cols);
                  const ox = (col - (cols - 1) / 2) * 16;
                  const oy = (row - (rows - 1) / 2) * 16;
                  return (
                    <circle
                      key={`d${i}-${j}`}
                      cx={cx + ox}
                      cy={pY - 30 + oy}
                      r={7}
                      fill={prob.color}
                      stroke="#ffffff"
                      strokeWidth={1.3}
                    />
                  );
                })}
                <text x={cx} y={pY + 42} textAnchor="middle" fontSize={14} fontWeight={800} fill={done ? '#16a34a' : '#334155'}>
                  {`第${i + 1}盘：${cnt}个`}
                </text>
              </g>
            );
          })}

          {/* Bottom summary */}
          <rect x={40} y={380} width={640} height={28} rx={8} fill="#fefce8" stroke="#fde047" strokeWidth={1.2} />
          <text x={360} y={398} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#92400e">
            💡 无论 1 个 1 个分，还是 2 个 2 个分，只要最后每盘同样多，结果都是每盘 {per} 个！
          </text>
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {PROBS.map((p, i) => (
            <button
              key={p.name}
              className={`${styles.controlBtn} ${i === pi ? styles.controlBtnActive : ''}`}
              onClick={() => switchP(i)}
            >
              {`${p.total}个${p.name}平均分${p.groups}盘`}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          <button className={styles.controlBtn} onClick={() => give(1)} disabled={done}>
            1个1个发（每盘+1）
          </button>
          <button className={styles.controlBtn} onClick={() => give(2)} disabled={!canGiveTwo}>
            2个2个发（每盘+2）
          </button>
          <button className={`${styles.controlBtn} ${!done ? styles.controlBtnActive : ''}`} onClick={autoAll} disabled={done}>
            ✨ 一键平均分完
          </button>
          <button className={styles.controlBtn} onClick={reset}>
            <RotateCcw size={14} /> 重新放回篮子
          </button>
        </div>
      </div>
    </div>
  );
}
