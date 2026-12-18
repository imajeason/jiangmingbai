'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, Gift } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Numbers11To20Preset {
  number: number; // 11～20
  label: string;
}

const NUMBERS_11_20_PRESETS: Numbers11To20Preset[] = [
  { number: 13, label: '认识 13' },
  { number: 15, label: '认识 15' },
  { number: 18, label: '认识 18' },
  { number: 20, label: '认识 20' },
];

const STEP_TITLES = ['数一数', '捆一捆：10 根 = 1 捆', '读一读：写作与读作', '比一比：数序与大小'];

export default function Numbers11To20Lab() {
  const [presetIndex, setPresetIndex] = useState<number>(0);
  const [step, setStep] = useState<number>(0); // 0: 数数, 1: 捆十, 2: 读写, 3: 数序比较
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const current = NUMBERS_11_20_PRESETS[presetIndex];
  const num = current.number;
  const tens = Math.floor(num / 10);
  const ones = num % 10;

  const readChinese = (n: number): string => {
    const onesName = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'][n % 10];
    if (n === 20) return '二十';
    if (n < 20) return `十${onesName}`;
    return String(n);
  };

  // 自动播放推导演示
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      if (step < 3) {
        timer = setTimeout(() => {
          setStep((prev) => prev + 1);
        }, 1700);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, step]);

  const handleNextStep = () => {
    setIsPlaying(false);
    setStep((prev) => (prev < 3 ? prev + 1 : 0));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStep(0);
  };

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>11～20 各数的认识实验室：数一数、捆一捆、读一读、比一比</span>
          <span className="badge badge-blue">一年级上册 · 20以内数的认识</span>
        </div>
        <div className={styles.labControls}>
          <span
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              color: '#b45309',
              background: '#fef3c7',
              padding: '4px 10px',
              borderRadius: 'var(--radius-full)',
            }}
          >
            核心口诀：1 捆加几根就是十几，2 捆就是二十！
          </span>
        </div>
      </div>

      {/* 核心 SVG 实验工作台 */}
      <div className={styles.canvasWrapper} style={{ minHeight: '430px', padding: '16px' }}>
        <svg viewBox="0 0 720 370" width="100%" height="370" style={{ maxWidth: '720px' }}>
          <defs>
            <radialGradient id="n20BlueBall" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#93c5fd" />
              <stop offset="50%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </radialGradient>
            <radialGradient id="n20OrangeBall" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </radialGradient>
          </defs>

          {/* 题目标题 */}
          <text
            x="360"
            y="26"
            textAnchor="middle"
            fontSize="26"
            fontWeight="900"
            fill="#0f172a"
            fontFamily="var(--font-mono)"
          >
            {`${num}`}
          </text>
          <text x="360" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e40af">
            {`数一数：一共有 ${num} 根小棒，它表示多少？怎么读、怎么写？`}
          </text>

          {/* 左侧：小棒区 */}
          <g transform="translate(40, 80)">
            <rect x="0" y="0" width="280" height="130" rx="8" fill="#f8fafc" stroke="#3b82f6" strokeWidth="2" />
            <text x="140" y="-8" textAnchor="middle" fontSize="13" fontWeight="800" fill="#2563eb">
              小棒（共 {num} 根）
            </text>
            {/* 整捆的十 */}
            {Array.from({ length: tens }).map((_, t) => {
              const bx = 20 + t * 70;
              const bundled = step >= 1;
              return (
                <g key={`bundle-${t}`}>
                  {bundled ? (
                    <>
                      <rect x={bx} y={20} width="46" height="90" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
                      <line x1={bx} y1={45} x2={bx + 46} y2={45} stroke="#b45309" strokeWidth="3" />
                      <line x1={bx} y1={90} x2={bx + 46} y2={90} stroke="#b45309" strokeWidth="3" />
                      <text x={bx + 23} y={72} textAnchor="middle" fontSize="13" fontWeight="900" fill="#1d4ed8">
                        10根
                      </text>
                      <text x={bx + 23} y={128} textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
                        1 捆 = 1 个十
                      </text>
                    </>
                  ) : (
                    <>
                      {Array.from({ length: 10 }).map((_, i) => (
                        <line
                          key={i}
                          x1={bx + 4 + i * 4}
                          y1={22}
                          x2={bx + 4 + i * 4}
                          y2={110}
                          stroke="#f59e0b"
                          strokeWidth="2.5"
                        />
                      ))}
                      <text x={bx + 23} y={128} textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">
                        10 根散装
                      </text>
                    </>
                  )}
                </g>
              );
            })}
            {/* 散装个位小棒 */}
            {Array.from({ length: ones }).map((_, i) => {
              const bx = 20 + tens * 70 + 10 + i * 12;
              return (
                <line
                  key={`loose-${i}`}
                  x1={bx}
                  y1={22}
                  x2={bx}
                  y2={110}
                  stroke="#22c55e"
                  strokeWidth="2.5"
                />
              );
            })}
            {ones > 0 && (
              <text x={20 + tens * 70 + 10 + (ones * 12) / 2} y={128} textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803d">
                散装 {ones} 根
              </text>
            )}
            {ones === 0 && tens === 2 && (
              <text x={200} y={128} textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803d">
                正好 2 捆，没有散装！
              </text>
            )}
          </g>

          {/* 右侧：读写卡片 */}
          <g transform="translate(400, 80)">
            <rect x="0" y="0" width="280" height="130" rx="8" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2" />
            <text x="140" y="-8" textAnchor="middle" fontSize="13" fontWeight="800" fill="#b45309">
              读一读 · 写一写
            </text>
            {/* 写作 */}
            <rect x="20" y="16" width="110" height="70" rx="6" fill="#ffffff" stroke="#3b82f6" strokeWidth="2" />
            <text x="75" y="36" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2563eb">
              写作
            </text>
            {step >= 2 ? (
              <text x="75" y="72" textAnchor="middle" fontSize="30" fontWeight="900" fill="#1d4ed8" fontFamily="var(--font-mono)">
                {num}
              </text>
            ) : (
              <text x="75" y="72" textAnchor="middle" fontSize="14" fontWeight="700" fill="#94a3b8">
                ？
              </text>
            )}
            {/* 读作 */}
            <rect x="150" y="16" width="110" height="70" rx="6" fill="#ffffff" stroke="#22c55e" strokeWidth="2" />
            <text x="205" y="36" textAnchor="middle" fontSize="12" fontWeight="800" fill="#15803d">
              读作
            </text>
            {step >= 2 ? (
              <text x="205" y="72" textAnchor="middle" fontSize="26" fontWeight="900" fill="#15803d">
                {readChinese(num)}
              </text>
            ) : (
              <text x="205" y="72" textAnchor="middle" fontSize="14" fontWeight="700" fill="#94a3b8">
                ？
              </text>
            )}
            {/* 组成说明 */}
            <text x="140" y="112" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">
              {step >= 2
                ? `${num} 里面有 ${tens} 个十和 ${ones} 个一`
                : '先捆一捆，再数散装，就能读出十几啦'}
            </text>
          </g>

          {/* 中部箭头：捆→读写动画提示 */}
          {step === 1 && (
            <g>
              <path d="M 330 130 Q 365 95 395 130" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="7 5" markerEnd="url(#n20Arrow)" />
              <defs>
                <marker id="n20Arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                  <path d="M 0 0 L 8 4 L 0 8 Z" fill="#f59e0b" />
                </marker>
              </defs>
              <text x="362" y="98" textAnchor="middle" fontSize="13" fontWeight="900" fill="#b45309">
                1 捆 + {ones} 根 = {num}！
              </text>
            </g>
          )}

          {/* 底部结论区：数序与大小 */}
          <g transform="translate(120, 250)">
            {step >= 2 && step < 3 && (
              <g>
                <rect x="0" y="0" width="480" height="52" rx="10" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2" />
                <text x="240" y="32" textAnchor="middle" fontSize="19" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                  {`${num} 里面有 ${tens} 个十和 ${ones} 个一`}
                </text>
              </g>
            )}
            {step === 3 && (
              <g>
                <rect x="0" y="0" width="480" height="52" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.5" />
                <text x="240" y="26" textAnchor="middle" fontSize="15" fontWeight="900" fill="#b45309">
                  数序：{num - 1}、{num}、{num + 1 > 20 ? 20 : num + 1}　　{num} 在数数时排在 {num - 1} 后面
                </text>
                <text x="240" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400e">
                  {`比大小：${num} > ${num - 1}，${num} 比 ${num - 1} 大 1；${num} 后面接着数就是 ${num + 1 > 20 ? '20 结束' : num + 1}`}
                </text>
              </g>
            )}
            {step < 2 && (
              <g>
                <rect x="0" y="0" width="480" height="52" rx="10" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="240" y="32" textAnchor="middle" fontSize="14" fontWeight="700" fill="#64748b">
                  {step === 0
                    ? `想一想：${num} 根小棒太多啦，怎样整理才能一眼看出是十几？`
                    : `看！满 10 根就捆成 1 捆，1 捆加 ${ones} 根就是 ${num}！`}
                </text>
              </g>
            )}
          </g>

          {/* 星星奖励（完成时） */}
          {step === 3 && (
            <g transform="translate(640, 300)">
              <path
                d="M 0 -14 L 4 -4 L 15 -4 L 6 3 L 9 13 L 0 7 L -9 13 L -6 3 L -15 -4 L -4 -4 Z"
                fill="#f59e0b"
                stroke="#b45309"
                strokeWidth="1.5"
              />
            </g>
          )}
        </svg>
      </div>

      {/* 底部控制台与快捷题型预设 */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* 经典预设题切换 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b' }}>
              <Gift size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
              切换经典题型：
            </span>
            {NUMBERS_11_20_PRESETS.map((p, idx) => (
              <button
                key={idx}
                className={`${styles.controlBtn} ${presetIndex === idx ? styles.controlBtnActive : ''}`}
                onClick={() => {
                  setPresetIndex(idx);
                  setStep(0);
                  setIsPlaying(false);
                }}
                style={{ fontSize: '0.78rem' }}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* 步骤控制器 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              borderTop: '1px solid #f1f5f9',
              paddingTop: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                className="btn btn-primary"
                onClick={() => {
                  if (step >= 3) setStep(0);
                  setIsPlaying(!isPlaying);
                }}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                <span>{isPlaying ? '暂停' : step === 0 ? '一键自动演示' : '继续自动演示'}</span>
              </button>

              <button
                className="btn btn-secondary"
                onClick={handleNextStep}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                <span>下一步 (步骤 {step + 1} / 4)</span>
                <ChevronRight size={14} />
              </button>

              <button
                className="btn btn-secondary"
                onClick={handleReset}
                style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                title="重新开始"
              >
                <RotateCcw size={14} />
                <span>重置</span>
              </button>
            </div>

            {/* 步骤进度胶囊 */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {STEP_TITLES.map((title, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '0.72rem',
                    padding: '3px 8px',
                    borderRadius: 'var(--radius-full)',
                    background: step === idx ? 'var(--color-primary)' : '#f1f5f9',
                    color: step === idx ? '#ffffff' : '#64748b',
                    fontWeight: 600,
                  }}
                >
                  {idx + 1}. {title}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}