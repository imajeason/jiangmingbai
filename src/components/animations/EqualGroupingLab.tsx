'use client';

import React, { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface GroupProblem {
  total: number;
  perGroup: number;
  item: string;
  unit: string;
  shortName: string;
  groupsPerRow: number;
}

const PROBLEMS: GroupProblem[] = [
  { total: 12, perGroup: 3, item: '🍪', unit: '块饼干', shortName: '块', groupsPerRow: 2 },
  { total: 15, perGroup: 5, item: '🍬', unit: '颗糖', shortName: '颗', groupsPerRow: 3 },
  { total: 18, perGroup: 6, item: '🍊', unit: '个橘子', shortName: '个', groupsPerRow: 3 },
  { total: 10, perGroup: 2, item: '🍎', unit: '个苹果', shortName: '个', groupsPerRow: 5 },
];

export default function EqualGroupingLab() {
  const [idx, setIdx] = useState(0);
  const [bags, setBags] = useState(1);
  const p = PROBLEMS[idx];
  const maxBags = Math.floor(p.total / p.perGroup);
  const rem = p.total - bags * p.perGroup;
  const done = rem === 0;

  const switchTo = (i: number) => {
    setIdx(i);
    setBags(0);
  };
  const addBag = () => {
    if (bags < maxBags) setBags((b) => b + 1);
  };
  const fillAll = () => setBags(maxBags);
  const reset = () => setBags(0);

  const gRows = Math.ceil(maxBags / p.groupsPerRow);
  const itemStep = p.perGroup >= 6 ? 26 : p.perGroup >= 5 ? 30 : 36;
  const groupW = p.perGroup * itemStep + 18;
  const groupGapX = 24;
  const groupH = 54;
  const groupGapY = 26;

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#16a34a" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#166534' }}>平均分（包含）：每几个一份圈一圈</span>
        <button className={styles.controlBtn} onClick={reset}>
          <RotateCcw size={14} /> 拆开重圈
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#f8fafc', borderRadius: 12, display: 'block' }}>
          {/* Title bar */}
          <rect x={24} y={14} width={672} height={36} rx={10} fill="#f0fdf4" stroke="#86efac" strokeWidth={1.4} />
          <text x={360} y={37} textAnchor="middle" fontSize={15.5} fontWeight={800} fill="#166534">
            {`${p.total}${p.unit}，每 ${p.perGroup} ${p.shortName}装 1 袋，可以装几袋？（求 ${p.total} 里面有几个 ${p.perGroup}）`}
          </text>

          {/* Groups arranged cleanly so no bag ever splits across rows */}
          {Array.from({ length: maxBags }, (_, gIdx) => {
            const r = Math.floor(gIdx / p.groupsPerRow);
            const c = gIdx % p.groupsPerRow;
            const colsInRow = Math.min(p.groupsPerRow, maxBags - r * p.groupsPerRow);
            const rowW = colsInRow * groupW + (colsInRow - 1) * groupGapX;
            const startX = (720 - rowW) / 2;
            const gx = startX + c * (groupW + groupGapX);
            const totalGridH = gRows * groupH + (gRows - 1) * groupGapY;
            const gridTop = 64 + (162 - totalGridH) / 2;
            const gy = gridTop + r * (groupH + groupGapY);
            const isCircled = gIdx < bags;

            return (
              <g key={`grp-${gIdx}`}>
                {isCircled && (
                  <>
                    <rect
                      x={gx}
                      y={gy}
                      width={groupW}
                      height={groupH}
                      rx={12}
                      fill="#dbeafe"
                      fillOpacity={0.55}
                      stroke="#2563eb"
                      strokeWidth={2.2}
                      strokeDasharray="6 3"
                    />
                    <rect x={gx + groupW / 2 - 26} y={gy - 12} width={52} height={18} rx={9} fill="#2563eb" />
                    <text
                      x={gx + groupW / 2}
                      y={gy - 2}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={10.5}
                      fontWeight={800}
                      fill="#ffffff"
                    >
                      {`第 ${gIdx + 1} 袋`}
                    </text>
                  </>
                )}
                {Array.from({ length: p.perGroup }, (_, j) => {
                  const ix = gx + 9 + itemStep / 2 + j * itemStep;
                  const iy = gy + groupH / 2 + 2;
                  return (
                    <text
                      key={`it-${gIdx}-${j}`}
                      x={ix}
                      y={iy}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={p.perGroup >= 6 ? 21 : 25}
                      opacity={isCircled ? 1 : 0.78}
                    >
                      {p.item}
                    </text>
                  );
                })}
              </g>
            );
          })}

          {/* Bottom info / formula card */}
          <rect
            x={36}
            y={254}
            width={648}
            height={146}
            rx={14}
            fill={done ? '#ecfdf5' : '#ffffff'}
            stroke={done ? '#22c55e' : '#cbd5e1'}
            strokeWidth={2}
          />
          <text x={360} y={286} textAnchor="middle" fontSize={16} fontWeight={800} fill="#1e293b">
            {`已圈出 ${bags} 袋（每袋 ${p.perGroup} ${p.shortName}），还剩 ${rem} ${p.shortName}未圈`}
          </text>

          {done ? (
            <g>
              <text x={360} y={316} textAnchor="middle" fontSize={15} fontWeight={700} fill="#15803d">
                {`✅ 全部圈完！${p.total} 里面正好包含 ${maxBags} 个 ${p.perGroup}！`}
              </text>
              <rect x={120} y={332} width={480} height={52} rx={12} fill="#dcfce7" stroke="#22c55e" strokeWidth={1.8} />
              <text x={360} y={364} textAnchor="middle" fontSize={21} fontWeight={900} fill="#047857">
                {`${p.total} ÷ ${p.perGroup} = ${maxBags}（袋） · 总数 ÷ 每份数 = 份数`}
              </text>
            </g>
          ) : (
            <g>
              <rect x={110} y={306} width={500} height={42} rx={10} fill="#eff6ff" stroke="#bfdbfe" strokeWidth={1.4} />
              <text x={360} y={332} textAnchor="middle" fontSize={14} fontWeight={700} fill="#1d4ed8">
                {`👉 点击下方「再圈 1 袋」，每次数出 ${p.perGroup} ${p.shortName}圈在一起！`}
              </text>
              <text x={360} y={376} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="#64748b">
                包含除秘诀：已知总数和“每几个一份”，圈一圈数出有几袋，就是用除法算份数！
              </text>
            </g>
          )}
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {PROBLEMS.map((prob, i) => (
            <button
              key={prob.unit}
              onClick={() => switchTo(i)}
              className={`${styles.controlBtn} ${i === idx ? styles.controlBtnActive : ''}`}
            >
              {`${prob.total}${prob.unit}，每${prob.perGroup}${prob.shortName}装1袋`}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          <button
            onClick={addBag}
            disabled={done}
            className={`${styles.controlBtn} ${!done ? styles.controlBtnActive : ''}`}
          >
            {`再圈 1 袋（每袋${p.perGroup}${p.shortName}）`}
          </button>
          <button onClick={fillAll} disabled={done} className={styles.controlBtn}>
            一键全部圈完
          </button>
          <button onClick={reset} className={styles.controlBtn}>
            <RotateCcw size={13} /> 拆开重圈
          </button>
        </div>
      </div>
    </div>
  );
}
