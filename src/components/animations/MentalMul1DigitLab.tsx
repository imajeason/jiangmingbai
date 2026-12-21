'use client';
import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const PROBS = [
  { a: 20, b: 3, ans: 60, type: 'ten', tip: '口算策略：2个十 × 3 = 6个十，直接在末尾添1个0 → 60' },
  { a: 40, b: 5, ans: 200, type: 'ten', tip: '⚠️ 易错！先算 4×5=20（自带1个0），再加40原有的1个0 → 一共添2个0 = 200' },
  { a: 12, b: 3, ans: 36, type: 'split', tip: '拆分法：把12拆成10+2，先算 10×3=30、2×3=6，再 30+6=36' },
  { a: 23, b: 2, ans: 46, type: 'split', tip: '拆分法：把23拆成20+3，先算 20×2=40、3×2=6，再 40+6=46' },
];

export default function MentalMul1DigitLab() {
  const [idx, setIdx] = useState(2); // 默认 12×3 拆分法
  const [step, setStep] = useState(2);
  const [ok, setOk] = useState(false);
  const p = PROBS[idx];
  const go = (i: number) => { setIdx(i); setStep(0); setOk(false); };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <span style={{ fontWeight: 700, fontSize: 16 }}>🧮 口算乘法 · 三年级</span>
        {PROBS.map((pr, i) => (
          <button key={i} onClick={() => go(i)} className={i === idx ? styles.controlBtnActive : styles.controlBtn}>
            {pr.a}×{pr.b}
          </button>
        ))}
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" style={{ width: '100%', background: '#f8fafc', borderRadius: 12 }}>
          {/* 题目 */}
          <text x={360} y={38} textAnchor="middle" fontSize={28} fontWeight={700} fill="#1e293b">
            {p.a} × {p.b} = ?
          </text>

          {/* 整十捆束 */}
          {p.type === 'ten' && (
            <>
              <rect x={40} y={60} width={640} height={190} rx={12} fill="#e0f2fe" stroke="#7dd3fc" strokeWidth={2} />
              <text x={360} y={88} textAnchor="middle" fontSize={15} fontWeight={600} fill="#0369a1">
                {p.a / 10} 捆小棒，每捆 10 根 → 共 {p.a} 根
              </text>
              {Array.from({ length: p.a / 10 }).map((_, gi) => {
                const gx = 360 - (p.a / 10 * 55) / 2 + gi * 55;
                return (
                  <g key={gi}>
                    {Array.from({ length: 5 }).map((_, si) => (
                      <rect key={si} x={gx + si * 8} y={105} width={5} height={65} rx={2} fill="#f97316" />
                    ))}
                    <rect x={gx - 2} y={130} width={42} height={12} rx={4} fill="#ef4444" opacity={0.85} />
                  </g>
                );
              })}
              {step >= 1 && (
                <text x={360} y={208} textAnchor="middle" fontSize={16.5} fontWeight={700} fill="#0369a1">
                  {`先算 ${p.a / 10} × ${p.b} = ${(p.a / 10) * p.b}，再在末尾添 1 个 0 → `}
                  <tspan fontWeight={900} fill="#dc2626">{p.ans}</tspan>
                </text>
              )}
            </>
          )}

          {/* 拆分法 */}
          {p.type === 'split' && (() => {
            const tens = Math.floor(p.a / 10) * 10;
            const ones = p.a % 10;
            return (
              <>
                {/* 左蓝：整十部分 */}
                <rect x={40} y={60} width={300} height={195} rx={12} fill="#dbeafe" stroke="#60a5fa" strokeWidth={2} />
                <text x={190} y={86} textAnchor="middle" fontSize={15} fontWeight={700} fill="#1d4ed8">{tens} × {p.b}</text>
                {Array.from({ length: tens / 10 }).map((_, gi) => (
                  <g key={gi}>
                    {Array.from({ length: 5 }).map((_, si) => (
                      <rect key={si} x={120 + gi * 60 + si * 8} y={100} width={5} height={55} rx={2} fill="#3b82f6" />
                    ))}
                    <rect x={118 + gi * 60} y={120} width={42} height={10} rx={3} fill="#1e40af" opacity={0.7} />
                  </g>
                ))}
                {step >= 1 && (
                  <text x={190} y={185} textAnchor="middle" fontSize={20} fontWeight={700} fill="#1d4ed8">= {tens * p.b}</text>
                )}

                {/* 右橙：个位部分 */}
                <rect x={380} y={60} width={300} height={195} rx={12} fill="#ffedd5" stroke="#fb923c" strokeWidth={2} />
                <text x={530} y={86} textAnchor="middle" fontSize={15} fontWeight={700} fill="#c2410c">{ones} × {p.b}</text>
                {Array.from({ length: ones }).map((_, i) => (
                  <rect key={i} x={500 + i * 22} y={105} width={16} height={50} rx={4} fill="#f97316" />
                ))}
                {step >= 1 && (
                  <text x={530} y={185} textAnchor="middle" fontSize={20} fontWeight={700} fill="#c2410c">= {ones * p.b}</text>
                )}

                {/* 大括号汇总 */}
                {step >= 2 && (
                  <>
                    <path d={`M190,260 L190,275 Q190,285 200,285 L350,295 Q360,298 360,300 Q360,298 370,295 L520,285 Q530,285 530,275 L530,260`}
                      fill="none" stroke="#475569" strokeWidth={2.5} />
                    <text x={360} y={325} textAnchor="middle" fontSize={22} fontWeight={800} fill="#16a34a">
                      {tens * p.b} + {ones * p.b} = {p.ans} ✅
                    </text>
                  </>
                )}
              </>
            );
          })()}

          {/* 底部口诀条 */}
          <rect x={20} y={350} width={680} height={55} rx={10} fill="#fef9c3" stroke="#facc15" strokeWidth={2} />
          <text x={360} y={375} textAnchor="middle" fontSize={14} fontWeight={600} fill="#854d0e">
            {p.tip.length > 45 ? p.tip.slice(0, 45) : p.tip}
          </text>
          {p.tip.length > 45 && (
            <text x={360} y={395} textAnchor="middle" fontSize={14} fontWeight={600} fill="#854d0e">
              {p.tip.slice(45)}
            </text>
          )}

          {/* 答对提示 */}
          {ok && (
            <g>
              <circle cx={620} cy={38} r={18} fill="#dcfce7" stroke="#22c55e" strokeWidth={2} />
              <text x={620} y={44} textAnchor="middle" fontSize={20}>🎉</text>
            </g>
          )}
        </svg>

        {/* 控制栏 */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '10px 0', justifyContent: 'center' }}>
          {step < 2 && (
            <button className={styles.controlBtnActive} onClick={() => setStep(s => Math.min(s + 1, 2))}>
              下一步演示 →
            </button>
          )}
          {!ok ? (
            <button className={styles.controlBtn} onClick={() => { setStep(2); setOk(true); }}>
              揭晓答案 {p.ans}
            </button>
          ) : (
            <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#16a34a', fontWeight: 700, fontSize: 15 }}>
              <CheckCircle2 size={18} /> {p.a}×{p.b}={p.ans}
            </span>
          )}
          <button className={styles.controlBtn} onClick={() => go(idx)}>
            重做本题 ↺
          </button>
        </div>
      </div>
    </div>
  );
}