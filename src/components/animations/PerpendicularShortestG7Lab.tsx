'use client';

import React, { useState } from 'react';

export default function PerpendicularShortestG7Lab() {
  const [qx, setQx] = useState<number>(280);
  const [scene, setScene] = useState<'canal' | 'jump'>('canal');

  const px = 190;
  const py = 46;
  const lineY = 166;
  const scale = 40; // 40px = 1m, so PH = 120px = 3.00m

  const phMeters = (lineY - py) / scale; // 3.00
  const dxPx = qx - px;
  const dyPx = lineY - py;
  const pqMeters = Math.hypot(dxPx, dyPx) / scale;
  const isPerp = Math.abs(dxPx) <= 2;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      {/* 顶部场景预设 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button
            type="button"
            onClick={() => { setScene('canal'); setQx(295); }}
            style={{
              padding: '6px 12px', borderRadius: 999, border: '1px solid #cbd5e1', cursor: 'pointer', fontSize: 13, fontWeight: 700,
              background: scene === 'canal' ? '#1d4ed8' : '#f8fafc', color: scene === 'canal' ? '#ffffff' : '#334155',
            }}
          >
            农田修水渠（最短路径）
          </button>
          <button
            type="button"
            onClick={() => { setScene('jump'); setQx(110); }}
            style={{
              padding: '6px 12px', borderRadius: 999, border: '1px solid #cbd5e1', cursor: 'pointer', fontSize: 13, fontWeight: 700,
              background: scene === 'jump' ? '#1d4ed8' : '#f8fafc', color: scene === 'jump' ? '#ffffff' : '#334155',
            }}
          >
            立定跳远量成绩
          </button>
        </div>
        <button
          type="button"
          onClick={() => setQx(px)}
          style={{
            padding: '6px 12px', borderRadius: 999, border: '1px solid #10b981', cursor: 'pointer', fontSize: 13, fontWeight: 700,
            background: isPerp ? '#10b981' : '#ecfdf5', color: isPerp ? '#ffffff' : '#047857',
          }}
        >
          一键对齐垂足 H
        </button>
      </div>

      {/* 动画主舞台 */}
      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 380 212" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* 河岸/起跳线底色 */}
          <rect x={16} y={lineY} width={348} height={30} rx={6} fill={scene === 'canal' ? '#dbeafe' : '#fef3c7'} />
          <line x1={16} y1={lineY} x2={364} y2={lineY} stroke={scene === 'canal' ? '#2563eb' : '#d97706'} strokeWidth={3.5} />
          <text x={352} y={lineY + 19} textAnchor="end" fontSize={12} fontWeight={700} fill={scene === 'canal' ? '#1e40af' : '#92400e'}>
            {scene === 'canal' ? '直线 l（小河）' : '直线 l（起跳线）'}
          </text>

          {/* 垂线段 PH */}
          <line x1={px} y1={py} x2={px} y2={lineY} stroke="#10b981" strokeWidth={3} strokeDasharray={isPerp ? undefined : '6 4'} />
          {/* 直角符号 */}
          <polyline points={`${px},${lineY - 12} ${px + 12},${lineY - 12} ${px + 12},${lineY}`} fill="none" stroke="#10b981" strokeWidth={2.2} />
          <circle cx={px} cy={lineY} r={4.5} fill="#10b981" />
          <text x={px} y={lineY + 18} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#047857">垂足 H</text>
          <text x={px - 10} y={(py + lineY) / 2 + 4} textAnchor="end" fontSize={12.5} fontWeight={800} fill="#059669">
            PH = {phMeters.toFixed(2)} m
          </text>

          {/* 可移动斜线段 PQ */}
          {!isPerp && (
            <line x1={px} y1={py} x2={qx} y2={lineY} stroke="#ef4444" strokeWidth={3.2} />
          )}
          <circle cx={qx} cy={lineY} r={6} fill={isPerp ? '#10b981' : '#ef4444'} stroke="#ffffff" strokeWidth={2} />
          {!isPerp && (
            <>
              <text x={qx} y={lineY + 18} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#dc2626">动点 Q</text>
              <text
                x={(px + qx) / 2 + (qx > px ? 14 : -14)}
                y={(py + lineY) / 2 - 4}
                textAnchor={qx > px ? 'start' : 'end'}
                fontSize={12.5}
                fontWeight={800}
                fill="#dc2626"
              >
                PQ = {pqMeters.toFixed(2)} m
              </text>
            </>
          )}

          {/* 直线外一点 P */}
          <circle cx={px} cy={py} r={6.5} fill="#0f172a" stroke="#ffffff" strokeWidth={2} />
          <text x={px} y={py - 12} textAnchor="middle" fontSize={13} fontWeight={800} fill="#0f172a">
            {scene === 'canal' ? '点 P（农田）' : '点 P（落地点）'}
          </text>
        </svg>
      </div>

      {/* 紧贴画布正下方的控制滑块 */}
      <label style={{ display: 'block', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13.5, marginBottom: 12 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 6, fontWeight: 700, marginBottom: 6 }}>
          <span>左右拖动动点 Q 比较长度：</span>
          <span style={{ color: isPerp ? '#059669' : '#dc2626' }}>
            {isPerp ? '已重合垂足 H！此时最短 = 3.00 m' : `斜线段 PQ = ${pqMeters.toFixed(2)} m > 垂线段 PH = ${phMeters.toFixed(2)} m`}
          </span>
        </div>
        <input type="range" min={40} max={340} value={qx} onChange={(e) => setQx(Number(e.target.value))} style={{ width: '100%' }} />
      </label>

      {/* 结论与避坑提示 */}
      <div style={{ padding: '10px 14px', borderRadius: 10, background: isPerp ? '#ecfdf5' : '#eff6ff', color: isPerp ? '#065f46' : '#1e3a8a', fontSize: 13.5, lineHeight: 1.6 }}>
        <strong>核心结论：</strong>连接直线外一点与直线上各点的所有线段中，<strong>垂线段最短</strong>。
        <br />
        <strong>高频避坑：</strong>“点到直线的距离”指的是垂线段 PH 的<strong>长度（一个非负数）</strong>，而不是垂线段这条图形本身！
      </div>
    </div>
  );
}
