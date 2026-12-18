'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, Gift } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface CarryPlusPreset {
  big: number; // 大数（8、7、6）
  small: number; // 小数（加数）
  label: string;
}

const CARRY_PLUS_PRESETS: CarryPlusPreset[] = [
  { big: 8, small: 5, label: '8 + 5 = 13' },
  { big: 8, small: 7, label: '8 + 7 = 15' },
  { big: 7, small: 6, label: '7 + 6 = 13' },
  { big: 6, small: 5, label: '6 + 5 = 11' },
];

const STEP_TITLES = ['观察题目', '看大数拆小数', '凑十封盒', '秒算口诀'];

export default function CarryPlusLab() {
  const [presetIndex, setPresetIndex] = useState<number>(0);
  const [step, setStep] = useState<number>(0); // 0: 观察, 1: 拆小数, 2: 凑十, 3: 口诀
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const current = CARRY_PLUS_PRESETS[presetIndex];
  const big = current.big;
  const need = 10 - big; // 大数还差几颗满盒
  const rest = current.small - need; // 拆完剩下的
  const result = 10 + rest;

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

  // 十格阵格子坐标（2 行 × 5 列）
  const cellPos = (i: number) => ({
    x: 20 + (i % 5) * 44,
    y: 20 + Math.floor(i / 5) * 44,
  });

  return (
    <div className={styles.labContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>8、7、6 加几实验室：看大数、拆小数的凑十进阶</span>
          <span className="badge badge-blue">一年级上册 · 20以内进位加法</span>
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
            核心口诀：看大数，拆小数，凑成十，加剩数！
          </span>
        </div>
      </div>

      {/* 核心 SVG 实验工作台 */}
      <div className={styles.canvasWrapper} style={{ minHeight: '430px', padding: '16px' }}>
        <svg viewBox="0 0 720 370" width="100%" height="370" style={{ maxWidth: '720px' }}>
          <defs>
            <radialGradient id="cpBlueBall" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#93c5fd" />
              <stop offset="50%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </radialGradient>
            <radialGradient id="cpOrangeBall" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </radialGradient>
            <radialGradient id="cpGreenBall" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#86efac" />
              <stop offset="50%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#15803d" />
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
            {`${big} + ${current.small} = ?`}
          </text>
          <text x="360" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e40af">
            {`左边盒子里已有 ${big} 颗蓝弹珠，右边散装 ${current.small} 颗黄弹珠`}
          </text>

          {/* 左侧：十格阵盒子 */}
          <g transform="translate(40, 80)">
            <rect x="0" y="0" width="232" height="100" rx="8" fill="#f8fafc" stroke="#3b82f6" strokeWidth="2.5" />
            <text x="116" y="-8" textAnchor="middle" fontSize="13" fontWeight="800" fill="#2563eb">
              十格阵盒子（装满 10 颗 = 一整盒）
            </text>
            {Array.from({ length: 10 }).map((_, i) => {
              const pos = cellPos(i);
              const isFilled = i < big; // 原本 big 颗
              const isBorrowedSlot = i >= big && i < 10; // 空格：需要借入的位置
              const filledByBorrow = isBorrowedSlot && step >= 2 && i < big + need;
              return (
                <g key={i}>
                  <rect
                    x={pos.x}
                    y={pos.y}
                    width="38"
                    height="38"
                    rx="6"
                    fill={filledByBorrow ? '#ecfdf5' : '#ffffff'}
                    stroke={filledByBorrow ? '#22c55e' : '#bfdbfe'}
                    strokeWidth={filledByBorrow ? 2.5 : 1.5}
                    strokeDasharray={isBorrowedSlot && step < 2 ? '4 3' : 'none'}
                  />
                  {isFilled && <circle cx={pos.x + 19} cy={pos.y + 19} r="14" fill="url(#cpBlueBall)" />}
                  {filledByBorrow && (
                    <circle cx={pos.x + 19} cy={pos.y + 19} r="14" fill="url(#cpOrangeBall)" />
                  )}
                  {isBorrowedSlot && step < 2 && (
                    <text x={pos.x + 19} y={pos.y + 24} textAnchor="middle" fontSize="12" fontWeight="800" fill="#94a3b8">
                      空
                    </text>
                  )}
                </g>
              );
            })}
            {/* 盒子下方计数 */}
            <text x="116" y="128" textAnchor="middle" fontSize="15" fontWeight="900" fill={step >= 2 ? '#15803d' : '#1d4ed8'} fontFamily="var(--font-mono)">
              {step >= 2 ? '盒子里：10 颗（满盒！）' : `盒子里：${big} 颗（还差 ${need} 颗满盒）`}
            </text>
          </g>

          {/* 右侧：散装弹珠 */}
          <g transform="translate(430, 80)">
            <rect x="0" y="0" width="250" height="100" rx="8" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2" strokeDasharray="6 4" />
            <text x="125" y="-8" textAnchor="middle" fontSize="13" fontWeight="800" fill="#b45309">
              散装黄弹珠（{current.small} 颗）
            </text>
            {Array.from({ length: current.small }).map((_, idx) => {
              const col = idx % 4;
              const row = Math.floor(idx / 4);
              const cx = 30 + col * 52;
              const cy = 26 + row * 48;
              const isBorrowed = idx < need; // 前 need 颗被借走凑十
              const showBorrowed = isBorrowed && step >= 2;
              const showSplitMark = isBorrowed && step === 1;
              return (
                <g key={idx}>
                  {!showBorrowed && <circle cx={cx} cy={cy} r="15" fill="url(#cpOrangeBall)" />}
                  {showSplitMark && (
                    <>
                      <circle cx={cx} cy={cy} r="15" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" />
                      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill="#b45309">
                        拆出
                      </text>
                    </>
                  )}
                  {showBorrowed && (
                    <>
                      <circle cx={cx} cy={cy} r="15" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" />
                      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill="#b45309">
                        借出
                      </text>
                    </>
                  )}
                </g>
              );
            })}
            {/* 散装区计数 */}
            <text x="125" y="128" textAnchor="middle" fontSize="15" fontWeight="900" fill="#b45309" fontFamily="var(--font-mono)">
              {step >= 2 ? `散装剩下：${rest} 颗` : step === 1 ? `拆成 ${need} 和 ${rest}` : `散装共有：${current.small} 颗`}
            </text>
          </g>

          {/* 中部箭头：拆小数动画提示 */}
          {step === 1 && (
            <g>
              <path d="M 420 130 Q 360 90 290 130" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="7 5" markerEnd="url(#cpArrow)" />
              <defs>
                <marker id="cpArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                  <path d="M 0 0 L 8 4 L 0 8 Z" fill="#f59e0b" />
                </marker>
              </defs>
              <text x="355" y="95" textAnchor="middle" fontSize="14" fontWeight="900" fill="#b45309">
                {`把 ${current.small} 拆成 ${need} 和 ${rest}！`}
              </text>
            </g>
          )}

          {/* 底部结论区 */}
          <g transform="translate(120, 250)">
            {step >= 2 && (
              <g>
                <rect x="0" y="0" width="480" height="52" rx="10" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2" />
                <text x="240" y="32" textAnchor="middle" fontSize="20" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                  {`${big} + ${current.small} = ${big} + ${need} + ${rest} = 10 + ${rest} = ${result}`}
                </text>
              </g>
            )}
            {step === 3 && (
              <g>
                <rect x="0" y="0" width="480" height="52" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.5" />
                <text x="240" y="26" textAnchor="middle" fontSize="15" fontWeight="900" fill="#b45309">
                  秒算口诀：看大数，拆小数，凑成十，加剩数！
                </text>
                <text x="240" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400e">
                  {`${big} + ${current.small}：${big} 差 ${need} 满十，把 ${current.small} 拆成 ${need} 和 ${rest}，${big}+${need}=10，10 加 ${rest} 得 ${result}`}
                </text>
              </g>
            )}
            {step < 2 && (
              <g>
                <rect x="0" y="0" width="480" height="52" rx="10" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="240" y="32" textAnchor="middle" fontSize="14" fontWeight="700" fill="#64748b">
                  {step === 0
                    ? `想一想：盒子里 ${big} 颗弹珠，还差几颗能装满一整盒 10 颗？`
                    : `看！${big} 差 ${need} 满十，就从散装里拆出 ${need} 颗放进盒子！`}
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
            {CARRY_PLUS_PRESETS.map((p, idx) => (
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