'use client';

import React, { useState } from 'react';
import { Sparkles, Play, RotateCcw, ChevronRight } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface ComicPanel {
  title: string;
  line: string;
  icon: string;
  formula: string;
  color: string;
}

const COMICS: { name: string; emoji: string; panels: ComicPanel[] }[] = [
  {
    name: '小鸟飞来又飞走',
    emoji: '🐦',
    panels: [
      { title: '① 原来有 8 只鸟', line: '树枝上原本停着 8 只小鸟~', icon: '🌳', formula: '', color: '#16a34a' },
      { title: '② 飞来 5 只又飞走 4 只', line: '先飞来 5 只，又飞走了 4 只…', icon: '🐦', formula: '', color: '#2563eb' },
      { title: '③ 提出数学问题', line: '现在树上一共有几只小鸟？', icon: '🤔', formula: '?', color: '#d97706' },
      { title: '④ 列算式解答', line: '先加后减：8 + 5 − 4 = 9（只）', icon: '✅', formula: '8 + 5 − 4 = 9（只）', color: '#dc2626' },
    ],
  },
  {
    name: '果园摘苹果',
    emoji: '🍎',
    panels: [
      { title: '① 3 棵苹果树', line: '果园里整整齐齐有 3 棵果树~', icon: '🌲', formula: '', color: '#16a34a' },
      { title: '② 每棵摘 6 个', line: '每棵树上都摘了 6 个大苹果！', icon: '🍎', formula: '', color: '#dc2626' },
      { title: '③ 提出数学问题', line: '3 棵树一共摘了多少个苹果？', icon: '🤔', formula: '?', color: '#d97706' },
      { title: '④ 列算式解答', line: '求 3 个 6：3 × 6 = 18（个）', icon: '✅', formula: '3 × 6 = 18（个）', color: '#7c3aed' },
    ],
  },
  {
    name: '分享草莓蛋糕',
    emoji: '🍰',
    panels: [
      { title: '① 12 块小蛋糕', line: '妈妈烤了 12 块香甜草莓蛋糕~', icon: '🎂', formula: '', color: '#db2777' },
      { title: '② 4 只小熊平均分', line: '4 只小熊围坐在一起平均分！', icon: '🐻', formula: '', color: '#ea580c' },
      { title: '③ 提出数学问题', line: '每只小熊能分到几块蛋糕？', icon: '🤔', formula: '?', color: '#d97706' },
      { title: '④ 列算式解答', line: '平均分用除法：12 ÷ 4 = 3（块）', icon: '✅', formula: '12 ÷ 4 = 3（块）', color: '#059669' },
    ],
  },
];

const PANEL_POS = [
  { x: 14, y: 12, w: 338, h: 192 },
  { x: 368, y: 12, w: 338, h: 192 },
  { x: 14, y: 216, w: 338, h: 192 },
  { x: 368, y: 216, w: 338, h: 192 },
];

export default function MathComicStoryLab() {
  const [ci, setCi] = useState(0);
  const [step, setStep] = useState(5); // 1..4 逐格展示, 5 全部展开
  const comic = COMICS[ci];

  const switchTo = (i: number) => {
    setCi(i);
    setStep(5);
  };
  const nextPanel = () => setStep((s) => (s >= 4 ? 5 : s + 1));
  const showAll = () => setStep(5);
  const replay = () => setStep(1);

  const isVisible = (idx: number) => step === 5 || step > idx;
  const isCurrent = (idx: number) => step >= 1 && step <= 4 && step === idx + 1;

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#d97706" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#92400e' }}>
          {`连环画分享会 · ${comic.emoji} ${comic.name}`}
        </span>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ borderRadius: 12, background: '#fffbeb', display: 'block' }}>
          <rect x={2} y={2} width={716} height={416} rx={14} fill="none" stroke="#d97706" strokeWidth={2.5} />
          <line x1={360} y1={10} x2={360} y2={410} stroke="#fcd34d" strokeWidth={2} strokeDasharray="6 4" />
          <line x1={10} y1={210} x2={710} y2={210} stroke="#fcd34d" strokeWidth={2} strokeDasharray="6 4" />

          {PANEL_POS.map((pos, idx) => {
            const p = comic.panels[idx];
            const vis = isVisible(idx);
            const cur = isCurrent(idx);
            return (
              <g
                key={idx}
                opacity={vis ? 1 : 0.22}
                onClick={() => setStep(idx + 1)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={pos.x}
                  y={pos.y}
                  width={pos.w}
                  height={pos.h}
                  rx={12}
                  fill={cur ? '#fef3c7' : '#ffffff'}
                  stroke={cur ? '#d97706' : p.color}
                  strokeWidth={cur ? 3 : 1.8}
                />
                <circle cx={pos.x + 24} cy={pos.y + 24} r={13} fill={p.color} />
                <text x={pos.x + 24} y={pos.y + 29} textAnchor="middle" fontSize={13} fontWeight={800} fill="#ffffff">
                  {idx + 1}
                </text>
                <text x={pos.x + pos.w / 2 + 8} y={pos.y + 29} textAnchor="middle" fontSize={14.5} fontWeight={800} fill="#78350f">
                  {p.title}
                </text>

                <text x={pos.x + pos.w / 2} y={pos.y + 92} textAnchor="middle" fontSize={40}>
                  {vis ? p.icon : '❓'}
                </text>

                {vis && (
                  <>
                    <rect
                      x={pos.x + 22}
                      y={pos.y + 114}
                      width={pos.w - 44}
                      height={38}
                      rx={10}
                      fill="#fffbeb"
                      stroke={p.color}
                      strokeWidth={1.4}
                    />
                    <text x={pos.x + pos.w / 2} y={pos.y + 138} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#92400e">
                      {p.line}
                    </text>
                  </>
                )}

                {vis && p.formula && (
                  <text x={pos.x + pos.w / 2} y={pos.y + 178} textAnchor="middle" fontSize={15} fontWeight={900} fill="#dc2626">
                    {p.formula}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {/* Controls below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {COMICS.map((c, i) => (
            <button
              key={c.name}
              className={`${styles.controlBtn} ${i === ci ? styles.controlBtnActive : ''}`}
              onClick={() => switchTo(i)}
            >
              {`${c.emoji} ${c.name}`}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          <button className={styles.controlBtn} onClick={replay}>
            <RotateCcw size={13} /> 从第1格逐格播放
          </button>
          <button className={`${styles.controlBtn} ${step < 5 ? styles.controlBtnActive : ''}`} onClick={nextPanel} disabled={step >= 5}>
            <ChevronRight size={14} /> 下一格
          </button>
          <button className={`${styles.controlBtn} ${step === 5 ? styles.controlBtnActive : ''}`} onClick={showAll}>
            <Play size={13} /> 全部展开
          </button>
        </div>
      </div>
    </div>
  );
}
