'use client';

import React, { useState } from 'react';
import { Sparkles, Eye, EyeOff, RotateCcw, Lightbulb } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type TableView = 'stairs' | 'full';
type TrickMode = 'none' | 'square' | 'mirror' | 'five' | 'nine' | 'hard6';

const CN_DIGIT = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];

function formatKoujue(a: number, b: number): string {
  const sm = Math.min(a, b);
  const lg = Math.max(a, b);
  const p = sm * lg;
  const prefix = `${CN_DIGIT[sm]}${CN_DIGIT[lg]}`;
  if (p < 10) return `${prefix}得${CN_DIGIT[p]}`;
  const tens = Math.floor(p / 10);
  const ones = p % 10;
  if (tens === 1) return `${prefix}十${ones > 0 ? CN_DIGIT[ones] : ''}`;
  return `${prefix}${CN_DIGIT[tens]}十${ones > 0 ? CN_DIGIT[ones] : ''}`;
}

const HARD_SIX = new Set(['3-7', '4-7', '6-7', '6-8', '7-8', '3-8']);

function isHardSix(r: number, c: number): boolean {
  const sm = Math.min(r, c);
  const lg = Math.max(r, c);
  return HARD_SIX.has(`${sm}-${lg}`);
}

const TRICK_TIPS: Record<TrickMode, { title: string; desc: string; color: string }> = {
  none: {
    title: '点击任意口诀格探索规律',
    desc: '右侧同步画出点阵图、中文口诀以及“一句口诀写四道算式”（乘法+除法）！',
    color: '#2563eb',
  },
  square: {
    title: '黄金对角线（9 句平方数）',
    desc: '一一得一、二二得四……九九八十一，两个乘数相同，只能写 1 道乘法和 1 道除法，是整张表的对称轴！',
    color: '#d97706',
  },
  mirror: {
    title: '对称镜像省一半（81 句变 45 句）',
    desc: '因为乘法交换律 a × b = b × a，沿黄金对角线对折完全重合！选中任意格都会自动点亮它的镜像伙伴。',
    color: '#7c3aed',
  },
  five: {
    title: '5 的口诀超好背（尾数非 0 即 5）',
    desc: '5 乘双数末尾一定是 0（如四五二十），5 乘单数末尾一定是 5（如七五三十五），5 个 5 个跳着数！',
    color: '#059669',
  },
  nine: {
    title: '9 的魔法（几十减几 & 各位和 = 9）',
    desc: 'n × 9 = n × 10 − n（如 7×9 = 70−7 = 63），而且积的十位 + 个位永远等于 9（6+3=9）！',
    color: '#e11d48',
  },
  hard6: {
    title: '最后攻克 6 个“硬骨头”',
    desc: '去掉 1、2、5、9 和平方数，全表真正容易卡壳的只有这 6 句：三七21、四七28、三八24、六七42、六八48、七八56！',
    color: '#dc2626',
  },
};

export default function MultiplicationTable9x9Lab() {
  const [view, setView] = useState<TableView>('stairs');
  const [trick, setTrick] = useState<TrickMode>('none');
  const [quizMode, setQuizMode] = useState(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [selected, setSelected] = useState<{ r: number; c: number }>({ r: 7, c: 8 });

  const { r: selR, c: selC } = selected;
  const selProd = selR * selC;
  const selKoujue = formatKoujue(selR, selC);

  const handleCellClick = (r: number, c: number) => {
    setSelected({ r, c });
    if (quizMode) {
      const key = `${r}-${c}`;
      setRevealed((prev) => ({ ...prev, [key]: !prev[key] }));
    }
  };

  const toggleQuiz = () => {
    setQuizMode((q) => !q);
    setRevealed({});
  };

  const resetAll = () => {
    setView('stairs');
    setTrick('none');
    setQuizMode(false);
    setRevealed({});
    setSelected({ r: 7, c: 8 });
  };

  const revealedCount = Object.values(revealed).filter(Boolean).length;
  const totalCells = view === 'stairs' ? 45 : 81;

  const getCellStyle = (r: number, c: number): { bg: string; border: string; text: string } => {
    const isSel = r === selR && c === selC;
    const isMirrorPartner = trick === 'mirror' && r === selC && c === selR && r !== c;
    if (isSel) return { bg: '#2563eb', border: '#1d4ed8', text: '#ffffff' };
    if (isMirrorPartner) return { bg: '#8b5cf6', border: '#6d28d9', text: '#ffffff' };

    if (trick === 'square' && r === c) return { bg: '#fef3c7', border: '#f59e0b', text: '#b45309' };
    if (trick === 'five' && (r === 5 || c === 5)) return { bg: '#d1fae5', border: '#10b981', text: '#065f46' };
    if (trick === 'nine' && (r === 9 || c === 9)) return { bg: '#ffe4e6', border: '#f43f5e', text: '#9f1239' };
    if (trick === 'hard6' && isHardSix(r, c)) return { bg: '#fee2e2', border: '#ef4444', text: '#991b1b' };
    if (trick === 'mirror' && r < c) return { bg: '#f5f3ff', border: '#ddd6fe', text: '#7c3aed' };
    if (r === c) return { bg: '#fffbeb', border: '#fde68a', text: '#92400e' };
    return { bg: '#ffffff', border: '#e2e8f0', text: '#1e293b' };
  };

  // Dot matrix SVG for selected cell (selR rows x selC cols)
  const dotSvgW = 240;
  const dotSvgH = 190;
  const dotGap = Math.min(20, 165 / Math.max(selR, selC));
  const dotR = Math.max(4.5, dotGap * 0.34);
  const dotStartX = (dotSvgW - (selC - 1) * dotGap) / 2;
  const dotStartY = 26 + (154 - (selR - 1) * dotGap) / 2;

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>九九乘法表全景实验室（45 句核心口诀）</span>
          <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontWeight: 700 }}>
            二年级上册 · 表内乘法
          </span>
        </div>
        <div className={styles.labControls}>
          <button
            className={view === 'stairs' ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => { setView('stairs'); setRevealed({}); }}
            style={{ fontSize: '0.78rem' }}
          >
            阶梯小九九（45句）
          </button>
          <button
            className={view === 'full' ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => { setView('full'); setRevealed({}); }}
            style={{ fontSize: '0.78rem' }}
          >
            完整大九九（81格）
          </button>
        </div>
      </div>

      {/* 背诵诀窍高亮条 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '10px 14px', background: '#f8fafc', borderBottom: '1px solid #e2e8f0', alignItems: 'center' }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <Lightbulb size={15} color="#f59e0b" />
          背诵诀窍高亮：
        </span>
        {(
          [
            ['none', '默认'],
            ['square', '黄金平方数'],
            ['mirror', '对称省一半'],
            ['five', '5的0/5规律'],
            ['nine', '9的减法魔法'],
            ['hard6', '6个硬骨头'],
          ] as [TrickMode, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            className={trick === key ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => {
              setTrick(key);
              if (key === 'mirror') setView('full');
            }}
            style={{ fontSize: '0.76rem', padding: '4px 10px' }}
          >
            {label}
          </button>
        ))}
        <button
          className={quizMode ? styles.controlBtnActive : styles.controlBtn}
          onClick={toggleQuiz}
          style={{ fontSize: '0.76rem', padding: '4px 10px', marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 4 }}
        >
          {quizMode ? <Eye size={14} /> : <EyeOff size={14} />}
          {quizMode ? `自测中 (${revealedCount}/${totalCells})` : '遮挡得数自测'}
        </button>
        <button className={styles.controlBtn} onClick={resetAll} style={{ fontSize: '0.76rem', padding: '4px 10px', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <RotateCcw size={14} /> 重置
        </button>
      </div>

      {/* 主体：左侧 9×9 交互表 + 右侧点阵与口诀解析 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, padding: 14, alignItems: 'flex-start', justifyContent: 'center' }}>
        {/* 左侧表格 */}
        <div style={{ flex: '1 1 440px', maxWidth: 560, overflowX: 'auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(9, minmax(46px, 1fr))', gap: 4 }}>
            {Array.from({ length: 9 }, (_, ri) =>
              Array.from({ length: 9 }, (__, ci) => {
                const r = ri + 1;
                const c = ci + 1;
                if (view === 'stairs' && c > r) {
                  return <div key={`${r}-${c}`} style={{ minHeight: 42 }} />;
                }
                const st = getCellStyle(r, c);
                const key = `${r}-${c}`;
                const hideAns = quizMode && !revealed[key];
                const sm = view === 'stairs' ? c : r;
                const lg = view === 'stairs' ? r : c;
                return (
                  <button
                    key={key}
                    onClick={() => handleCellClick(r, c)}
                    style={{
                      minHeight: 42,
                      padding: '4px 2px',
                      borderRadius: 7,
                      border: `1.5px solid ${st.border}`,
                      background: st.bg,
                      color: st.text,
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      transition: 'transform 0.12s ease',
                    }}
                    title={formatKoujue(r, c)}
                  >
                    <span>{`${sm}×${lg}`}</span>
                    <span style={{ fontSize: '0.82rem', opacity: hideAns ? 0.85 : 1 }}>
                      {hideAns ? '?' : `=${r * c}`}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* 右侧：当前选中口诀拆解面板 */}
        <div style={{ flex: '1 1 240px', maxWidth: 280, background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: 12, padding: 12 }}>
          <div style={{ textAlign: 'center', marginBottom: 8 }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#1d4ed8', fontFamily: 'var(--font-mono)' }}>
              {`${selR} × ${selC} = ${selProd}`}
            </div>
            <div style={{ display: 'inline-block', marginTop: 4, padding: '3px 12px', borderRadius: 999, background: '#fef3c7', color: '#b45309', fontSize: '0.92rem', fontWeight: 800 }}>
              口诀：{selKoujue}
            </div>
          </div>

          {/* 点阵图 */}
          <svg viewBox={`0 0 ${dotSvgW} ${dotSvgH}`} width="100%" style={{ background: '#ffffff', borderRadius: 8, border: '1px solid #e2e8f0' }}>
            <text x={dotSvgW / 2} y={16} textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
              {`${selR} 行 × 每行 ${selC} 个 = ${selProd} 个`}
            </text>
            {Array.from({ length: selR }, (_, r) =>
              Array.from({ length: selC }, (__, c) => (
                <circle
                  key={`${r}-${c}`}
                  cx={dotStartX + c * dotGap}
                  cy={dotStartY + r * dotGap}
                  r={dotR}
                  fill={c < 5 ? '#3b82f6' : '#f97316'}
                  opacity={0.9}
                />
              ))
            )}
          </svg>

          {/* 一诀四式 */}
          <div style={{ marginTop: 10, padding: 8, background: '#eff6ff', borderRadius: 8, fontSize: '0.78rem', color: '#1e3a8a' }}>
            <div style={{ fontWeight: 800, marginBottom: 4 }}>
              {selR === selC ? '一句口诀写 2 道算式（平方数）：' : '一句口诀写 4 道算式：'}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
              <span>{`${selR} × ${selC} = ${selProd}`}</span>
              {selR !== selC && <span>{`${selC} × ${selR} = ${selProd}`}</span>}
              <span>{`${selProd} ÷ ${selR} = ${selC}`}</span>
              {selR !== selC && <span>{`${selProd} ÷ ${selC} = ${selR}`}</span>}
            </div>
          </div>
        </div>
      </div>

      {/* 底部背诵诀窍卡片 */}
      <div style={{ margin: '0 14px 14px', padding: '10px 14px', borderRadius: 10, background: '#fffbeb', border: `1.5px solid ${TRICK_TIPS[trick].color}` }}>
        <div style={{ fontSize: '0.88rem', fontWeight: 800, color: TRICK_TIPS[trick].color }}>
          💡 {TRICK_TIPS[trick].title}
        </div>
        <div style={{ fontSize: '0.8rem', color: '#334155', marginTop: 3, lineHeight: 1.55 }}>
          {TRICK_TIPS[trick].desc}
        </div>
      </div>
    </div>
  );
}
