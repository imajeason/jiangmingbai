'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Problem {
  total: number;
  divisor: number;
  quotient: number;
  mnemonic: string;
  special?: boolean;
}

const PROBLEMS: Problem[] = [
  { total: 12, divisor: 3, quotient: 4, mnemonic: '三四十二' },
  { total: 18, divisor: 6, quotient: 3, mnemonic: '三六十八' },
  { total: 20, divisor: 4, quotient: 5, mnemonic: '四五二十' },
  { total: 15, divisor: 5, quotient: 3, mnemonic: '三五十五' },
  { total: 16, divisor: 4, quotient: 4, mnemonic: '四四十六', special: true },
];

const PEACH_COLORS = ['#FF6B8A', '#FF8FAB', '#FFA2B5'];
const ROW_COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD'];

export default function QuotientFromTableLab() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animPhase, setAnimPhase] = useState(0);

  const problem = PROBLEMS[selectedIdx];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setStep((prev) => {
        if (prev >= 2) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    if (step === 1) {
      setAnimPhase(0);
      const t = setTimeout(() => setAnimPhase(1), 600);
      return () => clearTimeout(t);
    } else if (step === 2) {
      setAnimPhase(0);
      const t = setTimeout(() => setAnimPhase(1), 800);
      return () => clearTimeout(t);
    } else {
      setAnimPhase(0);
    }
  }, [step]);

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    setStep(0);
    setIsPlaying(false);
    setAnimPhase(0);
  };

  const handlePlay = () => {
    if (step >= 2) {
      setStep(0);
      setTimeout(() => setIsPlaying(true), 100);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleNext = () => {
    setIsPlaying(false);
    if (step < 2) setStep(step + 1);
  };

  const handleReset = () => {
    setStep(0);
    setIsPlaying(false);
    setAnimPhase(0);
  };

  // Compute dot layout for step 0: scattered in a grid-like arrangement
  const getScatteredDots = () => {
    const dots: { x: number; y: number }[] = [];
    const total = problem.total;
    const cols = Math.min(total, 6);
    const rows = Math.ceil(total / cols);
    const spacingX = 50;
    const spacingY = 50;
    const startX = 360 - ((cols - 1) * spacingX) / 2;
    const startY = 280 - ((rows - 1) * spacingY) / 2;
    for (let i = 0; i < total; i++) {
      const row = Math.floor(i / cols);
      const col = i % cols;
      dots.push({ x: startX + col * spacingX, y: startY + row * spacingY });
    }
    return dots;
  };

  // Compute dot layout for step 1: arranged in rows of `divisor`
  const getArrangedDots = () => {
    const dots: { x: number; y: number; row: number }[] = [];
    const total = problem.total;
    const divisor = problem.divisor;
    const rows = Math.ceil(total / divisor);
    const spacingX = 40;
    const spacingY = 40;
    const startX = 360 - ((divisor - 1) * spacingX) / 2;
    const startY = 238 - ((rows - 1) * spacingY) / 2;
    for (let i = 0; i < total; i++) {
      const row = Math.floor(i / divisor);
      const col = i % divisor;
      dots.push({ x: startX + col * spacingX, y: startY + row * spacingY, row });
    }
    return dots;
  };

  const scatteredDots = getScatteredDots();
  const arrangedDots = getArrangedDots();

  const renderPeaches = () => {
    if (step === 0) {
      return scatteredDots.map((dot, i) => (
        <g key={`sc-${i}`}>
          <circle cx={dot.x} cy={dot.y} r={16} fill={PEACH_COLORS[i % PEACH_COLORS.length]} stroke="#E05070" strokeWidth="2" />
          <ellipse cx={dot.x + 2} cy={dot.y - 14} rx={4} ry={3} fill="#4CAF50" />
          <line x1={dot.x + 2} y1={dot.y - 17} x2={dot.x + 2} y2={dot.y - 14} stroke="#388E3C" strokeWidth="1.5" />
        </g>
      ));
    }

    if (step >= 1) {
      const rows = Math.ceil(problem.total / problem.divisor);
      return arrangedDots.map((dot, i) => {
        const rowColor = ROW_COLORS[dot.row % ROW_COLORS.length];
        const delay = animPhase === 1 ? dot.row * 0.2 : 0;
        return (
          <g key={`ar-${i}`} style={{ transition: `all 0.6s ease ${delay}s` }}>
            <circle cx={dot.x} cy={dot.y} r={14} fill={rowColor} stroke="#333" strokeWidth="1.5" opacity={animPhase === 1 ? 1 : 0.7} />
            <text x={dot.x} y={dot.y + 5} textAnchor="middle" fontSize="12" fill="#fff" fontWeight="bold">{i + 1}</text>
          </g>
        );
      });
    }
    return null;
  };

  const renderStep0 = () => (
    <g>
      {/* Title */}
      <rect x={200} y={30} width={320} height={50} rx={25} fill="#FFF3E0" stroke="#FF9800" strokeWidth="2" />
      <text x={360} y={62} textAnchor="middle" fontSize="28" fontWeight="bold" fill="#E65100">
        {problem.total} ÷ {problem.divisor} = ?
      </text>

      {/* Instruction */}
      <text x={360} y={120} textAnchor="middle" fontSize="18" fill="#555">
        一共有 {problem.total} 个桃子，每 {problem.divisor} 个分一组，能分几组？
      </text>

      {/* Draw peaches */}
      <text x={360} y={170} textAnchor="middle" fontSize="16" fill="#888">数一数有多少个桃子：</text>
      {renderPeaches()}

      {/* Hint */}
      <rect x={220} y={370} width={280} height={35} rx={17} fill="#E3F2FD" stroke="#2196F3" strokeWidth="1.5" />
      <text x={360} y={393} textAnchor="middle" fontSize="14" fill="#1565C0">
        点击「下一步」看看怎么求商吧！
      </text>
    </g>
  );

  const renderStep1 = () => {
    const rows = Math.ceil(problem.total / problem.divisor);
    return (
      <g>
        {/* Title with transformation */}
        <rect x={120} y={25} width={480} height={55} rx={27} fill="#E8F5E9" stroke="#4CAF50" strokeWidth="2" />
        <text x={360} y={50} textAnchor="middle" fontSize="16" fill="#2E7D32">
          变身乘法！把除法变成想乘法来求商
        </text>
        <text x={360} y={72} textAnchor="middle" fontSize="22" fontWeight="bold" fill="#1B5E20">
          {problem.divisor} × ( ? ) = {problem.total}
        </text>

        {/* Arrow */}
        <text x={360} y={105} textAnchor="middle" fontSize="14" fill="#666">
          把桃子按每行 {problem.divisor} 个排好，看看有几行？
        </text>

        {/* Row brackets and labels */}
        {Array.from({ length: rows }).map((_, rowIdx) => {
          const rowDots = arrangedDots.filter(d => d.row === rowIdx);
          if (rowDots.length === 0) return null;
          const minX = Math.min(...rowDots.map(d => d.x)) - 25;
          const maxX = Math.max(...rowDots.map(d => d.x)) + 25;
          const y = rowDots[0].y;
          return (
            <g key={`row-${rowIdx}`} opacity={animPhase === 1 ? 1 : 0}>
              <rect x={minX} y={y - 20} width={maxX - minX} height={40} rx={8} fill="none" stroke={ROW_COLORS[rowIdx % ROW_COLORS.length]} strokeWidth="2.5" strokeDasharray="4,3" />
              <text x={maxX + 30} y={y + 6} textAnchor="start" fontSize="14" fontWeight="bold" fill={ROW_COLORS[rowIdx % ROW_COLORS.length]}>
                第{rowIdx + 1}组
              </text>
            </g>
          );
        })}

        {renderPeaches()}

        {/* Result hint */}
        <rect x={200} y={370} width={320} height={35} rx={17} fill="#FFF9C4" stroke="#FBC02D" strokeWidth="1.5" />
        <text x={360} y={393} textAnchor="middle" fontSize="14" fill="#F57F17">
          有 {rows} 行！所以商是 {problem.quotient}，点击下一步看口诀！
        </text>
      </g>
    );
  };

  const renderStep2 = () => {
    const formulas = problem.special
      ? [
          `${problem.divisor} × ${problem.quotient} = ${problem.total}`,
          `${problem.total} ÷ ${problem.divisor} = ${problem.quotient}`,
        ]
      : [
          `${problem.divisor} × ${problem.quotient} = ${problem.total}`,
          `${problem.quotient} × ${problem.divisor} = ${problem.total}`,
          `${problem.total} ÷ ${problem.divisor} = ${problem.quotient}`,
          `${problem.total} ÷ ${problem.quotient} = ${problem.divisor}`,
        ];

    return (
      <g>
        {/* Mnemonic highlight */}
        <rect x={180} y={25} width={360} height={60} rx={30} fill="#FFEB3B" stroke="#F9A825" strokeWidth="3">
          {animPhase === 1 && (
            <animate attributeName="stroke-width" values="3;5;3" dur="1.5s" repeatCount="indefinite" />
          )}
        </rect>
        <text x={360} y={52} textAnchor="middle" fontSize="14" fill="#795548">乘法口诀</text>
        <text x={360} y={75} textAnchor="middle" fontSize="26" fontWeight="bold" fill="#D84315">
          {problem.mnemonic}
        </text>

        {/* Quotient answer */}
        <rect x={260} y={100} width={200} height={45} rx={22} fill="#C8E6C9" stroke="#388E3C" strokeWidth="2.5" />
        <text x={360} y={128} textAnchor="middle" fontSize="22" fontWeight="bold" fill="#1B5E20">
          {problem.total} ÷ {problem.divisor} = {problem.quotient}
        </text>

        {/* Sparkle effect */}
        {animPhase === 1 && (
          <>
            <circle cx={230} cy={110} r={4} fill="#FFD700">
              <animate attributeName="opacity" values="0;1;0" dur="1s" repeatCount="indefinite" />
            </circle>
            <circle cx={490} cy={110} r={4} fill="#FFD700">
              <animate attributeName="opacity" values="0;1;0" dur="1.2s" repeatCount="indefinite" />
            </circle>
            <circle cx={360} cy={95} r={3} fill="#FFD700">
              <animate attributeName="opacity" values="1;0;1" dur="0.8s" repeatCount="indefinite" />
            </circle>
          </>
        )}

        {/* Four formulas section */}
        <text x={360} y={175} textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">
          {problem.special ? '⚠️ 特殊口诀：乘数相同！' : '✨ 一句口诀写出四个算式：'}
        </text>

        {formulas.map((formula, i) => (
          <g key={`f-${i}`}>
            <rect x={180} y={195 + i * 42} width={360} height={36} rx={18} fill={i < 2 ? '#E3F2FD' : '#FFF3E0'} stroke={i < 2 ? '#1976D2' : '#F57C00'} strokeWidth="1.5" />
            <text x={360} y={218 + i * 42} textAnchor="middle" fontSize="18" fontWeight="bold" fill={i < 2 ? '#1565C0' : '#E65100'}>
              {formula}
            </text>
          </g>
        ))}

        {/* Special note */}
        {problem.special && (
          <g>
            <rect x={140} y={330} width={440} height={50} rx={12} fill="#FCE4EC" stroke="#E91E63" strokeWidth="2" />
            <text x={360} y={352} textAnchor="middle" fontSize="14" fill="#880E4F">
              因为两个乘数都是 {problem.divisor}，所以只能写出
            </text>
            <text x={360} y={372} textAnchor="middle" fontSize="14" fill="#880E4F">
              1道乘法算式和 1道除法算式（不是4道哦！）
            </text>
          </g>
        )}

        {!problem.special && (
          <rect x={200} y={375} width={320} height={30} rx={15} fill="#E8F5E9" stroke="#4CAF50" strokeWidth="1.5" />
        )}
        {!problem.special && (
          <text x={360} y={395} textAnchor="middle" fontSize="13" fill="#2E7D32">
            记住口诀，就能快速算出除法！
          </text>
        )}

        {problem.special && (
          <rect x={200} y={388} width={320} height={25} rx={12} fill="#FFF9C4" stroke="#FBC02D" strokeWidth="1.5" />
        )}
        {problem.special && (
          <text x={360} y={405} textAnchor="middle" fontSize="12" fill="#F57F17">
            多练习其他口诀，加油！
          </text>
        )}
      </g>
    );
  };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} style={{ marginRight: 8, color: '#FF9800' }} />
        <span style={{ fontWeight: 'bold', fontSize: 16 }}>用乘法口诀求商</span>
        <span style={{ marginLeft: 12, fontSize: 13, color: '#666' }}>二年级上册 · 2～6的口诀</span>
      </div>

      {/* Problem selection capsules */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '8px 0', justifyContent: 'center' }}>
        {PROBLEMS.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSelect(idx)}
            style={{
              padding: '8px 16px',
              borderRadius: 20,
              border: selectedIdx === idx ? '2px solid #FF5722' : '2px solid #ddd',
              background: selectedIdx === idx ? '#FFF3E0' : '#fff',
              cursor: 'pointer',
              fontWeight: selectedIdx === idx ? 'bold' : 'normal',
              fontSize: 15,
              color: selectedIdx === idx ? '#E64A19' : '#333',
              transition: 'all 0.2s',
            }}
          >
            {p.total} ÷ {p.divisor}
          </button>
        ))}
      </div>

      {/* Step indicator */}
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', padding: '4px 0', alignItems: 'center' }}>
        {['展示题目', '变身乘法', '召唤口诀'].map((label, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{
              width: 24, height: 24, borderRadius: '50%',
              background: step >= i ? '#4CAF50' : '#e0e0e0',
              color: step >= i ? '#fff' : '#999',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 12, fontWeight: 'bold',
            }}>
              {step > i ? <CheckCircle2 size={14} /> : i + 1}
            </div>
            <span style={{ fontSize: 13, color: step >= i ? '#2E7D32' : '#999' }}>{label}</span>
            {i < 2 && <ChevronRight size={14} color="#ccc" />}
          </div>
        ))}
      </div>

      {/* SVG Canvas */}
      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#FAFBFE', borderRadius: 12, border: '1px solid #e0e0e0' }}>
          {/* Background decoration */}
          <defs>
            <pattern id="dots-bg" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
              <circle cx="15" cy="15" r="1" fill="#e8e8e8" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="720" height="420" fill="url(#dots-bg)" rx="12" />

          {step === 0 && renderStep0()}
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
        </svg>
      </div>

      {/* Control buttons - directly below SVG */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', padding: '10px 0' }}>
        <button
          className={isPlaying ? styles.controlBtnActive : styles.controlBtn}
          onClick={handlePlay}
          style={{
            padding: '10px 20px',
            borderRadius: 20,
            border: 'none',
            background: isPlaying ? '#FF5722' : '#4CAF50',
            color: '#fff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 14,
            fontWeight: 'bold',
          }}
        >
          {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          {isPlaying ? '暂停' : step >= 2 ? '重播' : '播放'}
        </button>

        <button
          className={styles.controlBtn}
          onClick={handleNext}
          disabled={step >= 2}
          style={{
            padding: '10px 20px',
            borderRadius: 20,
            border: 'none',
            background: step >= 2 ? '#ccc' : '#2196F3',
            color: '#fff',
            cursor: step >= 2 ? 'default' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 14,
            fontWeight: 'bold',
          }}
        >
          <ChevronRight size={16} />
          下一步
        </button>

        <button
          className={styles.controlBtn}
          onClick={handleReset}
          style={{
            padding: '10px 20px',
            borderRadius: 20,
            border: 'none',
            background: '#757575',
            color: '#fff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 14,
            fontWeight: 'bold',
          }}
        >
          <RotateCcw size={16} />
          重置
        </button>
      </div>

      {/* Learning tip */}
      <div style={{ textAlign: 'center', padding: '8px 16px', fontSize: 13, color: '#666', background: '#f5f5f5', borderRadius: 8, margin: '0 20px' }}>
        💡 小提示：看到除法就想乘法口诀，找到对应的口诀就能算出答案啦！
      </div>
    </div>
  );
}