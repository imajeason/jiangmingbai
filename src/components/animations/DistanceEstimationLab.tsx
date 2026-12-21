'use client';

import React, { useState } from 'react';
import { Sparkles, Footprints, Clock, Ruler } from 'lucide-react';
import styles from '@/styles/animations.module.css';

type Mode = 'step' | 'time' | 'reference';

export default function DistanceEstimationLab() {
  const [mode, setMode] = useState<Mode>('step');
  const [stepLength, setStepLength] = useState(50);
  const [stepCount, setStepCount] = useState(200);
  const [timeMode, setTimeMode] = useState<'walk' | 'bike' | 'bus'>('walk');
  const [minutes, setMinutes] = useState(15);
  const [refCount, setRefCount] = useState(3);

  const calcDistance = (): number => {
    if (mode === 'step') return (stepLength / 100) * stepCount;
    if (mode === 'time') {
      const speeds = { walk: 70, bike: 200, bus: 500 };
      return speeds[timeMode] * minutes;
    }
    return refCount * 100;
  };

  const distance = calcDistance();
  const displayDist = distance >= 1000 ? `${(distance / 1000).toFixed(2)} 千米` : `${Math.round(distance)} 米`;
  const trackLaps = (distance / 400).toFixed(1);

  const modeButtons: { key: Mode; label: string; icon: React.ReactNode }[] = [
    { key: 'step', label: '步测法', icon: <Footprints size={16} /> },
    { key: 'time', label: '时间法', icon: <Clock size={16} /> },
    { key: 'reference', label: '参照物法', icon: <Ruler size={16} /> },
  ];

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 640, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>估测距离实验室</span>
      </div>

      {/* Mode Switcher */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        {modeButtons.map((btn) => (
          <button
            key={btn.key}
            onClick={() => setMode(btn.key)}
            style={{
              flex: 1,
              padding: '8px 0',
              borderRadius: 8,
              border: mode === btn.key ? '2px solid #2563eb' : '1px solid #cbd5e1',
              background: mode === btn.key ? '#dbeafe' : '#f8fafc',
              color: mode === btn.key ? '#1d4ed8' : '#475569',
              fontWeight: 600,
              fontSize: 13,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
            }}
          >
            {btn.icon} {btn.label}
          </button>
        ))}
      </div>

      {/* Controls */}
      <div style={{ background: '#f1f5f9', borderRadius: 10, padding: 14, marginBottom: 14 }}>
        {mode === 'step' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <label style={{ fontSize: 13, color: '#334155', fontWeight: 600 }}>
              步长：{stepLength} cm
              <input
                type="range" min={40} max={70} value={stepLength}
                onChange={(e) => setStepLength(+e.target.value)}
                style={{ width: '100%', marginTop: 4 }}
              />
            </label>
            <label style={{ fontSize: 13, color: '#334155', fontWeight: 600 }}>
              步数：{stepCount} 步
              <input
                type="range" min={20} max={500} value={stepCount}
                onChange={(e) => setStepCount(+e.target.value)}
                style={{ width: '100%', marginTop: 4 }}
              />
            </label>
          </div>
        )}
        {mode === 'time' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', gap: 6 }}>
              {(['walk', 'bike', 'bus'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTimeMode(t)}
                  style={{
                    flex: 1, padding: '6px 0', borderRadius: 6, fontSize: 12, fontWeight: 600,
                    border: timeMode === t ? '2px solid #2563eb' : '1px solid #cbd5e1',
                    background: timeMode === t ? '#dbeafe' : '#fff',
                    color: timeMode === t ? '#1d4ed8' : '#475569', cursor: 'pointer',
                  }}
                >
                  {t === 'walk' ? '🚶步行' : t === 'bike' ? '🚲骑车' : '🚌公交'}
                </button>
              ))}
            </div>
            <label style={{ fontSize: 13, color: '#334155', fontWeight: 600 }}>
              耗时：{minutes} 分钟
              <input
                type="range" min={1} max={60} value={minutes}
                onChange={(e) => setMinutes(+e.target.value)}
                style={{ width: '100%', marginTop: 4 }}
              />
            </label>
          </div>
        )}
        {mode === 'reference' && (
          <label style={{ fontSize: 13, color: '#334155', fontWeight: 600 }}>
            100 米标准直道（段数）：{refCount} 段
            <input
              type="range" min={1} max={20} value={refCount}
              onChange={(e) => setRefCount(+e.target.value)}
              style={{ width: '100%', marginTop: 4 }}
            />
          </label>
        )}
      </div>

      {/* SVG Visualization */}
      <svg viewBox="0 0 600 200" width="100%" style={{ maxHeight: 200, borderRadius: 10, background: '#f0fdf4' }}>
        {/* Path from home to school */}
        <path d="M 80 140 C 180 60, 350 60, 520 140" fill="none" stroke="#94a3b8" strokeWidth={3} strokeDasharray="8 4" />
        {/* Animated walker position based on distance ratio */}
        {(() => {
          const maxDist = 5000;
          const ratio = Math.min(distance / maxDist, 1);
          // Approximate point along cubic bezier
          const t = ratio;
          const x = (1 - t) ** 3 * 80 + 3 * (1 - t) ** 2 * t * 180 + 3 * (1 - t) * t ** 2 * 350 + t ** 3 * 520;
          const y = (1 - t) ** 3 * 140 + 3 * (1 - t) ** 2 * t * 60 + 3 * (1 - t) * t ** 2 * 60 + t ** 3 * 140;
          return (
            <>
              <circle cx={x} cy={y} r={12} fill="#fbbf24" stroke="#92400e" strokeWidth={2} />
              <text x={x} y={y + 5} textAnchor="middle" fontSize={12}>🚶</text>
            </>
          );
        })()}
        {/* Home */}
        <rect x={50} y={148} width={60} height={30} rx={6} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.5} />
        <text x={80} y={168} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1e40af">🏠 家</text>
        {/* School */}
        <rect x={490} y={148} width={70} height={30} rx={6} fill="#dcfce7" stroke="#16a34a" strokeWidth={1.5} />
        <text x={525} y={168} textAnchor="middle" fontSize={13} fontWeight={700} fill="#166534">🏫 学校</text>
        {/* Distance label */}
        <rect x={220} y={16} width={160} height={32} rx={8} fill="#fef9c3" stroke="#ca8a04" strokeWidth={1.5} />
        <text x={300} y={37} textAnchor="middle" fontSize={14} fontWeight={700} fill="#854d0e">估算距离：{displayDist}</text>
        {/* Track comparison bar */}
        <rect x={120} y={95} width={360} height={18} rx={4} fill="#e2e8f0" />
        <rect x={120} y={95} width={Math.min(360 * (distance / 4000), 360)} height={18} rx={4} fill="#3b82f6" opacity={0.7} />
        <text x={300} y={108} textAnchor="middle" fontSize={11} fill="#1e3a5f">≈ {trackLaps} 个400米跑道</text>
      </svg>

      {/* Conclusion Card */}
      <div style={{ marginTop: 14, background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 12 }}>
        <p style={{ margin: 0, fontSize: 13, color: '#1e40af', lineHeight: 1.7 }}>
          💡 <b>估测方法提示：</b><br />
          {mode === 'step' && <>步长 × 步数 = 距离。{stepLength}cm × {stepCount}步 ≈ {displayDist}</>}
          {mode === 'time' && <>速度 × 时间 = 距离。{timeMode === 'walk' ? '步行约70米/分' : timeMode === 'bike' ? '骑车约200米/分' : '公交约500米/分'} × {minutes}分钟 ≈ {displayDist}</>}
          {mode === 'reference' && <>用已知距离的参照物拼接。{refCount}个100米 = {displayDist}</>}
        </p>
      </div>
    </div>
  );
}