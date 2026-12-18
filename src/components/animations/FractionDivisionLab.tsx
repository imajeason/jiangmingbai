'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight } from 'lucide-react';
import styles from '@/styles/animations.module.css';

/* ──────────── 类型与预设 ──────────── */

interface ContainPreset {
  a: number; b: number; c: number; d: number;
  result: number; label: string;
}
interface EqualPreset {
  a: number; b: number; divisor: number;
  resA: number; resB: number; label: string;
}

const CONTAIN_PRESETS: ContainPreset[] = [
  { a:2,b:3,c:1,d:6, result:4, label:'2/3 ÷ 1/6 = 4' },
  { a:3,b:4,c:1,d:8, result:6, label:'3/4 ÷ 1/8 = 6' },
  { a:1,b:2,c:1,d:6, result:3, label:'1/2 ÷ 1/6 = 3' },
];

const EQUAL_PRESETS: EqualPreset[] = [
  { a:4,b:5,divisor:2, resA:2,resB:5, label:'4/5 ÷ 2 = 2/5' },
  { a:3,b:4,divisor:3, resA:1,resB:4, label:'3/4 ÷ 3 = 1/4' },
];

const CONTAIN_STEPS = ['涂出被除数','切成等份','逐块计数','乘倒数求解'];
const EQUAL_STEPS   = ['涂出分数','取几分之一','乘倒数验证'];

/* ──────────── 主组件 ──────────── */

export default function FractionDivisionLab() {
  const [mode, setMode]       = useState<'contain'|'equal'>('contain');
  const [ci, setCi]           = useState(0);
  const [ei, setEi]           = useState(0);
  const [step, setStep]       = useState(0);
  const [playing, setPlaying] = useState(false);

  const cp = CONTAIN_PRESETS[ci];
  const ep = EQUAL_PRESETS[ei];
  const totalSteps = mode === 'contain' ? 3 : 2;

  /* 自动播放 */
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    if (playing) {
      if (step < totalSteps) {
        t = setTimeout(() => setStep(s => s + 1), 1800);
      } else {
        setPlaying(false);
      }
    }
    return () => clearTimeout(t);
  }, [playing, step, totalSteps]);

  const next = () => { setPlaying(false); setStep(s => (s < totalSteps ? s + 1 : 0)); };
  const reset = () => { setPlaying(false); setStep(0); };
  const switchMode = (m: 'contain'|'equal') => { setMode(m); setStep(0); setPlaying(false); };

  /* ──────── 包含除 SVG 渲染 ──────── */
  const renderContain = () => {
    const { a, b, c, d, result } = cp;
    const cx = 210, cy = 168, R = 105;
    const countedLimit = step >= 3 ? result : step === 2 ? Math.max(1, Math.floor(result / 2)) : 0;
    const slices = Array.from({ length: d }, (_, i) => ({
      filled: i < Math.round((a / b) * d),
      counted: step >= 2 && i < countedLimit,
    }));

    return (
      <svg viewBox="0 0 720 430" width="100%" height="430" style={{ maxWidth:'720px' }}>
        {/* 标题 */}
        <text x="360" y="28" textAnchor="middle" fontSize="26" fontWeight="900" fill="#0f172a" fontFamily="var(--font-mono)">
          {`${a}/${b} ÷ ${c}/${d} = ?`}
        </text>
        <text x="360" y="52" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e40af">
          包含除：{`${a}/${b}`} 里面包含了几个 {`${c}/${d}`}？
        </text>

        {/* 圆形蛋糕 */}
        <g transform={`translate(${cx},${cy})`}>
          {/* 底色 */}
          <circle r={R} fill="#fef9c3" stroke="#d97706" strokeWidth="2.5" />

          {/* 被除数填充区域（步骤 ≥ 0）*/}
          {step >= 0 && (() => {
            const startA = -Math.PI / 2;
            const endA = startA + (a / b) * 2 * Math.PI;
            const x1 = R * Math.cos(startA), y1 = R * Math.sin(startA);
            const x2 = R * Math.cos(endA),   y2 = R * Math.sin(endA);
            const largeArc = (a / b) > 0.5 ? 1 : 0;
            return (
              <path
                d={`M 0 0 L ${x1} ${y1} A ${R} ${R} 0 ${largeArc} 1 ${x2} ${y2} Z`}
                fill="#3b82f6" opacity="0.55" stroke="#1d4ed8" strokeWidth="1.5"
              />
            );
          })()}

          {/* 切割线（步骤 ≥ 1）*/}
          {step >= 1 && slices.map((_, i) => {
            const angle = -Math.PI / 2 + (i * 2 * Math.PI) / d;
            return (
              <line key={i} x1="0" y1="0"
                x2={R * Math.cos(angle)} y2={R * Math.sin(angle)}
                stroke="#dc2626" strokeWidth="2.5" strokeDasharray="6 3"
              />
            );
          })}

          {/* 已计数高亮（步骤 ≥ 2）*/}
          {step >= 2 && slices.map((s, i) => {
            if (!s.counted || !s.filled) return null;
            const a1 = -Math.PI / 2 + (i * 2 * Math.PI) / d;
            const a2 = a1 + (2 * Math.PI) / d;
            const x1 = R * Math.cos(a1), y1 = R * Math.sin(a1);
            const x2 = R * Math.cos(a2), y2 = R * Math.sin(a2);
            return (
              <path key={i}
                d={`M 0 0 L ${x1} ${y1} A ${R} ${R} 0 0 1 ${x2} ${y2} Z`}
                fill="#f59e0b" opacity="0.7" stroke="#b45309" strokeWidth="2"
              />
            );
          })}

          {/* 每块编号（步骤 ≥ 1）*/}
          {step >= 1 && slices.map((_, i) => {
            const mid = -Math.PI / 2 + ((i + 0.5) * 2 * Math.PI) / d;
            const tr = R * 0.6;
            return (
              <text key={i} x={tr * Math.cos(mid)} y={tr * Math.sin(mid) + 5}
                textAnchor="middle" fontSize="14" fontWeight="800" fill="#7c2d12">
                {i + 1}
              </text>
            );
          })}

          {/* 圆心标注 */}
          <circle r="6" fill="#92400e" />
        </g>

        {/* 右侧说明面板 */}
        <g transform="translate(380, 75)">
          <rect width="310" height="220" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="155" y="24" textAnchor="middle" fontSize="14" fontWeight="800" fill="#334155">
            分析过程
          </text>

          {/* 步骤说明 */}
          {step >= 0 && (
            <g transform="translate(16, 44)">
              <circle cx="8" cy="8" r="8" fill="#3b82f6" />
              <text x="8" y="12" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff">1</text>
              <text x="24" y="13" fontSize="13" fontWeight="700" fill="#1e40af">
                {`蓝色区域 = ${a}/${b}（被除数）`}
              </text>
            </g>
          )}
          {step >= 1 && (
            <g transform="translate(16, 78)">
              <circle cx="8" cy="8" r="8" fill="#dc2626" />
              <text x="8" y="12" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff">2</text>
              <text x="24" y="13" fontSize="13" fontWeight="700" fill="#b91c1c">
                {`红色线 = 切成 ${d} 等份，每份 = ${c}/${d}`}
              </text>
            </g>
          )}
          {step >= 2 && (
            <g transform="translate(16, 112)">
              <circle cx="8" cy="8" r="8" fill="#f59e0b" />
              <text x="8" y="12" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff">3</text>
              <text x="24" y="13" fontSize="13" fontWeight="700" fill="#b45309">
                {`橙色块 = 已数出的 ${c}/${d}，共 ${countedLimit} 个`}
              </text>
            </g>
          )}
          {step >= 3 && (
            <g transform="translate(16, 150)">
              <rect width="278" height="54" rx="8" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2" />
              <text x="139" y="22" textAnchor="middle" fontSize="16" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                {`${a}/${b} × ${d}/${c} = ${result}`}
              </text>
              <text x="139" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#166534">
                {`除号→乘号，${c}/${d} 的倒数 = ${d}/${c}`}
              </text>
            </g>
          )}
        </g>

        {/* 底部结论条 */}
        <g transform="translate(80, 340)">
          {step >= 3 ? (
            <>
              <rect width="560" height="52" rx="10" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2.5" />
              <text x="280" y="22" textAnchor="middle" fontSize="18" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                {`${a}/${b} ÷ ${c}/${d} = ${a}/${b} × ${d}/${c} = ${result}`}
              </text>
              <text x="280" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#166534">
                除以一个数 = 乘它的倒数！
              </text>
            </>
          ) : (
            <>
              <rect width="560" height="52" rx="10" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="280" y="32" textAnchor="middle" fontSize="14" fontWeight="700" fill="#64748b">
                {step === 0 && '观察：蓝色区域代表被除数，接下来把它切成等份…'}
                {step === 1 && `数一数：蓝色区域里一共包含几个 ${c}/${d}？`}
                {step === 2 && '继续计数…看看一共有几块！'}
              </text>
            </>
          )}
        </g>

        {/* 完成星星 */}
        {step >= 3 && (
          <g transform="translate(670, 380)">
            <path d="M 0 -14 L 4 -4 L 15 -4 L 6 3 L 9 13 L 0 7 L -9 13 L -6 3 L -15 -4 L -4 -4 Z"
              fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
          </g>
        )}
      </svg>
    );
  };

  /* ──────── 等分除 SVG 渲染 ──────── */
  const renderEqual = () => {
    const { a, b, divisor, resA, resB } = ep;
    const barX = 60, barY = 100, barW = 540, barH = 80;
    const unitW = barW / b;

    return (
      <svg viewBox="0 0 720 430" width="100%" height="430" style={{ maxWidth:'720px' }}>
        {/* 标题 */}
        <text x="360" y="28" textAnchor="middle" fontSize="26" fontWeight="900" fill="#0f172a" fontFamily="var(--font-mono)">
          {`${a}/${b} ÷ ${divisor} = ?`}
        </text>
        <text x="360" y="52" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e40af">
          等分除：把 {`${a}/${b}`} 平均分成 {divisor} 份，取其中 1 份
        </text>

        {/* 长条 */}
        <g>
          {/* 底框 */}
          <rect x={barX} y={barY} width={barW} height={barH} rx="6" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />

          {/* 单位刻度线 */}
          {Array.from({ length: b - 1 }, (_, i) => (
            <line key={i} x1={barX + (i + 1) * unitW} y1={barY}
              x2={barX + (i + 1) * unitW} y2={barY + barH}
              stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />
          ))}

          {/* 被除数填充（步骤 ≥ 0）*/}
          {step >= 0 && (
            <rect x={barX} y={barY} width={a * unitW} height={barH} rx="6"
              fill="#3b82f6" opacity="0.5" stroke="#1d4ed8" strokeWidth="2" />
          )}

          {/* 被除数标注 */}
          {step >= 0 && (
            <text x={barX + (a * unitW) / 2} y={barY - 10} textAnchor="middle"
              fontSize="16" fontWeight="900" fill="#1d4ed8">
              {`${a}/${b}`}
            </text>
          )}

          {/* 每格标注 */}
          {Array.from({ length: b }, (_, i) => (
            <text key={i} x={barX + (i + 0.5) * unitW} y={barY + barH + 20}
              textAnchor="middle" fontSize="13" fontWeight="700" fill="#64748b">
              {`1/${b}`}
            </text>
          ))}

          {/* 取其中一半（步骤 ≥ 1）*/}
          {step >= 1 && (
            <>
              {/* 中线 */}
              <line x1={barX + (a * unitW) / 2} y1={barY - 5}
                x2={barX + (a * unitW) / 2} y2={barY + barH + 5}
                stroke="#dc2626" strokeWidth="3" />
              <text x={barX + (a * unitW) / 2} y={barY + barH + 40} textAnchor="middle"
                fontSize="14" fontWeight="900" fill="#dc2626">
                ÷ {divisor}（取一半）
              </text>

              {/* 左半高亮 */}
              <rect x={barX} y={barY} width={(a * unitW) / divisor} height={barH} rx="4"
                fill="#22c55e" opacity="0.6" stroke="#15803d" strokeWidth="2.5" />

              {/* 结果标注 */}
              <text x={barX + (a * unitW) / divisor / 2} y={barY + barH / 2 + 6}
                textAnchor="middle" fontSize="18" fontWeight="900" fill="#15803d">
                {`${resA}/${resB}`}
              </text>
            </>
          )}
        </g>

        {/* 右侧说明 */}
        <g transform="translate(60, 240)">
          <rect width="600" height="70" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

          {step >= 0 && step < 1 && (
            <text x="300" y="42" textAnchor="middle" fontSize="14" fontWeight="700" fill="#64748b">
              观察：蓝色区域 = {`${a}/${b}`}，接下来把它平均分成 {divisor} 份…
            </text>
          )}
          {step >= 1 && step < 2 && (
            <text x="300" y="42" textAnchor="middle" fontSize="15" fontWeight="700" fill="#b91c1c">
              {`红色线把 ${a}/${b} 平均分成 ${divisor} 份，绿色 = 其中 1 份 = ${resA}/${resB}`}
            </text>
          )}
          {step >= 2 && (
            <>
              <text x="300" y="28" textAnchor="middle" fontSize="16" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                {`${a}/${b} ÷ ${divisor} = ${a}/${b} × 1/${divisor} = ${resA}/${resB}`}
              </text>
              <text x="300" y="52" textAnchor="middle" fontSize="13" fontWeight="700" fill="#166534">
                {`除以 ${divisor} = 乘以 ${divisor} 的倒数 1/${divisor}`}
              </text>
            </>
          )}
        </g>

        {/* 底部口诀卡 */}
        <g transform="translate(60, 340)">
          {step >= 2 ? (
            <>
              <rect width="600" height="56" rx="10" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2.5" />
              <text x="300" y="24" textAnchor="middle" fontSize="18" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                {`${a}/${b} ÷ ${divisor} = ${a}/${b} × 1/${divisor} = ${resA}/${resB}`}
              </text>
              <text x="300" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill="#166534">
                除以一个数 = 乘它的倒数！
              </text>
            </>
          ) : (
            <>
              <rect width="600" height="56" rx="10" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="300" y="34" textAnchor="middle" fontSize="14" fontWeight="700" fill="#64748b">
                {step === 0 && '想一想：把分数平均分成几份，怎么算？'}
                {step === 1 && '看！取其中一份就是除以那个数…'}
              </text>
            </>
          )}
        </g>

        {/* 完成星星 */}
        {step >= 2 && (
          <g transform="translate(680, 370)">
            <path d="M 0 -14 L 4 -4 L 15 -4 L 6 3 L 9 13 L 0 7 L -9 13 L -6 3 L -15 -4 L -4 -4 Z"
              fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
          </g>
        )}
      </svg>
    );
  };

  /* ──────────── 主渲染 ──────────── */
  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>分数除法实验室：除以一个数 = 乘它的倒数</span>
          <span style={{
            fontSize:'0.7rem', fontWeight:700, color:'#7c3aed', background:'#ede9fe',
            padding:'3px 8px', borderRadius:'var(--radius-full)', marginLeft:'6px',
          }}>
            六年级上册 · 分数除法
          </span>
        </div>
        <div className={styles.labControls}>
          <span style={{
            fontSize:'0.78rem', fontWeight:700, color:'#b45309', background:'#fef3c7',
            padding:'4px 10px', borderRadius:'var(--radius-full)',
          }}>
            核心法则：除以一个不为零的数，等于乘这个数的倒数！
          </span>
        </div>
      </div>

      {/* 模式切换 */}
      <div style={{
        display:'flex', gap:'8px', padding:'10px 16px', background:'#f8fafc',
        borderBottom:'1px solid #e2e8f0', flexWrap:'wrap', alignItems:'center',
      }}>
        <span style={{ fontSize:'0.82rem', fontWeight:700, color:'#475569' }}>选择模式：</span>
        <button
          className={`${styles.controlBtn} ${mode === 'contain' ? styles.controlBtnActive : ''}`}
          onClick={() => switchMode('contain')}
          style={{ fontSize:'0.8rem' }}
        >
          包含除切块模型
        </button>
        <button
          className={`${styles.controlBtn} ${mode === 'equal' ? styles.controlBtnActive : ''}`}
          onClick={() => switchMode('equal')}
          style={{ fontSize:'0.8rem' }}
        >
          等分除取几分之一
        </button>
      </div>

      {/* SVG 画布 */}
      <div className={styles.canvasWrapper} style={{ minHeight:'460px', padding:'12px' }}>
        {mode === 'contain' ? renderContain() : renderEqual()}
      </div>

      {/* 底部口诀卡 + 控制台 */}
      <div className={styles.sliderPanel}>
        <div style={{ display:'flex', flexDirection:'column', gap:'14px', width:'100%' }}>

          {/* 大字口诀卡 */}
          <div style={{
            display:'flex', justifyContent:'center', alignItems:'center', gap:'12px',
            padding:'14px 20px', background:'linear-gradient(135deg,#eff6ff,#fefce8,#ecfdf5)',
            borderRadius:'12px', border:'2px solid #a5b4fc', flexWrap:'wrap',
          }}>
            <span style={{ fontSize:'1.3rem', fontWeight:900, color:'#2563eb' }}>被除数不变</span>
            <span style={{ fontSize:'1.5rem', fontWeight:900, color:'#ea580c' }}>÷ → ×</span>
            <span style={{ fontSize:'1.3rem', fontWeight:900, color:'#16a34a' }}>除数变倒数</span>
          </div>

          {/* 预设题切换 */}
          <div style={{ display:'flex', alignItems:'center', gap:'8px', flexWrap:'wrap' }}>
            <span style={{ fontSize:'0.825rem', fontWeight:600, color:'#64748b' }}>
              切换经典题型：
            </span>
            {mode === 'contain'
              ? CONTAIN_PRESETS.map((p, idx) => (
                  <button key={idx}
                    className={`${styles.controlBtn} ${ci === idx ? styles.controlBtnActive : ''}`}
                    onClick={() => { setCi(idx); setStep(0); setPlaying(false); }}
                    style={{ fontSize:'0.78rem' }}
                  >
                    {p.label}
                  </button>
                ))
              : EQUAL_PRESETS.map((p, idx) => (
                  <button key={idx}
                    className={`${styles.controlBtn} ${ei === idx ? styles.controlBtnActive : ''}`}
                    onClick={() => { setEi(idx); setStep(0); setPlaying(false); }}
                    style={{ fontSize:'0.78rem' }}
                  >
                    {p.label}
                  </button>
                ))
            }
          </div>

          {/* 步骤控制 */}
          <div style={{
            display:'flex', alignItems:'center', justifyContent:'space-between',
            flexWrap:'wrap', gap:'12px', borderTop:'1px solid #f1f5f9', paddingTop:'10px',
          }}>
            <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
              <button className="btn btn-primary"
                onClick={() => { if (step >= totalSteps) setStep(0); setPlaying(!playing); }}
                style={{ padding:'8px 16px', fontSize:'0.85rem' }}
              >
                {playing ? <Pause size={15} /> : <Play size={15} />}
                <span>{playing ? '暂停' : step === 0 ? '一键自动演示' : '继续演示'}</span>
              </button>

              <button className="btn btn-secondary" onClick={next}
                style={{ padding:'8px 16px', fontSize:'0.85rem' }}
              >
                <span>{`下一步 (${step + 1} / ${totalSteps + 1})`}</span>
                <ChevronRight size={14} />
              </button>

              <button className="btn btn-secondary" onClick={reset}
                style={{ padding:'8px 12px', fontSize:'0.85rem' }} title="重置"
              >
                <RotateCcw size={14} />
                <span>重置</span>
              </button>
            </div>

            {/* 步骤进度 */}
            <div style={{ display:'flex', gap:'6px', flexWrap:'wrap' }}>
              {(mode === 'contain' ? CONTAIN_STEPS : EQUAL_STEPS).map((title, idx) => (
                <span key={idx} style={{
                  fontSize:'0.72rem', padding:'3px 8px', borderRadius:'var(--radius-full)',
                  background: step === idx ? 'var(--color-primary)' : '#f1f5f9',
                  color: step === idx ? '#ffffff' : '#64748b', fontWeight:600,
                }}>
                  {`${idx + 1}. ${title}`}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}