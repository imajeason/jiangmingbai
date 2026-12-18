'use client';

import React, { useState, useCallback } from 'react';
import { Sparkles, RotateCcw, HelpCircle, CheckCircle2, Award } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const COLS = 6;
const ROWS = 5;

function generateChallenge(): { col: number; row: number } {
  return {
    col: Math.floor(Math.random() * COLS) + 1,
    row: Math.floor(Math.random() * ROWS) + 1,
  };
}

export default function OrderedPairLab() {
  const [col, setCol] = useState<number>(3);
  const [row, setRow] = useState<number>(2);
  const [challengeMode, setChallengeMode] = useState<boolean>(false);
  const [target, setTarget] = useState<{ col: number; row: number } | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [score, setScore] = useState<number>(0);
  const [totalAttempts, setTotalAttempts] = useState<number>(0);

  const isMirror = col !== row && row <= COLS && col <= ROWS;

  const startChallenge = useCallback(() => {
    const t = generateChallenge();
    setTarget(t);
    setChallengeMode(true);
    setFeedback(null);
    setCol(1);
    setRow(1);
  }, []);

  const handleSeatClick = useCallback(
    (c: number, r: number) => {
      if (challengeMode && target !== null) {
        setCol(c);
        setRow(r);
        if (c === target.col && r === target.row) {
          setFeedback('correct');
          setScore((s) => s + 1);
        } else {
          setFeedback('wrong');
        }
        setTotalAttempts((t2) => t2 + 1);
      } else {
        setCol(c);
        setRow(r);
      }
    },
    [challengeMode, target]
  );

  const handleReset = useCallback(() => {
    setChallengeMode(false);
    setTarget(null);
    setFeedback(null);
    setScore(0);
    setTotalAttempts(0);
    setCol(3);
    setRow(2);
  }, []);

  // SVG layout constants
  const gridLeft = 80;
  const gridTop = 50;
  const cellW = 90;
  const cellH = 72;
  const svgW = gridLeft + COLS * cellW + 40;
  const svgH = gridTop + ROWS * cellH + 60;

  // Seat position: row 1 is bottom, row ROWS is top (like a classroom)
  const seatX = (c: number) => gridLeft + (c - 1) * cellW + cellW / 2;
  const seatY = (r: number) => gridTop + (ROWS - r) * cellH + cellH / 2;

  return (
    <div className={styles.labContainer}>
      {/* Toolbar */}
      <div className={styles.labToolbar}>
        <div className={styles.labTitle}>
          <Sparkles size={18} color="#2563eb" />
          <span>有序数对实验室：用数对确定位置</span>
          <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: 'var(--radius-full)', background: '#dbeafe', color: '#1d4ed8', fontWeight: 600 }}>
            六年级上册 · 位置
          </span>
        </div>
        <div className={styles.labControls}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#b45309', background: '#fef3c7', padding: '4px 10px', borderRadius: 'var(--radius-full)' }}>
            核心：数对 (列, 行) 中顺序不同，位置就不同！
          </span>
        </div>
      </div>

      {/* Canvas */}
      <div className={styles.canvasWrapper} style={{ minHeight: '480px', padding: '16px' }}>
        <svg viewBox={`0 0 ${svgW} ${svgH}`} width="100%" height="420" style={{ maxWidth: `${svgW}px` }}>
          <defs>
            <linearGradient id="colBeam" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="rowBeam" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#22c55e" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* Title */}
          <text x={svgW / 2} y="28" textAnchor="middle" fontSize="16" fontWeight="900" fill="#0f172a">
            教室座位网格图 — 点击座位查看数对位置
          </text>

          {/* Column labels (bottom) */}
          {Array.from({ length: COLS }).map((_, i) => {
            const c = i + 1;
            return (
              <text key={`cl-${c}`} x={seatX(c)} y={gridTop + ROWS * cellH + 24} textAnchor="middle" fontSize="13" fontWeight="800" fill="#64748b">
                {`第${c}列`}
              </text>
            );
          })}

          {/* Row labels (left) */}
          {Array.from({ length: ROWS }).map((_, i) => {
            const r = i + 1;
            return (
              <text key={`rl-${r}`} x={gridLeft - 20} y={seatY(r) + 5} textAnchor="middle" fontSize="13" fontWeight="800" fill="#64748b">
                {`第${r}行`}
              </text>
            );
          })}

          {/* Podium */}
          <rect x={gridLeft - 10} y={gridTop + ROWS * cellH + 32} width={cellW * 2 + 20} height="18" rx="4" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
          <text x={gridLeft + cellW} y={gridTop + ROWS * cellH + 45} textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
            讲 台
          </text>

          {/* Column beam highlight */}
          <rect x={seatX(col) - cellW / 2 + 4} y={gridTop} width={cellW - 8} height={ROWS * cellH} rx="6" fill="url(#colBeam)" />

          {/* Row beam highlight */}
          <rect x={gridLeft} y={seatY(row) - cellH / 2 + 4} width={COLS * cellW} height={cellH - 8} rx="6" fill="url(#rowBeam)" />

          {/* Seats grid */}
          {Array.from({ length: ROWS }).map((_, ri) =>
            Array.from({ length: COLS }).map((_, ci) => {
              const c = ci + 1;
              const r = ri + 1;
              const cx = seatX(c);
              const cy = seatY(r);
              const isSelected = c === col && r === row;
              const isMirrorSeat = isMirror && c === row && r === col;
              const isTargetHighlight = challengeMode && target !== null && feedback === null && c === target.col && r === target.row && feedback === 'correct';

              return (
                <g key={`seat-${c}-${r}`} onClick={() => handleSeatClick(c, r)} style={{ cursor: 'pointer' }}>
                  {/* Desk */}
                  <rect
                    x={cx - 30}
                    y={cy - 22}
                    width="60"
                    height="44"
                    rx="8"
                    fill={isSelected ? '#3b82f6' : isMirrorSeat ? '#fff7ed' : '#ffffff'}
                    stroke={isSelected ? '#1d4ed8' : isMirrorSeat ? '#f97316' : '#cbd5e1'}
                    strokeWidth={isSelected ? 3 : isMirrorSeat ? 2.5 : 1.5}
                    strokeDasharray={isMirrorSeat && !isSelected ? '6 4' : 'none'}
                  />
                  {/* Avatar or icon */}
                  {isSelected ? (
                    <>
                      <circle cx={cx} cy={cy - 4} r="10" fill="#ffffff" opacity="0.9" />
                      <text x={cx} y={cy} textAnchor="middle" fontSize="10" fontWeight="800" fill="#1d4ed8">
                        我
                      </text>
                    </>
                  ) : (
                    <>
                      <circle cx={cx} cy={cy - 5} r="7" fill={isMirrorSeat ? '#fdba74' : '#e2e8f0'} />
                      <rect x={cx - 10} y={cy + 5} width="20" height="10" rx="3" fill={isMirrorSeat ? '#fdba74' : '#e2e8f0'} />
                    </>
                  )}
                  {/* Position label */}
                  <text x={cx} y={cy + 30} textAnchor="middle" fontSize="9" fontWeight="600" fill={isSelected ? '#1d4ed8' : isMirrorSeat ? '#ea580c' : '#94a3b8'}>
                    ({c},{r})
                  </text>
                </g>
              );
            })
          )}

          {/* Mirror comparison box */}
          {isMirror && (
            <g>
              <rect x={svgW - 260} y={gridTop} width="240" height="80" rx="10" fill="#fff7ed" stroke="#f97316" strokeWidth="2.5" />
              <text x={svgW - 140} y={gridTop + 28} textAnchor="middle" fontSize="16" fontWeight="900" fill="#ea580c" fontFamily="var(--font-mono)">
                {`(${col}, ${row}) \u2260 (${row}, ${col})`}
              </text>
              <text x={svgW - 140} y={gridTop + 50} textAnchor="middle" fontSize="11" fontWeight="700" fill="#9a3412">
                {`蓝框座位(${col},${row}) \u2260 橙虚线框(${row},${col})`}
              </text>
              <text x={svgW - 140} y={gridTop + 68} textAnchor="middle" fontSize="11" fontWeight="700" fill="#9a3412">
                顺序不同，位置就不同！
              </text>
            </g>
          )}

          {/* Challenge panel */}
          {challengeMode && target !== null && (
            <g>
              <rect x={svgW - 260} y={gridTop + 100} width="240" height="90" rx="10" fill="#f0fdf4" stroke="#22c55e" strokeWidth="2" />
              <text x={svgW - 140} y={gridTop + 125} textAnchor="middle" fontSize="13" fontWeight="900" fill="#15803d">
                挑战题目：
              </text>
              <text x={svgW - 140} y={gridTop + 148} textAnchor="middle" fontSize="16" fontWeight="900" fill="#0f172a" fontFamily="var(--font-mono)">
                {`请找出坐在 (${target.col}, ${target.row}) 的同学`}
              </text>
              {feedback === 'correct' && (
                <text x={svgW - 140} y={gridTop + 175} textAnchor="middle" fontSize="13" fontWeight="800" fill="#16a34a">
                  {'\u2705'} 答对了！太棒了！
                </text>
              )}
              {feedback === 'wrong' && (
                <text x={svgW - 140} y={gridTop + 175} textAnchor="middle" fontSize="13" fontWeight="800" fill="#dc2626">
                  {'\u274C'} 不对哦！正确答案是 ({target.col},{target.row})
                </text>
              )}
            </g>
          )}

          {/* Score display */}
          {challengeMode && (
            <g>
              <rect x={svgW - 260} y={gridTop + 210} width="240" height="36" rx="8" fill="#fefce8" stroke="#eab308" strokeWidth="1.5" />
              <text x={svgW - 140} y={gridTop + 233} textAnchor="middle" fontSize="13" fontWeight="800" fill="#a16207">
                {`得分：${score} / ${totalAttempts}`}
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Controls */}
      <div className={styles.sliderPanel}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {/* Sliders */}
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            <div className={styles.sliderGroup}>
              <label className={styles.sliderLabel}>列 (col)</label>
              <input
                className={styles.sliderInput}
                type="range"
                min={1}
                max={COLS}
                value={col}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setCol(Number(e.target.value));
                  if (challengeMode) setFeedback(null);
                }}
              />
              <span className={styles.sliderValue}>{col}</span>
            </div>
            <div className={styles.sliderGroup}>
              <label className={styles.sliderLabel}>行 (row)</label>
              <input
                className={styles.sliderInput}
                type="range"
                min={1}
                max={ROWS}
                value={row}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setRow(Number(e.target.value));
                  if (challengeMode) setFeedback(null);
                }}
              />
              <span className={styles.sliderValue}>{row}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#1d4ed8', fontFamily: 'var(--font-mono)' }}>
                {`当前数对：(${col}, ${row})`}
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
            {!challengeMode ? (
              <button
                className="btn btn-primary"
                onClick={startChallenge}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                <HelpCircle size={15} />
                <span>考考你：点座位挑战</span>
              </button>
            ) : (
              <button
                className="btn btn-primary"
                onClick={startChallenge}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                <HelpCircle size={15} />
                <span>下一题</span>
              </button>
            )}

            <button
              className="btn btn-secondary"
              onClick={handleReset}
              style={{ padding: '8px 12px', fontSize: '0.85rem' }}
              title="重置"
            >
              <RotateCcw size={14} />
              <span>重置</span>
            </button>

            {challengeMode && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Award size={16} color="#eab308" />
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#92400e' }}>
                  {`正确率：${totalAttempts > 0 ? Math.round((score / totalAttempts) * 100) : 0}%`}
                </span>
              </div>
            )}

            {feedback === 'correct' && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.82rem', fontWeight: 700, color: '#16a34a' }}>
                <CheckCircle2 size={15} />
                <span>回答正确！</span>
              </span>
            )}
          </div>

          {/* Educational tip */}
          <div style={{ fontSize: '0.78rem', color: '#64748b', lineHeight: 1.5 }}>
            <strong>知识点：</strong>用有序数对 (列, 行) 表示位置时，第一个数表示「第几列」，第二个数表示「第几行」。交换两个数的顺序，就会指向不同的位置。例如 (2,3) 和 (3,2) 是不同的座位！
          </div>
        </div>
      </div>
    </div>
  );
}