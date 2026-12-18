'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Sparkles, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type DemoMode = 'ms' | 'mh';
type SpeedLevel = 1 | 10 | 60;

const CX = 195, CY = 210, CR = 148;

function polarToXY(angleDeg: number, radius: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: CX + radius * Math.cos(rad), y: CY + radius * Math.sin(rad) };
}

function getHandEnd(angleDeg: number, len: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: CX + len * Math.cos(rad), y: CY + len * Math.sin(rad) };
}

export default function TimeUnitsHMSLab() {
  const [mode, setMode] = useState<DemoMode>('ms');
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<SpeedLevel>(10);
  const [elapsed, setElapsed] = useState(0);
  const [showComplete, setShowComplete] = useState(false);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    if (!playing) return;
    lastTimeRef.current = performance.now();
    const tick = (now: number) => {
      const dt = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;
      setElapsed(prev => {
        const next = prev + dt * speed;
        if (next >= 60) { setShowComplete(true); return 60; }
        return next;
      });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [playing, speed]);

  useEffect(() => { if (elapsed >= 60) setPlaying(false); }, [elapsed]);

  const reset = () => { setElapsed(0); setShowComplete(false); setPlaying(false); };
  const switchMode = (m: DemoMode) => { setMode(m); reset(); };
  const switchSpeed = (s: SpeedLevel) => { setSpeed(s); };

  const secAngle = mode === 'ms' ? elapsed * 6 : 0;
  const minAngle = mode === 'mh' ? elapsed * 6 : (elapsed / 60) * 6;
  const baseHourAngle = 90;
  const hourAngle = mode === 'mh' ? baseHourAngle + (elapsed / 60) * 30 : baseHourAngle;

  const totalSecs = Math.floor(elapsed);
  const dispMin = Math.floor(totalSecs / 60);
  const dispSec = totalSecs % 60;
  const pad2 = (n: number) => String(n).padStart(2, '0');
  const digitalText = mode === 'ms'
    ? `${pad2(dispMin)}:${pad2(dispSec)}`
    : `${pad2(3 + dispMin)}:${pad2(dispSec)}`;

  const minuteMarks: React.ReactNode[] = [];
  for (let i = 0; i < 60; i++) {
    const ang = i * 6;
    const isHr = i % 5 === 0;
    const r1 = CR - (isHr ? 2 : 4);
    const r2 = CR + 2;
    const p1 = polarToXY(ang, r1);
    const p2 = polarToXY(ang, r2);
    minuteMarks.push(
      <line key={`m${i}`} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
        stroke={isHr ? '#374151' : '#9CA3AF'} strokeWidth={isHr ? 2.8 : 1} />
    );
  }

  const numberLabels: React.ReactNode[] = [];
  for (let n = 1; n <= 12; n++) {
    const p = polarToXY(n * 30, CR - 24);
    numberLabels.push(
      <text key={`n${n}`} x={p.x} y={p.y + 6} textAnchor="middle"
        fontSize="18" fontWeight="bold" fill="#1E293B">{n}</text>
    );
  }

  const secEnd = getHandEnd(secAngle, CR - 20);
  const minEnd = getHandEnd(minAngle, CR - 50);
  const hrEnd = getHandEnd(hourAngle, CR - 80);

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} color="#F59E0B" />
        <span style={{ fontWeight: 700, fontSize: 16 }}>时分秒的进率 — 互动实验室</span>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" style={{ display: 'block' }}>
          {/* Background */}
          <rect x="0" y="0" width="720" height="420" fill="#F8FAFC" rx="12" />

          {/* === CLOCK FACE (left) === */}
          <circle cx={CX} cy={CY} r={CR + 8} fill="#E0E7FF" stroke="#6366F1" strokeWidth="3" />
          <circle cx={CX} cy={CY} r={CR} fill="#FFFFFF" stroke="#4338CA" strokeWidth="2.5" />
          {minuteMarks}
          {numberLabels}

          {/* Hour hand */}
          <line x1={CX} y1={CY} x2={hrEnd.x} y2={hrEnd.y}
            stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          {/* Minute hand (highlighted in mh mode) */}
          <line x1={CX} y1={CY} x2={minEnd.x} y2={minEnd.y}
            stroke={mode === 'mh' ? '#2563EB' : '#475569'} strokeWidth="4" strokeLinecap="round" />
          {/* Second hand (red, highlighted in ms mode) */}
          <line x1={CX} y1={CY} x2={secEnd.x} y2={secEnd.y}
            stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
          {/* Center dot */}
          <circle cx={CX} cy={CY} r="5" fill="#1E293B" />

          {/* Mode label on clock */}
          <text x={CX} y={CY + CR + 30} textAnchor="middle" fontSize="14" fontWeight="bold" fill="#4338CA">
            {mode === 'ms' ? '演示：秒针走1圈 → 分针走1格' : '演示：分针走1圈 → 时针走1格'}
          </text>

          {/* Highlight ring when complete */}
          {showComplete && (
            <circle cx={CX} cy={CY} r={CR + 14} fill="none" stroke="#F59E0B" strokeWidth="4" opacity="0.8">
              <animate attributeName="r" from={`${CR + 8}`} to={`${CR + 20}`} dur="0.6s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.9;0.3;0.9" dur="1s" repeatCount="indefinite" />
            </circle>
          )}

          {/* === RIGHT PANEL === */}
          {/* Digital clock display */}
          <rect x="420" y="25" width="280" height="70" rx="12" fill="#1E293B" />
          <text x="560" y="70" textAnchor="middle" fontSize="36" fontFamily="monospace" fill="#4ADE80">
            {digitalText}
          </text>
          <text x="560" y="105" textAnchor="middle" fontSize="13" fill="#94A3B8">电子表读数</text>

          {/* Conversion card */}
          <rect x="420" y="120" width="280" height="160" rx="10" fill="#EEF2FF" stroke="#818CF8" strokeWidth="2" />
          <text x="560" y="148" textAnchor="middle" fontSize="15" fontWeight="bold" fill="#3730A3">
            进率换算卡
          </text>

          {mode === 'ms' ? (
            <>
              <text x="560" y="178" textAnchor="middle" fontSize="14" fill="#1E293B">
                秒针走 1 圈 = 60 秒
              </text>
              <text x="560" y="200" textAnchor="middle" fontSize="14" fill="#1E293B">
                分针走 1 小格 = 1 分
              </text>
              <rect x="445" y="212" width="230" height="30" rx="6" fill="#DBEAFE" />
              <text x="560" y="233" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#1D4ED8">
                1分 = 60秒
              </text>
              <text x="560" y="265" textAnchor="middle" fontSize="13" fill="#DC2626" fontWeight="bold">
                {'⚠ 60进制，不是100进制！'}
              </text>
            </>
          ) : (
            <>
              <text x="560" y="178" textAnchor="middle" fontSize="14" fill="#1E293B">
                分针走 1 圈 = 60 分
              </text>
              <text x="560" y="200" textAnchor="middle" fontSize="14" fill="#1E293B">
                时针走 1 大格 = 1 时
              </text>
              <rect x="445" y="212" width="230" height="30" rx="6" fill="#DBEAFE" />
              <text x="560" y="233" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#1D4ED8">
                1时 = 60分
              </text>
              <text x="560" y="265" textAnchor="middle" fontSize="13" fill="#DC2626" fontWeight="bold">
                {'⚠ 60进制，不是100进制！'}
              </text>
            </>
          )}

          {/* Example calculation card */}
          <rect x="420" y="295" width="280" height="100" rx="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
          <text x="560" y="320" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#92400E">
            举例换算
          </text>
          {mode === 'ms' ? (
            <>
              <text x="560" y="348" textAnchor="middle" fontSize="14" fill="#78350F">
                {'1分30秒 = 60秒 + 30秒'}
              </text>
              <text x="560" y="372" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#B45309">
                {'= 90秒（不是130秒！）'}
              </text>
            </>
          ) : (
            <>
              <text x="560" y="348" textAnchor="middle" fontSize="14" fill="#78350F">
                {'1时30分 = 60分 + 30分'}
              </text>
              <text x="560" y="372" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#B45309">
                {'= 90分（不是130分！）'}
              </text>
            </>
          )}

          {/* Completion banner */}
          {showComplete && (
            <g>
              <rect x="420" y="400" width="280" height="0" fill="none" />
            </g>
          )}
        </svg>

        {/* === CONTROLS BELOW SVG === */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '10px 0', justifyContent: 'center' }}>
          {/* Mode buttons */}
          <button
            className={mode === 'ms' ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => switchMode('ms')}
          >
            1分 = 60秒
          </button>
          <button
            className={mode === 'mh' ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => switchMode('mh')}
          >
            1时 = 60分
          </button>

          {/* Play / Pause */}
          <button
            className={playing ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => { if (elapsed >= 60) reset(); setPlaying(!playing); }}
          >
            {playing ? <><Pause size={16} /> 暂停</> : <><Play size={16} /> 播放</>}
          </button>

          {/* Reset */}
          <button className={styles.controlBtn} onClick={reset}>
            <RotateCcw size={16} /> 重置
          </button>

          {/* Speed buttons */}
          {([1, 10, 60] as SpeedLevel[]).map(s => (
            <button
              key={s}
              className={speed === s ? styles.controlBtnActive : styles.controlBtn}
              onClick={() => switchSpeed(s)}
            >
              {s}x
            </button>
          ))}
        </div>

        {/* Completion message */}
        {showComplete && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px',
            background: '#D1FAE5', borderRadius: 10, border: '2px solid #10B981', marginTop: 4
          }}>
            <CheckCircle2 size={22} color="#059669" />
            <span style={{ fontWeight: 700, fontSize: 15, color: '#065F46' }}>
              {mode === 'ms'
                ? '秒针走1圈(60秒) = 分针走1小格(1分)！'
                : '分针走1圈(60分) = 时针走1大格(1时)！'}
            </span>
          </div>
        )}

        {/* Progress bar */}
        <div style={{ width: '100%', height: 8, background: '#E5E7EB', borderRadius: 4, marginTop: 8 }}>
          <div style={{
            width: `${(elapsed / 60) * 100}%`, height: '100%',
            background: showComplete ? '#10B981' : '#6366F1',
            borderRadius: 4, transition: 'width 0.1s linear'
          }} />
        </div>
      </div>
    </div>
  );
}