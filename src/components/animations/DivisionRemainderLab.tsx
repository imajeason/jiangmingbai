'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const PRESETS = [
  { label: '14 ÷ 4', total: 14, divisor: 4 },
  { label: '17 ÷ 5', total: 17, divisor: 5 },
  { label: '19 ÷ 6', total: 19, divisor: 6 },
  { label: '13 ÷ 3', total: 13, divisor: 3 },
];

function Strawberry({ cx, cy, scale = 1, color = '#e74c3c' }: { cx: number; cy: number; scale?: number; color?: string }) {
  const s = scale;
  return (
    <g transform={`translate(${cx},${cy}) scale(${s})`}>
      <path d="M0,-12 C6,-12 10,-6 10,0 C10,8 5,14 0,16 C-5,14 -10,8 -10,0 C-10,-6 -6,-12 0,-12Z" fill={color} stroke="#c0392b" strokeWidth="1" />
      <ellipse cx="-3" cy="-2" rx="1.2" ry="1.5" fill="#f9e04a" opacity="0.8" />
      <ellipse cx="3" cy="2" rx="1.2" ry="1.5" fill="#f9e04a" opacity="0.8" />
      <ellipse cx="-1" cy="6" rx="1.2" ry="1.5" fill="#f9e04a" opacity="0.8" />
      <ellipse cx="4" cy="-4" rx="1" ry="1.3" fill="#f9e04a" opacity="0.7" />
      <path d="M-2,-12 L0,-18 L2,-12" fill="#27ae60" stroke="#1e8449" strokeWidth="0.5" />
      <line x1="0" y1="-18" x2="0" y2="-14" stroke="#27ae60" strokeWidth="1.5" />
    </g>
  );
}

function Plate({ cx, cy, w = 80, h = 30 }: { cx: number; cy: number; w?: number; h?: number }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy + h / 2} rx={w / 2} ry={h / 2} fill="#fdebd0" stroke="#e67e22" strokeWidth="2.5" />
      <ellipse cx={cx} cy={cy + h / 2 - 3} rx={w / 2 - 8} ry={h / 2 - 5} fill="#fef9e7" stroke="#f0b27a" strokeWidth="1" />
    </g>
  );
}

export default function DivisionRemainderLab() {
  const [total, setTotal] = useState(14);
  const [divisor, setDivisor] = useState(4);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [challengeMode, setChallengeMode] = useState(false);

  const quotient = Math.floor(total / divisor);
  const remainder = total % divisor;
  const wrongQuotient = challengeMode ? quotient - 1 : quotient;
  const wrongRemainder = challengeMode ? total - (quotient - 1) * divisor : remainder;

  useEffect(() => {
    if (!playing) return;
    if (step >= 2) { setPlaying(false); return; }
    const t = setTimeout(() => setStep((s) => Math.min(s + 1, 2)), 1200);
    return () => clearTimeout(t);
  }, [playing, step]);

  const handlePlay = () => {
    if (step >= 2) { setStep(0); }
    setTimeout(() => setPlaying(true), 50);
  };

  const handleReset = () => { setPlaying(false); setStep(0); };
  const handleNext = () => { setPlaying(false); setStep((s) => Math.min(s + 1, 2)); };

  const applyPreset = (p: typeof PRESETS[0]) => {
    setTotal(p.total);
    setDivisor(p.divisor);
    setStep(0);
    setPlaying(false);
    setChallengeMode(false);
  };

  const activeQuotient = challengeMode ? wrongQuotient : quotient;
  const activeRemainder = challengeMode ? wrongRemainder : remainder;
  const showPlates = step >= 1;
  const showRemainder = step >= 2;

  const plateAreaY = 250;
  const strawberryStartX = 50;
  const strawberryY = 85;
  const spacing = 36;

  const platesPerRow = 6;
  const plateW = 96;
  const plateH = 34;
  const plateGapX = 12;
  const plateStartX = 42;

  const renderStrawberries = () => {
    const items: React.ReactNode[] = [];
    const platedCount = activeQuotient * divisor;
    for (let i = 0; i < total; i++) {
      let cx = strawberryStartX + (i % 10) * spacing;
      let cy = strawberryY + Math.floor(i / 10) * 42;

      if (showPlates) {
        if (i < platedCount) {
          const plateIdx = Math.floor(i / divisor);
          const posInPlate = i % divisor;
          const pcx = plateStartX + plateIdx * (plateW + plateGapX) + plateW / 2;
          const pcy = plateAreaY;
          const spread = divisor > 4 ? 16 : 20;
          cx = pcx - ((divisor - 1) * spread) / 2 + posInPlate * spread;
          cy = pcy - 2;
        } else {
          const remIdx = i - platedCount;
          cx = strawberryStartX + (remIdx % 8) * spacing;
          cy = strawberryY + Math.floor(remIdx / 8) * 38;
        }
      }

      let color = '#e74c3c';
      const scale = 0.85;
      if (showRemainder && i >= platedCount) {
        color = challengeMode ? '#f39c12' : '#e67e22';
      }

      items.push(<Strawberry key={i} cx={cx} cy={cy} scale={scale} color={color} />);
    }
    return items;
  };

  const renderPlates = () => {
    if (!showPlates) return null;
    const plates: React.ReactNode[] = [];
    const numPlates = activeQuotient;
    for (let i = 0; i < numPlates; i++) {
      const row = Math.floor(i / platesPerRow);
      const col = i % platesPerRow;
      const cx = plateStartX + col * (plateW + plateGapX) + plateW / 2;
      const cy = plateAreaY + row * 80;
      plates.push(<Plate key={`plate-${i}`} cx={cx} cy={cy} w={plateW} h={plateH} />);
    }
    return <g>{plates}</g>;
  };

  const renderRemainderHighlight = () => {
    if (!showRemainder) return null;
    const remCount = activeRemainder;
    const boxX = 40;
    const boxY = 140;
    const boxW = 300;

    if (challengeMode && wrongRemainder >= divisor) {
      const extraPlates = Math.floor(wrongRemainder / divisor);
      return (
        <g>
          <rect x={boxX} y={boxY} width={boxW} height={44} rx={10} fill="#fff3cd" stroke="#f39c12" strokeWidth="2.5" />
          <text x={boxX + boxW / 2} y={boxY + 27} textAnchor="middle" fontSize="15" fontWeight="bold" fill="#e74c3c">
            {'剩下 ' + remCount + ' 个！还能再分 ' + extraPlates + ' 盘'}
          </text>
        </g>
      );
    }

    return (
      <g>
        <rect x={boxX} y={boxY} width={boxW} height={44} rx={10} fill="#d5f5e3" stroke="#27ae60" strokeWidth="2.5" />
        <text x={boxX + boxW / 2} y={boxY + 27} textAnchor="middle" fontSize="15" fontWeight="bold" fill="#1e8449">
          {remCount === 0 ? '余数 0，刚好分完！' : '余数 ' + remCount + ' < 除数 ' + divisor + '，分完啦！'}
        </text>
      </g>
    );
  };

  const renderFormula = () => {
    if (!showRemainder) return null;
    const q = challengeMode ? wrongQuotient : quotient;
    const r = challengeMode ? wrongRemainder : remainder;
    const isCorrect = r < divisor;
    return (
      <g>
        <rect x={360} y={42} width={330} height={66} rx={12} fill={isCorrect ? '#d5f5e3' : '#fdebd0'} stroke={isCorrect ? '#27ae60' : '#e67e22'} strokeWidth="2.5" />
        <text x={525} y={70} textAnchor="middle" fontSize="20" fontWeight="bold" fill="#2c3e50">
          {total + ' ÷ ' + divisor + ' = ' + q + ' ... ' + r}
        </text>
        <text x={525} y={94} textAnchor="middle" fontSize="14" fontWeight="bold" fill={isCorrect ? '#27ae60' : '#e74c3c'}>
          {isCorrect ? '余数(' + r + ') < 除数(' + divisor + ') ✓ 正确！' : '余数(' + r + ') >= 除数(' + divisor + ') ✗ 错误！'}
        </text>
      </g>
    );
  };

  const renderChallengeExtra = () => {
    if (!challengeMode || !showRemainder) return null;
    if (wrongRemainder < divisor) return null;

    const extraCount = wrongRemainder - divisor * Math.floor(wrongRemainder / divisor);
    const newPlateIdx = activeQuotient;
    const row = Math.floor(newPlateIdx / platesPerRow);
    const col = newPlateIdx % platesPerRow;
    const pcx = plateStartX + col * (plateW + plateGapX) + plateW / 2;
    const pcy = plateAreaY + row * 80;

    return (
      <g>
        <rect x={pcx - plateW / 2 - 5} y={pcy - 20} width={plateW + 10} height={plateH + 40} rx={8} fill="none" stroke="#e74c3c" strokeWidth="3" strokeDasharray="6,3">
          <animate attributeName="stroke-dashoffset" values="0;9" dur="0.6s" repeatCount="indefinite" />
        </rect>
        <text x={pcx} y={pcy + plateH + 25} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#e74c3c">
          {'还能再装满这盘！'}
        </text>
      </g>
    );
  };

  const renderStepIndicator = () => {
    const labels = ['展示草莓', '分一盘', '看余数'];
    return (
      <g>
        {labels.map((label, i) => (
          <g key={i}>
            <circle cx={200 + i * 130} cy={400} r={12} fill={step >= i ? '#27ae60' : '#bdc3c7'} />
            <text x={200 + i * 130} y={405} textAnchor="middle" fontSize="11" fill="white" fontWeight="bold">{i}</text>
            <text x={200 + i * 130} y={425} textAnchor="middle" fontSize="12" fill="#2c3e50">{label}</text>
            {i < 2 && <line x1={212 + i * 130} y1={400} x2={318 + i * 130} y2={400} stroke={step > i ? '#27ae60' : '#bdc3c7'} strokeWidth="2" />}
          </g>
        ))}
      </g>
    );
  };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <span style={{ fontWeight: 'bold', fontSize: 16, color: '#2c3e50' }}>
          <Sparkles size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          {'有余数的除法实验室'}
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          {PRESETS.map((p) => (
            <button
              key={p.label}
              className={total === p.total && divisor === p.divisor ? styles.controlBtnActive : styles.controlBtn}
              onClick={() => applyPreset(p)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, padding: '8px 0', alignItems: 'center' }}>
        <label style={{ fontWeight: 600, color: '#2c3e50' }}>
          {'草莓总数: ' + total}
          <input
            type="range"
            min={7}
            max={20}
            value={total}
            onChange={(e) => { setTotal(Number(e.target.value)); handleReset(); }}
            style={{ marginLeft: 8, width: 140 }}
          />
        </label>
        <label style={{ fontWeight: 600, color: '#2c3e50' }}>
          {'除数(每盘几个): ' + divisor}
          <input
            type="range"
            min={3}
            max={6}
            value={divisor}
            onChange={(e) => { setDivisor(Number(e.target.value)); handleReset(); }}
            style={{ marginLeft: 8, width: 120 }}
          />
        </label>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 440" width="100%" height="100%" style={{ background: '#fafcff', borderRadius: 12 }}>
          {/* Title */}
          <text x={360} y={25} textAnchor="middle" fontSize="18" fontWeight="bold" fill="#2c3e50">
            {total + ' 个草莓，每 ' + divisor + ' 个放一盘'}
          </text>

          {/* Strawberries */}
          <g>{renderPlates()}</g>
          <g>{renderStrawberries()}</g>

          {/* Remainder highlight */}
          {renderRemainderHighlight()}

          {/* Challenge extra plate */}
          {renderChallengeExtra()}

          {/* Formula display */}
          {renderFormula()}

          {/* Step indicator */}
          {renderStepIndicator()}

          {/* Info box when step 0 */}
          {step === 0 && (
            <g>
              <rect x={380} y={140} width={300} height={80} rx={12} fill="#eaf2f8" stroke="#2980b9" strokeWidth="2" />
              <text x={530} y={170} textAnchor="middle" fontSize="15" fill="#2c3e50">
                {'一共有 ' + total + ' 个草莓'}
              </text>
              <text x={530} y={195} textAnchor="middle" fontSize="14" fill="#7f8c8d">
                {'每 ' + divisor + ' 个放一盘，能放几盘？'}
              </text>
              <text x={530} y={215} textAnchor="middle" fontSize="13" fill="#e67e22">
                {'点击「下一步」开始分一分！'}
              </text>
            </g>
          )}

          {/* Step 1 info */}
          {step === 1 && (
            <g>
              <rect x={380} y={140} width={300} height={80} rx={12} fill="#eaf2f8" stroke="#2980b9" strokeWidth="2" />
              <text x={530} y={170} textAnchor="middle" fontSize="15" fill="#2c3e50">
                {'已经分满了 ' + activeQuotient + ' 盘！'}
              </text>
              <text x={530} y={195} textAnchor="middle" fontSize="14" fill="#7f8c8d">
                {'每盘放了 ' + divisor + ' 个草莓'}
              </text>
              <text x={530} y={215} textAnchor="middle" fontSize="13" fill="#e67e22">
                {'点击「下一步」看看还剩几个？'}
              </text>
            </g>
          )}

          {/* Challenge mode banner */}
          {challengeMode && showRemainder && (
            <g>
              <rect x={380} y={240} width={310} height={50} rx={10} fill="#fdebd0" stroke="#e67e22" strokeWidth="2" />
              <text x={535} y={262} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#c0392b">
                {'易错提醒：余数必须比除数小！'}
              </text>
              <text x={535} y={280} textAnchor="middle" fontSize="12" fill="#e74c3c">
                {'如果余数 >= 除数，说明还能再分一盘！'}
              </text>
            </g>
          )}

          {/* Success banner */}
          {!challengeMode && showRemainder && (
            <g>
              <rect x={380} y={240} width={310} height={50} rx={10} fill="#d5f5e3" stroke="#27ae60" strokeWidth="2" />
              <text x={535} y={262} textAnchor="middle" fontSize="14" fontWeight="bold" fill="#1e8449">
                {total + ' ÷ ' + divisor + ' = ' + quotient + ' ... ' + remainder}
              </text>
              <text x={535} y={280} textAnchor="middle" fontSize="12" fill="#27ae60">
                {'余数(' + remainder + ') 比除数(' + divisor + ')小，正确！'}
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Controls below SVG */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '10px 0' }}>
        <button className={playing ? styles.controlBtnActive : styles.controlBtn} onClick={handlePlay}>
          {playing ? <Pause size={16} /> : <Play size={16} />}
          {'播放动画'}
        </button>
        <button className={styles.controlBtn} onClick={handleNext} disabled={step >= 2}>
          <ChevronRight size={16} />
          {'下一步'}
        </button>
        <button className={styles.controlBtn} onClick={handleReset}>
          <RotateCcw size={16} />
          {'重置'}
        </button>
        <button
          className={challengeMode ? styles.controlBtnActive : styles.controlBtn}
          onClick={() => { setChallengeMode(!challengeMode); handleReset(); }}
        >
          {'易错挑战：余数>=除数？'}
        </button>
      </div>

      {/* Challenge explanation */}
      {challengeMode && (
        <div style={{ padding: '8px 12px', background: '#fef9e7', borderRadius: 8, border: '2px solid #f39c12', marginTop: 4 }}>
          <p style={{ margin: 0, fontSize: 14, color: '#7d6608' }}>
            <CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            {'挑战模式：故意把商写小一点，看看剩下的草莓是不是还能再分一盘？如果能，说明商写小了！'}
          </p>
        </div>
      )}
    </div>
  );
}