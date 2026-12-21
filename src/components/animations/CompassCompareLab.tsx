'use client';

import React, { useState } from 'react';
import { Sparkles, Compass, ArrowRight } from 'lucide-react';
import styles from '@/styles/animations.module.css';

export default function CompassCompareLab() {
  const [abLen, setAbLen] = useState(180);
  const [cdLen, setCdLen] = useState(120);
  const [step, setStep] = useState(0); // 0=初始, 1=夹取AB, 2=平移到CD, 3=结论

  const presets = [
    { label: 'AB > CD', ab: 200, cd: 120 },
    { label: 'AB = CD', ab: 160, cd: 160 },
    { label: 'AB < CD', ab: 100, cd: 180 },
  ];

  const applyPreset = (ab: number, cd: number) => {
    setAbLen(ab);
    setCdLen(cd);
    setStep(0);
  };

  const getConclusion = () => {
    if (Math.abs(abLen - cdLen) < 5) return 'AB = CD';
    return abLen > cdLen ? 'AB > CD' : 'AB < CD';
  };

  const stepLabels = ['初始状态', '① 夹取AB', '② 平移到CD', '③ 得出结论'];

  // Compass anchored at needle tip (0,0) in local coordinates
  const targetX = 80;
  const targetY = step >= 2 ? 175 : 85;
  const pivotX = abLen / 2;
  const pivotY = -58;

  return (
    <div className={styles.labContainer} style={{ maxWidth: 680, margin: '0 auto', padding: 16 }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>圆规比较线段实验室</span>
      </div>

      {/* Preset buttons */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        {presets.map((p) => (
          <button
            key={p.label}
            onClick={() => applyPreset(p.ab, p.cd)}
            className={styles.labBadge}
            style={{
              padding: '6px 14px', borderRadius: 8, border: '2px solid #93c5fd',
              background: '#eff6ff', color: '#1d4ed8', fontWeight: 600, cursor: 'pointer', fontSize: 14,
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Sliders */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
        <label style={{ fontSize: 14, color: '#334155' }}>
          AB 长度：<input type="range" min={60} max={240} value={abLen} onChange={(e) => { setAbLen(+e.target.value); setStep(0); }} style={{ width: 180, marginLeft: 8 }} />
          <span style={{ color: '#2563eb', fontWeight: 700 }}>{abLen}px</span>
        </label>
        <label style={{ fontSize: 14, color: '#334155' }}>
          CD 长度：<input type="range" min={60} max={240} value={cdLen} onChange={(e) => { setCdLen(+e.target.value); setStep(0); }} style={{ width: 180, marginLeft: 8 }} />
          <span style={{ color: '#ea580c', fontWeight: 700 }}>{cdLen}px</span>
        </label>
      </div>

      {/* Step buttons */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 14, flexWrap: 'wrap' }}>
        {[1, 2, 3].map((s) => (
          <button
            key={s}
            onClick={() => setStep(s)}
            style={{
              padding: '6px 12px', borderRadius: 8, border: step === s ? '2px solid #2563eb' : '2px solid #d1d5db',
              background: step === s ? '#dbeafe' : '#f9fafb', color: step === s ? '#1e40af' : '#374151',
              fontWeight: 600, cursor: 'pointer', fontSize: 13, display: 'flex', alignItems: 'center', gap: 4,
            }}
          >
            {s <= step ? <ArrowRight size={14} /> : <Compass size={14} />}
            {stepLabels[s]}
          </button>
        ))}
        <button
          onClick={() => setStep(0)}
          style={{ padding: '6px 12px', borderRadius: 8, border: '2px solid #d1d5db', background: '#fef2f2', color: '#991b1b', fontWeight: 600, cursor: 'pointer', fontSize: 13 }}
        >
          重置
        </button>
      </div>

      {/* SVG Canvas */}
      <svg viewBox="0 0 520 260" width="100%" style={{ maxHeight: 280, background: '#f8fafc', borderRadius: 12, border: '2px solid #e2e8f0' }}>
        {/* Line segment AB */}
        <line x1={80} y1={85} x2={80 + abLen} y2={85} stroke="#2563eb" strokeWidth={4} strokeLinecap="round" />
        <circle cx={80} cy={85} r={5} fill="#2563eb" />
        <circle cx={80 + abLen} cy={85} r={5} fill="#2563eb" />
        <text x={70} y={89} textAnchor="end" fontSize={14} fontWeight={700} fill="#2563eb">A</text>
        <text x={80 + abLen + 10} y={89} fontSize={14} fontWeight={700} fill="#2563eb">B</text>

        {/* Line segment CD */}
        <line x1={80} y1={175} x2={80 + cdLen} y2={175} stroke="#ea580c" strokeWidth={4} strokeLinecap="round" />
        <circle cx={80} cy={175} r={5} fill="#ea580c" />
        <circle cx={80 + cdLen} cy={175} r={5} fill="#ea580c" />
        <text x={70} y={179} textAnchor="end" fontSize={14} fontWeight={700} fill="#ea580c">C</text>
        <text x={80 + cdLen + 10} y={179} fontSize={14} fontWeight={700} fill="#ea580c">D</text>

        {/* Compass visualization (local origin = needle tip) */}
        {step >= 1 && (
          <g style={{ transition: 'transform 0.55s ease' }} transform={`translate(${targetX}, ${targetY})`}>
            {/* Needle leg (left) */}
            <line x1={pivotX} y1={pivotY} x2={0} y2={0} stroke="#6b21a8" strokeWidth={3.5} strokeLinecap="round" />
            <circle cx={0} cy={0} r={4} fill="#581c87" />
            {/* Pencil leg (right) */}
            <line x1={pivotX} y1={pivotY} x2={abLen} y2={0} stroke="#9333ea" strokeWidth={3.5} strokeLinecap="round" />
            <polygon points={`${abLen},0 ${abLen - 5},-10 ${abLen + 5},-10`} fill="#eab308" stroke="#854d0e" strokeWidth={1} />
            {/* Pivot hinge */}
            <circle cx={pivotX} cy={pivotY} r={7} fill="#a855f7" stroke="#581c87" strokeWidth={2} />
            <text x={pivotX} y={pivotY - 12} textAnchor="middle" fontSize={11} fill="#6b21a8" fontWeight={700}>
              {step === 1 ? '张角 = AB' : '保持张角不变'}
            </text>
          </g>
        )}

        {/* Drop-point marker & small arc when step >= 2 */}
        {step >= 2 && (
          <>
            <path
              d={`M ${80 + abLen - 8} 160 Q ${80 + abLen + 2} 175 ${80 + abLen - 8} 190`}
              fill="none" stroke="#9333ea" strokeWidth={2} strokeDasharray="4 3"
            />
            <circle cx={80 + abLen} cy={175} r={6} fill="none" stroke="#9333ea" strokeWidth={2} />
            <text x={80 + abLen} y={204} textAnchor="middle" fontSize={11} fontWeight={700} fill="#7e22ce">
              笔尖落点
            </text>
          </>
        )}

        {/* Conclusion text */}
        {step >= 3 && (
          <g>
            <rect x={320} y={210} width={160} height={36} rx={8} fill="#fef9c3" stroke="#eab308" strokeWidth={2} />
            <text x={400} y={234} fontSize={18} fontWeight={700} fill="#854d0e" textAnchor="middle">
              {getConclusion()}
            </text>
          </g>
        )}

        {/* Step indicator */}
        <text x={10} y={250} fontSize={12} fill="#64748b">{stepLabels[step]}</text>
      </svg>

      {/* Conclusion card */}
      <div style={{ marginTop: 12, padding: '10px 14px', background: '#f0fdf4', borderRadius: 10, border: '1px solid #86efac', fontSize: 14, color: '#166534' }}>
        <strong>💡 方法：</strong>用圆规夹取线段 AB 的长度，保持张角不变平移到 CD 上（针尖对准 C 点）比较。若<strong>笔尖</strong>落在 D 点右侧则 AB &gt; CD；重合则 AB = CD；落在左侧则 AB &lt; CD。
      </div>
    </div>
  );
}