'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface PresetProblem {
  num1: number;
  num2: number;
}

const PRESETS: PresetProblem[] = [
  { num1: 445, num2: 298 },
  { num1: 298, num2: 405 },
  { num1: 367, num2: 254 },
  { num1: 523, num2: 142 },
];

const COL_X = [280, 370, 460];
const ROW_Y = [130, 195, 260];
const LINE_Y = 295;
const RESULT_Y = 345;
const CARRY_Y = 95;

function getDigits(n: number): number[] {
  return [Math.floor(n / 100), Math.floor((n % 100) / 10), n % 10];
}

export default function ThreeDigitAddLab() {
  const [problemIndex, setProblemIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const problem = PRESETS[problemIndex];
  const d1 = getDigits(problem.num1);
  const d2 = getDigits(problem.num2);
  const sum = problem.num1 + problem.num2;
  const resultDigits = getDigits(sum);

  const c0 = d1[2] + d2[2];
  const carryToTens = c0 >= 10 ? 1 : 0;
  const onesResult = c0 % 10;

  const c1 = d1[1] + d2[1] + carryToTens;
  const carryToHundreds = c1 >= 10 ? 1 : 0;
  const tensResult = c1 % 10;

  const c2 = d1[0] + d2[0] + carryToHundreds;
  const hundredsResult = c2;

  useEffect(() => {
    if (!isPlaying) return;
    if (step >= 3) { setIsPlaying(false); return; }
    const timer = setTimeout(() => setStep((s) => Math.min(s + 1, 3)), 1800);
    return () => clearTimeout(timer);
  }, [isPlaying, step]);

  const handleSelectProblem = (idx: number) => {
    setProblemIndex(idx);
    setStep(0);
    setIsPlaying(false);
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleReset = () => {
    setStep(0);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (step >= 3) { setStep(0); setIsPlaying(true); }
    else setIsPlaying(!isPlaying);
  };

  const colColors = ['#FF6B6B', '#4ECDC4', '#45B7D1'];
  const colLabels = ['百位', '十位', '个位'];

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#FFD700" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#333' }}>
          三位数笔算加法 — 连续进位演示
        </span>
      </div>

      {/* Preset capsules */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        {PRESETS.map((p, idx) => (
          <button
            key={idx}
            className={idx === problemIndex ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => handleSelectProblem(idx)}
            style={{ fontSize: 14 }}
          >
            {p.num1} + {p.num2}
          </button>
        ))}
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ background: '#FAFFFE', borderRadius: 12, border: '2px solid #E0E0E0' }}>
          {/* Title */}
          <text x={360} y={35} textAnchor="middle" fontSize={18} fontWeight="bold" fill="#333">
            {'竖式计算：'}{problem.num1} + {problem.num2} = ?
          </text>

          {/* Column headers */}
          {COL_X.map((x, i) => (
            <g key={`header-${i}`}>
              <rect x={x - 35} y={50} width={70} height={28} rx={14} fill={colColors[i]} opacity={0.85} />
              <text x={x} y={69} textAnchor="middle" fontSize={14} fontWeight="bold" fill="#FFF">
                {colLabels[i]}
              </text>
            </g>
          ))}

          {/* Carry row */}
          {step >= 1 && carryToTens === 1 && (
            <g>
              <rect x={COL_X[1] - 15} y={CARRY_Y - 15} width={30} height={26} rx={4} fill="#FFEB3B" stroke="#F44336" strokeWidth={2} />
              <text x={COL_X[1]} y={CARRY_Y + 3} textAnchor="middle" fontSize={18} fontWeight="bold" fill="#D32F2F">
                {carryToTens}
              </text>
            </g>
          )}
          {step >= 2 && carryToHundreds === 1 && (
            <g>
              <rect x={COL_X[0] - 15} y={CARRY_Y - 15} width={30} height={26} rx={4} fill="#FFEB3B" stroke="#F44336" strokeWidth={2} />
              <text x={COL_X[0]} y={CARRY_Y + 3} textAnchor="middle" fontSize={18} fontWeight="bold" fill="#D32F2F">
                {carryToHundreds}
              </text>
            </g>
          )}

          {/* First number */}
          {d1.map((digit, i) => (
            <text key={`n1-${i}`} x={COL_X[i]} y={ROW_Y[0]} textAnchor="middle" fontSize={32} fontWeight="bold" fill="#1565C0">
              {digit}
            </text>
          ))}

          {/* Plus sign */}
          <text x={200} y={ROW_Y[1] - 5} textAnchor="middle" fontSize={30} fontWeight="bold" fill="#333">+</text>

          {/* Second number */}
          {d2.map((digit, i) => (
            <text key={`n2-${i}`} x={COL_X[i]} y={ROW_Y[1]} textAnchor="middle" fontSize={32} fontWeight="bold" fill="#2E7D32">
              {digit}
            </text>
          ))}

          {/* Horizontal line */}
          <line x1={230} y1={LINE_Y} x2={510} y2={LINE_Y} stroke="#333" strokeWidth={3} />

          {/* Result digits - shown progressively */}
          {step >= 1 && (
            <text x={COL_X[2]} y={RESULT_Y} textAnchor="middle" fontSize={32} fontWeight="bold" fill="#E65100">
              {onesResult}
            </text>
          )}
          {step >= 2 && (
            <text x={COL_X[1]} y={RESULT_Y} textAnchor="middle" fontSize={32} fontWeight="bold" fill="#E65100">
              {tensResult}
            </text>
          )}
          {step >= 3 && (
            <text x={COL_X[0]} y={RESULT_Y} textAnchor="middle" fontSize={32} fontWeight="bold" fill="#E65100">
              {hundredsResult}
            </text>
          )}

          {/* Step explanations */}
          {step === 0 && (
            <g>
              <rect x={540} y={120} width={160} height={80} rx={10} fill="#E3F2FD" stroke="#1976D2" strokeWidth={1.5} />
              <text x={620} y={148} textAnchor="middle" fontSize={13} fill="#1565C0">数位对齐！</text>
              <text x={620} y={170} textAnchor="middle" fontSize={12} fill="#333">个位对个位</text>
              <text x={620} y={190} textAnchor="middle" fontSize={12} fill="#333">十位对十位</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <rect x={540} y={120} width={165} height={100} rx={10} fill="#FFF3E0" stroke="#F57C00" strokeWidth={1.5} />
              <text x={622} y={145} textAnchor="middle" fontSize={13} fontWeight="bold" fill="#E65100">个位计算：</text>
              <text x={622} y={168} textAnchor="middle" fontSize={13} fill="#333">{d1[2]} + {d2[2]} = {c0}</text>
              {carryToTens === 1 ? (
                <>
                  <text x={622} y={190} textAnchor="middle" fontSize={12} fill="#D32F2F">满十向十位进1！</text>
                  <text x={622} y={208} textAnchor="middle" fontSize={12} fill="#333">个位写{onesResult}</text>
                </>
              ) : (
                <text x={622} y={195} textAnchor="middle" fontSize={12} fill="#388E3C">不满十，直接写{onesResult}</text>
              )}
            </g>
          )}

          {step === 2 && (
            <g>
              <rect x={540} y={120} width={165} height={110} rx={10} fill="#FFF3E0" stroke="#F57C00" strokeWidth={1.5} />
              <text x={622} y={145} textAnchor="middle" fontSize={13} fontWeight="bold" fill="#E65100">十位计算：</text>
              <text x={622} y={168} textAnchor="middle" fontSize={13} fill="#333">{d1[1]} + {d2[1]}{carryToTens === 1 ? ' + 1(进位)' : ''}</text>
              <text x={622} y={190} textAnchor="middle" fontSize={13} fill="#333">= {c1}</text>
              {carryToHundreds === 1 ? (
                <>
                  <text x={622} y={212} textAnchor="middle" fontSize={12} fill="#D32F2F">满十向百位进1！</text>
                  <text x={622} y={228} textAnchor="middle" fontSize={12} fill="#333">十位写{tensResult}</text>
                </>
              ) : (
                <text x={622} y={215} textAnchor="middle" fontSize={12} fill="#388E3C">十位写{tensResult}</text>
              )}
            </g>
          )}

          {step === 3 && (
            <g>
              <rect x={540} y={110} width={165} height={120} rx={10} fill="#E8F5E9" stroke="#388E3C" strokeWidth={1.5} />
              <text x={622} y={135} textAnchor="middle" fontSize={13} fontWeight="bold" fill="#2E7D32">百位计算：</text>
              <text x={622} y={158} textAnchor="middle" fontSize={13} fill="#333">{d1[0]} + {d2[0]}{carryToHundreds === 1 ? ' + 1(进位)' : ''}</text>
              <text x={622} y={180} textAnchor="middle" fontSize={13} fill="#333">= {c2}</text>
              <text x={622} y={205} textAnchor="middle" fontSize={14} fontWeight="bold" fill="#E65100">
                结果：{sum}
              </text>
              <text x={622} y={225} textAnchor="middle" fontSize={11} fill="#666">
                {'验算：'}{problem.num2} + {problem.num1} = {sum} ✓
              </text>
            </g>
          )}

          {/* Verification area at bottom */}
          {step === 3 && (
            <g>
              <rect x={50} y={360} width={280} height={45} rx={8} fill="#E8F5E9" stroke="#4CAF50" strokeWidth={1.5} />
              <CheckCircle2 x={60} y={370} size={24} color="#4CAF50" />
              <text x={95} y={387} fontSize={14} fill="#2E7D32">
                {'验算：'}{problem.num2} + {problem.num1} = {sum} ✓ 正确！
              </text>
            </g>
          )}

          {/* Highlight active column */}
          {step === 1 && (
            <rect x={COL_X[2] - 30} y={ROW_Y[0] - 30} width={60} height={RESULT_Y - ROW_Y[0] + 50} rx={8} fill="none" stroke="#FF9800" strokeWidth={2.5} strokeDasharray="6,3" />
          )}
          {step === 2 && (
            <rect x={COL_X[1] - 30} y={CARRY_Y - 20} width={60} height={RESULT_Y - CARRY_Y + 40} rx={8} fill="none" stroke="#FF9800" strokeWidth={2.5} strokeDasharray="6,3" />
          )}
          {step === 3 && (
            <rect x={COL_X[0] - 30} y={CARRY_Y - 20} width={60} height={RESULT_Y - CARRY_Y + 40} rx={8} fill="none" stroke="#FF9800" strokeWidth={2.5} strokeDasharray="6,3" />
          )}
        </svg>

        {/* Control buttons below SVG */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          <button
            className={isPlaying ? styles.controlBtnActive : styles.controlBtn}
            onClick={togglePlay}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            {isPlaying ? '暂停' : '播放'}
          </button>
          <button
            className={styles.controlBtn}
            onClick={handleNext}
            disabled={step >= 3}
          >
            <ChevronRight size={16} />
            下一步
          </button>
          <button
            className={styles.controlBtn}
            onClick={handleReset}
          >
            <RotateCcw size={16} />
            重置
          </button>
        </div>

        {/* Step indicator */}
        <div style={{ marginTop: 8, display: 'flex', gap: 6, alignItems: 'center' }}>
          {[0, 1, 2, 3].map((s) => (
            <div
              key={s}
              style={{
                width: 12, height: 12, borderRadius: '50%',
                background: s <= step ? '#4CAF50' : '#E0E0E0',
                transition: 'background 0.3s',
              }}
            />
          ))}
          <span style={{ fontSize: 13, color: '#666', marginLeft: 8 }}>
            {step === 0 && '第0步：对齐数位'}
            {step === 1 && '第1步：算个位'}
            {step === 2 && '第2步：算十位（加进位）'}
            {step === 3 && '第3步：算百位，完成！'}
          </span>
        </div>
      </div>
    </div>
  );
}