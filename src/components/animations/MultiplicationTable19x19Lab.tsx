'use client';

import React, { useState } from 'react';
import { Sparkles, Eye, EyeOff, RotateCcw, Lightbulb } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type Trick19Mode = 'none' | 'square' | 'eleven' | 'sameHeadTen' | 'diffTwo';

const TRICK19_TIPS: Record<Trick19Mode, { title: string; desc: string; color: string }> = {
  none: {
    title: '印度乘法万能三步法：一数加另一尾，末尾添 0，再加尾乘尾！',
    desc: '点击左侧任意 11~19 乘法格，右侧立即展示“三步心算”与“四块面积拆解原理”，根本不用死记硬背！',
    color: '#2563eb',
  },
  square: {
    title: '黄金平方数（11² ~ 19² 高频必背）',
    desc: '11²=121, 12²=144, 13²=169, 14²=196, 15²=225, 16²=256, 17²=289, 18²=324, 19²=361。小升初圆面积与勾股定理天天用！',
    color: '#d97706',
  },
  eleven: {
    title: '11 乘十几：两边一拉，中间相加！',
    desc: '如 11 × 14：把 1 和 4 拉开，中间填 1+4=5 → 154；满十进一（如 11×19：1+9=10 进位 → 209）！',
    color: '#059669',
  },
  sameHeadTen: {
    title: '头同尾合十（如 13×17、14×16、15×15）',
    desc: '十位都是 1、个位相加等于 10：百位直接写 1×(1+1)=2，后两位直接写个位相乘（如 14×16 → 2 和 24 → 224）！',
    color: '#7c3aed',
  },
  diffTwo: {
    title: '相差 2 的数相乘：中间数平方减 1！',
    desc: '如 13×15 = 14² − 1 = 195；15×17 = 16² − 1 = 255；17×19 = 18² − 1 = 323（平方差神技）！',
    color: '#e11d48',
  },
};

export default function MultiplicationTable19x19Lab() {
  const [trick, setTrick] = useState<Trick19Mode>('none');
  const [quizMode, setQuizMode] = useState(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [selected, setSelected] = useState<{ r: number; c: number }>({ r: 14, c: 17 });

  const { r: a, c: b } = selected;
  const prod = a * b;
  const tailA = a - 10;
  const tailB = b - 10;
  const step1Sum = a + tailB; // 10 + tailA + tailB
  const step2Base = step1Sum * 10;
  const step3TailProd = tailA * tailB;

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
    setTrick('none');
    setQuizMode(false);
    setRevealed({});
    setSelected({ r: 14, c: 17 });
  };

  const revealedCount = Object.values(revealed).filter(Boolean).length;

  const getCellStyle = (r: number, c: number): { bg: string; border: string; text: string } => {
    if (r === a && c === b) return { bg: '#2563eb', border: '#1d4ed8', text: '#ffffff' };
    if (trick === 'square' && r === c) return { bg: '#fef3c7', border: '#f59e0b', text: '#b45309' };
    if (trick === 'eleven' && (r === 11 || c === 11)) return { bg: '#d1fae5', border: '#10b981', text: '#065f46' };
    if (trick === 'sameHeadTen' && (r - 10) + (c - 10) === 10) return { bg: '#ede9fe', border: '#8b5cf6', text: '#5b21b6' };
    if (trick === 'diffTwo' && Math.abs(r - c) === 2) return { bg: '#ffe4e6', border: '#f43f5e', text: '#9f1239' };
    if (r === c) return { bg: '#fffbeb', border: '#fde68a', text: '#92400e' };
    return { bg: '#ffffff', border: '#e2e8f0', text: '#1e293b' };
  };

  // Area model SVG dimensions (proportional to 10 + tailA and 10 + tailB)
  const scale = 9.2;
  const w10 = 10 * scale;
  const wB = tailB * scale;
  const h10 = 10 * scale;
  const hA = tailA * scale;
  const ox = 42;
  const oy = 30;

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#7c3aed" />
          <span>十九以内乘法表（11×11 ~ 19×19 印度速算实验室）</span>
          <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: '9999px', background: '#ede9fe', color: '#6d28d9', fontWeight: 700 }}>
            二年级进阶 · 心算神技
          </span>
        </div>
        <div className={styles.labControls}>
          <button
            className={quizMode ? styles.controlBtnActive : styles.controlBtn}
            onClick={toggleQuiz}
            style={{ fontSize: '0.76rem', padding: '4px 10px', display: 'inline-flex', alignItems: 'center', gap: 4 }}
          >
            {quizMode ? <Eye size={14} /> : <EyeOff size={14} />}
            {quizMode ? `自测中 (${revealedCount}/81)` : '遮挡得数自测'}
          </button>
          <button className={styles.controlBtn} onClick={resetAll} style={{ fontSize: '0.76rem', padding: '4px 10px', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <RotateCcw size={14} /> 重置
          </button>
        </div>
      </div>

      {/* 四大速算诀窍高亮条 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '10px 14px', background: '#f8fafc', borderBottom: '1px solid #e2e8f0', alignItems: 'center' }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <Lightbulb size={15} color="#f59e0b" />
          速算诀窍高亮：
        </span>
        {(
          [
            ['none', '印度三步法'],
            ['square', '11²~19² 平方数'],
            ['eleven', '11 乘十几'],
            ['sameHeadTen', '头同尾合十'],
            ['diffTwo', '差 2 平方差'],
          ] as [Trick19Mode, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            className={trick === key ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => setTrick(key)}
            style={{ fontSize: '0.76rem', padding: '4px 10px' }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* 主体：左侧 11~19 矩阵 + 右侧三步心算 & 面积原理 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, padding: 14, alignItems: 'flex-start', justifyContent: 'center' }}>
        {/* 左侧 11~19 乘法矩阵 */}
        <div style={{ flex: '1 1 420px', maxWidth: 500, overflowX: 'auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '34px repeat(9, minmax(40px, 1fr))', gap: 3, alignItems: 'center' }}>
            {/* Top-left header */}
            <div style={{ textAlign: 'center', fontSize: '0.75rem', fontWeight: 900, color: '#7c3aed' }}>×</div>
            {Array.from({ length: 9 }, (_, ci) => (
              <div key={`hc-${ci}`} style={{ textAlign: 'center', fontSize: '0.76rem', fontWeight: 800, color: '#475569', padding: '4px 0', background: '#f1f5f9', borderRadius: 5 }}>
                {11 + ci}
              </div>
            ))}

            {Array.from({ length: 9 }, (_, ri) => {
              const r = 11 + ri;
              return (
                <React.Fragment key={`row-${r}`}>
                  <div style={{ textAlign: 'center', fontSize: '0.76rem', fontWeight: 800, color: '#475569', padding: '8px 0', background: '#f1f5f9', borderRadius: 5 }}>
                    {r}
                  </div>
                  {Array.from({ length: 9 }, (__, ci) => {
                    const c = 11 + ci;
                    const key = `${r}-${c}`;
                    const st = getCellStyle(r, c);
                    const hideAns = quizMode && !revealed[key];
                    return (
                      <button
                        key={key}
                        onClick={() => handleCellClick(r, c)}
                        style={{
                          minHeight: 36,
                          padding: '2px',
                          borderRadius: 6,
                          border: `1.5px solid ${st.border}`,
                          background: st.bg,
                          color: st.text,
                          cursor: 'pointer',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.8rem',
                          fontWeight: 800,
                        }}
                        title={`${r} × ${c} = ${r * c}`}
                      >
                        {hideAns ? '?' : r * c}
                      </button>
                    );
                  })}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* 右侧：印度乘法三步拆解 + 面积分配律原理 */}
        <div style={{ flex: '1 1 250px', maxWidth: 295, background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: 12, padding: 12 }}>
          <div style={{ textAlign: 'center', marginBottom: 8 }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#6d28d9', fontFamily: 'var(--font-mono)' }}>
              {`${a} × ${b} = ${prod}`}
            </div>
            <div style={{ fontSize: '0.76rem', color: '#64748b', marginTop: 2 }}>
              印度乘法三步秒算：
            </div>
          </div>

          {/* 三步拆解卡 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}>
            <div style={{ padding: '6px 10px', borderRadius: 8, background: '#dbeafe', color: '#1e40af', fontWeight: 800 }}>
              ① 一数加另一尾：{a} + {tailB} = {step1Sum}
            </div>
            <div style={{ padding: '6px 10px', borderRadius: 8, background: '#dcfce7', color: '#166534', fontWeight: 800 }}>
              ② 末尾添 0（×10）：{step1Sum} × 10 = {step2Base}
            </div>
            <div style={{ padding: '6px 10px', borderRadius: 8, background: '#ffedd5', color: '#9a3412', fontWeight: 800 }}>
              ③ 加上尾乘尾：{step2Base} + {tailA}×{tailB}({step3TailProd}) = {prod}
            </div>
          </div>

          {/* 4块面积拆解原理 SVG */}
          <div style={{ marginTop: 10 }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', textAlign: 'center', marginBottom: 4 }}>
              为什么成立？看面积四分块（分配律）
            </div>
            <svg viewBox="0 0 250 225" width="100%" style={{ background: '#ffffff', borderRadius: 8, border: '1px solid #e2e8f0' }}>
              {/* Top labels */}
              <text x={ox + w10 / 2} y={oy - 8} textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">10</text>
              <text x={ox + w10 + wB / 2} y={oy - 8} textAnchor="middle" fontSize="11" fontWeight="800" fill="#059669">{tailB}</text>
              {/* Left labels */}
              <text x={ox - 10} y={oy + h10 / 2 + 4} textAnchor="end" fontSize="11" fontWeight="800" fill="#1d4ed8">10</text>
              <text x={ox - 10} y={oy + h10 + hA / 2 + 4} textAnchor="end" fontSize="11" fontWeight="800" fill="#ea580c">{tailA}</text>

              {/* 10 x 10 = 100 */}
              <rect x={ox} y={oy} width={w10} height={h10} fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
              <text x={ox + w10 / 2} y={oy + h10 / 2 + 4} textAnchor="middle" fontSize="13" fontWeight="900" fill="#1e40af">100</text>

              {/* 10 x tailB */}
              <rect x={ox + w10} y={oy} width={wB} height={h10} fill="#d1fae5" stroke="#059669" strokeWidth="1.5" />
              <text x={ox + w10 + wB / 2} y={oy + h10 / 2 + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46">
                {10 * tailB}
              </text>

              {/* tailA x 10 */}
              <rect x={ox} y={oy + h10} width={w10} height={hA} fill="#d1fae5" stroke="#059669" strokeWidth="1.5" />
              <text x={ox + w10 / 2} y={oy + h10 + hA / 2 + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46">
                {tailA * 10}
              </text>

              {/* tailA x tailB */}
              <rect x={ox + w10} y={oy + h10} width={wB} height={hA} fill="#ffedd5" stroke="#ea580c" strokeWidth="1.5" />
              <text x={ox + w10 + wB / 2} y={oy + h10 + hA / 2 + 4} textAnchor="middle" fontSize="10" fontWeight="900" fill="#9a3412">
                {step3TailProd}
              </text>

              {/* Footer note */}
              <text x={125} y={216} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#334155">
                {`100 + ${10 * tailB} + ${tailA * 10} + ${step3TailProd} = ${prod}`}
              </text>
            </svg>
          </div>
        </div>
      </div>

      {/* 底部速算诀窍提示卡 */}
      <div style={{ margin: '0 14px 14px', padding: '10px 14px', borderRadius: 10, background: '#faf5ff', border: `1.5px solid ${TRICK19_TIPS[trick].color}` }}>
        <div style={{ fontSize: '0.88rem', fontWeight: 800, color: TRICK19_TIPS[trick].color }}>
          💡 {TRICK19_TIPS[trick].title}
        </div>
        <div style={{ fontSize: '0.8rem', color: '#334155', marginTop: 3, lineHeight: 1.55 }}>
          {TRICK19_TIPS[trick].desc}
        </div>
      </div>
    </div>
  );
}
