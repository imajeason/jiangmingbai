'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, Gift } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface BorrowMinusPreset {
  teen: number; // 十几（11～18）
  sub: number; // 减数（8、7、6）
  label: string;
}

const BORROW_MINUS_PRESETS: BorrowMinusPreset[] = [
  { teen: 15, sub: 8, label: '15 − 8 = 7' },
  { teen: 14, sub: 7, label: '14 − 7 = 7' },
  { teen: 13, sub: 6, label: '13 − 6 = 7' },
  { teen: 16, sub: 8, label: '16 − 8 = 8' },
];

const STEP_TITLES = ['观察题目', '破十：拆成 10 和几', '破十：10 − 减数', '合起来 + 想加算减'];

export default function BorrowMinusLab() {
  const [presetIndex, setPresetIndex] = useState<number>(0);
  const [step, setStep] = useState<number>(0); // 0: 观察, 1: 破十拆分, 2: 10-减数, 3: 合并+口诀
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const current = BORROW_MINUS_PRESETS[presetIndex];
  const teen = current.teen;
  const sub = current.sub;
  const ones = teen - 10; // 个位散珠数
  const remainTen = 10 - sub; // 破十后整盒剩的
  const result = teen - sub; // = remainTen + ones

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
          <span>十几减 8、7、6 实验室：破十法通用版</span>
          <span className="badge badge-blue">一年级下册 · 20以内退位减法</span>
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
            核心口诀：拆十先减，剩数加个位！
          </span>
        </div>
      </div>

      {/* 核心 SVG 实验工作台 */}
      <div className={styles.canvasWrapper} style={{ minHeight: '430px', padding: '16px' }}>
        <svg viewBox="0 0 720 370" width="100%" height="370" style={{ maxWidth: '720px' }}>
          <defs>
            <radialGradient id="bmnBlueBall" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#93c5fd" />
              <stop offset="50%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </radialGradient>
            <radialGradient id="bmnOrangeBall" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </radialGradient>
            <radialGradient id="bmnGreenBall" cx="35%" cy="35%" r="65%">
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
            {`${teen} − ${sub} = ?`}
          </text>
          <text x="360" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e40af">
            {`一整盒 ${10} 颗蓝弹珠 + 散装 ${ones} 颗黄弹珠，一共 ${teen} 颗，拿走 ${sub} 颗`}
          </text>

          {/* 左侧：十格阵盒子（10 颗蓝弹珠） */}
          <g transform="translate(40, 80)">
            <rect x="0" y="0" width="232" height="100" rx="8" fill="#f8fafc" stroke="#3b82f6" strokeWidth="2.5" />
            <text x="116" y="-8" textAnchor="middle" fontSize="13" fontWeight="800" fill="#2563eb">
              一整盒蓝弹珠（正好 10 颗）
            </text>
            {Array.from({ length: 10 }).map((_, i) => {
              const pos = cellPos(i);
              const removed = step >= 2 && i < sub; // 前 sub 颗被拿走
              const remain = step >= 2 && i >= sub; // 剩下的
              return (
                <g key={i}>
                  <rect
                    x={pos.x}
                    y={pos.y}
                    width="38"
                    height="38"
                    rx="6"
                    fill={removed ? '#fef2f2' : remain ? '#ecfdf5' : '#ffffff'}
                    stroke={removed ? '#fca5a5' : remain ? '#22c55e' : '#bfdbfe'}
                    strokeWidth={remain ? 2.5 : 1.5}
                  />
                  {!removed && <circle cx={pos.x + 19} cy={pos.y + 19} r="14" fill="url(#bmnBlueBall)" />}
                  {removed && (
                    <>
                      <line x1={pos.x + 8} y1={pos.y + 8} x2={pos.x + 30} y2={pos.y + 30} stroke="#ef4444" strokeWidth="2.5" />
                      <line x1={pos.x + 30} y1={pos.y + 8} x2={pos.x + 8} y2={pos.y + 30} stroke="#ef4444" strokeWidth="2.5" />
                    </>
                  )}
                  {remain && <circle cx={pos.x + 19} cy={pos.y + 19} r="14" fill="url(#bmnGreenBall)" />}
                </g>
              );
            })}
            {/* 盒子下方计数 */}
            <text x="116" y="128" textAnchor="middle" fontSize="15" fontWeight="900" fill={step >= 2 ? '#15803d' : '#1d4ed8'} fontFamily="var(--font-mono)">
              {step >= 2 ? `盒里剩：10 − ${sub} = ${remainTen} 颗` : `盒里：10 颗（整盒）`}
            </text>
          </g>

          {/* 右侧：散装黄弹珠 */}
          <g transform="translate(430, 80)">
            <rect x="0" y="0" width="250" height="100" rx="8" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2" strokeDasharray="6 4" />
            <text x="125" y="-8" textAnchor="middle" fontSize="13" fontWeight="800" fill="#b45309">
              散装黄弹珠（{ones} 颗）
            </text>
            {Array.from({ length: ones }).map((_, idx) => {
              const cx = 40 + idx * 52;
              const cy = 40;
              const merged = step >= 3;
              return (
                <g key={idx}>
                  <circle cx={cx} cy={cy} r="15" fill={merged ? 'url(#bmnGreenBall)' : 'url(#bmnOrangeBall)'} />
                </g>
              );
            })}
            {ones === 0 && (
              <text x="125" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill="#b45309">
                （个位是 0，没有散装）
              </text>
            )}
            {/* 散装区计数 */}
            <text x="125" y="128" textAnchor="middle" fontSize="15" fontWeight="900" fill={step >= 3 ? '#15803d' : '#b45309'} fontFamily="var(--font-mono)">
              {step >= 3 ? `合起来：${remainTen} + ${ones} = ${result} 颗` : `散装：${ones} 颗（个位）`}
            </text>
          </g>

          {/* 中部箭头：破十拆分动画提示 */}
          {step === 1 && (
            <g>
              <path d="M 420 130 Q 360 90 290 130" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="7 5" markerEnd="url(#bmnArrow)" />
              <defs>
                <marker id="bmnArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                  <path d="M 0 0 L 8 4 L 0 8 Z" fill="#f59e0b" />
                </marker>
              </defs>
              <text x="355" y="95" textAnchor="middle" fontSize="14" fontWeight="900" fill="#b45309">
                {`把 ${teen} 拆成 10 和 ${ones}！`}
              </text>
            </g>
          )}

          {/* 底部结论区 */}
          <g transform="translate(120, 250)">
            {step >= 2 && step < 3 && (
              <g>
                <rect x="0" y="0" width="480" height="52" rx="10" fill="#fef2f2" stroke="#ef4444" strokeWidth="2" />
                <text x="240" y="32" textAnchor="middle" fontSize="20" fontWeight="900" fill="#b91c1c" fontFamily="var(--font-mono)">
                  {`破十法第一步：10 − ${sub} = ${remainTen}（整盒拿走 ${sub} 颗，剩 ${remainTen} 颗）`}
                </text>
              </g>
            )}
            {step === 3 && (
              <g>
                <rect x="0" y="0" width="480" height="52" rx="10" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2.5" />
                <text x="240" y="26" textAnchor="middle" fontSize="16" fontWeight="900" fill="#15803d" fontFamily="var(--font-mono)">
                  {`${teen} − ${sub} = 10 − ${sub} + ${ones} = ${remainTen} + ${ones} = ${result}`}
                </text>
                <text x="240" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#166534">
                  {`想加算减验证：${sub} + ${result} = ${teen}，所以 ${teen} − ${sub} = ${result}！`}
                </text>
              </g>
            )}
            {step < 2 && (
              <g>
                <rect x="0" y="0" width="480" height="52" rx="10" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="240" y="32" textAnchor="middle" fontSize="14" fontWeight="700" fill="#64748b">
                  {step === 0
                    ? `想一想：个位 ${ones} 不够减 ${sub}，怎么办？把整盒 10 颗拆开用！`
                    : `看！${teen} 拆成 10 和 ${ones}，先从整盒里拿走 ${sub} 颗！`}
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
            {BORROW_MINUS_PRESETS.map((p, idx) => (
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