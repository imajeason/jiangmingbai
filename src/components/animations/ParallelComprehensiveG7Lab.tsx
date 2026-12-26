'use client';

import React, { useState } from 'react';

export default function ParallelComprehensiveG7Lab() {
  const [model, setModel] = useState<'zig' | 'pencil'>('zig');
  const [angleA, setAngleA] = useState<number>(38);
  const [angleC, setAngleC] = useState<number>(44);
  const [showAux, setShowAux] = useState<boolean>(true);

  // 猪蹄模型（内凹拐点 E）：∠AEC = ∠A + ∠C
  // 铅笔模型（外凸拐点 E）：∠A + ∠AEC + ∠C = 360° => ∠AEC = 360° - (∠A + ∠C)
  const angleE = model === 'zig' ? angleA + angleC : 360 - angleA - angleC;
  const ex = model === 'zig' ? 175 : 272;
  const ey = 104;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button
            type="button"
            onClick={() => { setModel('zig'); setAngleA(38); setAngleC(44); }}
            style={{
              padding: '6px 13px', borderRadius: 999, border: '1px solid #cbd5e1', cursor: 'pointer', fontSize: 13, fontWeight: 700,
              background: model === 'zig' ? '#1d4ed8' : '#f8fafc', color: model === 'zig' ? '#ffffff' : '#334155',
            }}
          >
            经典猪蹄模型（内凹）
          </button>
          <button
            type="button"
            onClick={() => { setModel('pencil'); setAngleA(125); setAngleC(115); }}
            style={{
              padding: '6px 13px', borderRadius: 999, border: '1px solid #cbd5e1', cursor: 'pointer', fontSize: 13, fontWeight: 700,
              background: model === 'pencil' ? '#1d4ed8' : '#f8fafc', color: model === 'pencil' ? '#ffffff' : '#334155',
            }}
          >
            经典铅笔模型（外凸）
          </button>
        </div>
        <button
          type="button"
          onClick={() => setShowAux((v) => !v)}
          style={{
            padding: '6px 12px', borderRadius: 999, border: '1px solid #f59e0b', cursor: 'pointer', fontSize: 13, fontWeight: 700,
            background: showAux ? '#f59e0b' : '#fffbeb', color: showAux ? '#ffffff' : '#b45309',
          }}
        >
          {showAux ? '隐藏拐点辅助线 EF' : '过拐点补辅助线 EF ∥ AB'}
        </button>
      </div>

      {/* 主画布 */}
      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 380 208" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* 平行线 AB 与 CD */}
          <line x1={30} y1={42} x2={345} y2={42} stroke="#10b981" strokeWidth={3.5} />
          <line x1={30} y1={166} x2={345} y2={166} stroke="#10b981" strokeWidth={3.5} />
          <text x={352} y={46} fontSize={13} fontWeight={800} fill="#059669">B</text>
          <text x={352} y={170} fontSize={13} fontWeight={800} fill="#059669">D</text>

          {/* 辅助线 EF ∥ AB ∥ CD */}
          {showAux && (
            <>
              <line x1={30} y1={ey} x2={345} y2={ey} stroke="#f59e0b" strokeWidth={2.8} strokeDasharray="7 5" />
              <text x={352} y={ey + 4} fontSize={12.5} fontWeight={800} fill="#d97706">F</text>
              <text x={36} y={ey - 6} fontSize={11.5} fontWeight={700} fill="#b45309">辅助线 EF ∥ AB ∥ CD</text>
            </>
          )}

          {/* 折线 AE 与 CE */}
          <line x1={model === 'zig' ? 255 : 190} y1={42} x2={ex} y2={ey} stroke="#1d4ed8" strokeWidth={3.2} />
          <line x1={model === 'zig' ? 265 : 190} y1={166} x2={ex} y2={ey} stroke="#7c3aed" strokeWidth={3.2} />

          <circle cx={model === 'zig' ? 255 : 190} cy={42} r={4.5} fill="#0f172a" />
          <circle cx={model === 'zig' ? 265 : 190} cy={166} r={4.5} fill="#0f172a" />
          <circle cx={ex} cy={ey} r={5.5} fill="#ef4444" stroke="#ffffff" strokeWidth={1.8} />

          <text x={model === 'zig' ? 255 : 190} y={30} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#0f172a">A</text>
          <text x={model === 'zig' ? 265 : 190} y={184} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#0f172a">C</text>
          <text x={ex - 14} y={ey + 4} textAnchor="end" fontSize={13} fontWeight={800} fill="#dc2626">拐点 E</text>

          {/* 角度值 */}
          <text x={model === 'zig' ? 286 : 225} y={60} fontSize={13} fontWeight={800} fill="#1d4ed8">∠A = {angleA}°</text>
          <text x={model === 'zig' ? 294 : 225} y={154} fontSize={13} fontWeight={800} fill="#7c3aed">∠C = {angleC}°</text>
          <text x={ex + 18} y={ey + 4} fontSize={13.5} fontWeight={800} fill="#dc2626">∠E = {angleE}°</text>
        </svg>
      </div>

      {/* 紧贴画布正下方的参数滑块 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
        <label style={{ flex: '1 1 180px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>调节 ∠A = {angleA}°</div>
          <input
            type="range"
            min={model === 'zig' ? 20 : 100}
            max={model === 'zig' ? 75 : 150}
            value={angleA}
            onChange={(e) => setAngleA(Number(e.target.value))}
            style={{ width: '100%' }}
          />
        </label>
        <label style={{ flex: '1 1 180px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>调节 ∠C = {angleC}°</div>
          <input
            type="range"
            min={model === 'zig' ? 20 : 100}
            max={model === 'zig' ? 75 : 150}
            value={angleC}
            onChange={(e) => setAngleC(Number(e.target.value))}
            style={{ width: '100%' }}
          />
        </label>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5, lineHeight: 1.6 }}>
        <strong>破局通法（过拐点作平行线 EF ∥ AB）：</strong>
        {model === 'zig'
          ? ` 由内错角相等得 ∠1 = ∠A = ${angleA}°，∠2 = ∠C = ${angleC}°，所以 ∠AEC = ${angleA}° + ${angleC}° = ${angleE}°！`
          : ` 由同旁内角互补得 ∠1 = ${180 - angleA}°，∠2 = ${180 - angleC}°，所以 ∠AEC = ${180 - angleA}° + ${180 - angleC}° = ${angleE}°（即 ∠A + ∠E + ∠C = 360°）！`}
      </div>
    </div>
  );
}
