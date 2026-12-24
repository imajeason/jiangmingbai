'use client';

import React, { useState, useEffect } from 'react';

export default function BicycleGearsLab() {
  const [frontTeeth, setFrontTeeth] = useState<number>(48);
  const [rearTeeth, setRearTeeth] = useState<number>(16);
  const [wheelDiamCm, setWheelDiamCm] = useState<number>(66);
  const [pedaling, setPedaling] = useState<boolean>(false);
  const [frontAngle, setFrontAngle] = useState<number>(0);

  const ratio = Math.round((frontTeeth / rearTeeth) * 100) / 100;
  const wheelCircM = Math.round(((3.14 * wheelDiamCm) / 100) * 100) / 100;
  const distOnePedalM = Math.round(wheelCircM * (frontTeeth / rearTeeth) * 100) / 100;

  useEffect(() => {
    if (!pedaling) return;
    const timer = window.setInterval(() => {
      setFrontAngle((a) => (a + 6) % 360);
    }, 30);
    return () => window.clearInterval(timer);
  }, [pedaling]);

  const rearAngle = (frontAngle * frontTeeth) / rearTeeth;
  const frontR = Math.round(24 + ((frontTeeth - 28) / 24) * 20);
  const rearR = Math.round(14 + ((rearTeeth - 12) / 16) * 14);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 12, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button
            onClick={() => { setFrontTeeth(48); setRearTeeth(14); }}
            style={{ padding: '5px 12px', borderRadius: 999, border: '1px solid #93c5fd', background: '#eff6ff', color: '#1d4ed8', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
          >
            平路高速（前大后小）
          </button>
          <button
            onClick={() => { setFrontTeeth(28); setRearTeeth(28); }}
            style={{ padding: '5px 12px', borderRadius: 999, border: '1px solid #86efac', background: '#ecfdf5', color: '#047857', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
          >
            上坡省力（前小后大）
          </button>
        </div>
        <button
          onClick={() => setPedaling((p) => !p)}
          style={{ padding: '6px 14px', borderRadius: 999, border: 'none', background: pedaling ? '#dc2626' : '#059669', color: '#fff', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
        >
          {pedaling ? '停止蹬踏' : '开始蹬一圈动画'}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 10, marginBottom: 12 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>前齿轮齿数：{frontTeeth} 齿</div>
          <input type="range" min={28} max={52} step={4} value={frontTeeth} onChange={(e) => setFrontTeeth(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>后齿轮齿数：{rearTeeth} 齿</div>
          <input type="range" min={12} max={28} step={2} value={rearTeeth} onChange={(e) => setRearTeeth(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>车轮直径：{wheelDiamCm} cm</div>
          <input type="range" min={50} max={74} step={2} value={wheelDiamCm} onChange={(e) => setWheelDiamCm(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0' }}>
        <svg viewBox="0 0 420 150" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Chain lines */}
          <line x1={120} y1={75 - rearR} x2={290} y2={75 - frontR} stroke="#475569" strokeWidth={2.5} strokeDasharray="5 3" />
          <line x1={120} y1={75 + rearR} x2={290} y2={75 + frontR} stroke="#475569" strokeWidth={2.5} strokeDasharray="5 3" />
          {/* Rear wheel rim */}
          <g transform={`translate(120, 75) rotate(${rearAngle})`}>
            <circle cx={0} cy={0} r={54} fill="none" stroke="#94a3b8" strokeWidth={3} strokeDasharray="8 6" />
            <circle cx={0} cy={0} r={rearR} fill="#bbf7d0" stroke="#047857" strokeWidth={2.5} />
            <line x1={0} y1={0} x2={0} y2={-rearR} stroke="#047857" strokeWidth={2.5} />
            <line x1={0} y1={0} x2={54} y2={0} stroke="#059669" strokeWidth={2} />
          </g>
          {/* Front gear */}
          <g transform={`translate(290, 75) rotate(${frontAngle})`}>
            <circle cx={0} cy={0} r={frontR} fill="#bfdbfe" stroke="#1d4ed8" strokeWidth={2.5} />
            <line x1={0} y1={0} x2={0} y2={-frontR} stroke="#ef4444" strokeWidth={3} />
            <circle cx={0} cy={-frontR} r={3.5} fill="#ef4444" />
          </g>
          <text x={120} y={144} textAnchor="middle" fontSize={12} fontWeight={700} fill="#065f46">后齿轮 {rearTeeth}齿（转 {ratio} 圈）</text>
          <text x={290} y={144} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1e3a8a">前齿轮 {frontTeeth}齿（蹬 1 圈）</text>
        </svg>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
        <strong>蹬一圈走的距离：</strong>车轮周长 {wheelCircM} m × ({frontTeeth} ÷ {rearTeeth}) = <strong>{distOnePedalM} 米</strong>（前齿越多、后齿越少，蹬一圈走得越远！）
      </div>
    </div>
  );
}
