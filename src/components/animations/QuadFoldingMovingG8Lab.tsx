'use client';

import React, { useState } from 'react';

type TabMode = 'fold' | 'move';

export default function QuadFoldingMovingG8Lab() {
  const [tab, setTab] = useState<TabMode>('fold');
  const [foldPct, setFoldPct] = useState<number>(100); // 0..100 fold animation!
  const [t, setT] = useState<number>(4); // 0..12s moving points!

  // --- Mode 1: Rectangle ABCD (AB=6, AD=8), fold B onto D along crease EF ---
  // Coords in left stage [52..276] x [72..204]: width 224 (8*28), height 132 (6*22)
  const ax = 58;
  const ay = 74;
  const dx = 282;
  const by = 206;
  const ex = ax + (1.75 / 8) * (dx - ax); // 107
  const fx = dx - (1.75 / 8) * (dx - ax); // 233

  // Animate point B moving linearly toward D as foldPct goes 0 -> 100
  const frac = foldPct / 100;
  const bCurrX = ax + (dx - ax) * frac;
  const bCurrY = by + (ay - by) * frac;
  // Animate corner A moving to its reflection A' across EF? Simplify: fold △BFE over EF -> B goes to D, flap triangle is (E, F, bCurr)

  // --- Mode 2: Moving points P on A->B (1cm/s) and Q on D->C->D (2cm/s), AB=DC=12 ---
  const ap = t; // 0..12
  const qc = t <= 6 ? 12 - 2 * t : 2 * t - 12;
  const isPara = Math.abs(ap - qc) < 0.01;
  const mAx = 66;
  const mBx = 282; // length 216 = 12 * 18
  const mTopY = 82;
  const mBotY = 192;
  const px = mAx + ap * 18;
  const qx = mBx - qc * 18;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={14.5} fontWeight={800} fill="#1e293b">
          {tab === 'fold'
            ? '模型① 矩形翻折动画：拖动进度折起 B 点与 D 重合，勾股秒算 AE！'
            : '模型② 矩形双动点动画：拖动时间 t，看何时 AP = QC 围成平行四边形！'}
        </text>

        {tab === 'fold' ? (
          <>
            {/* Base rectangle */}
            <rect x={ax} y={ay} width={dx - ax} height={by - ay} fill="rgba(59,130,246,0.08)" stroke="#94a3b8" strokeWidth={2} />
            {/* Rt△ABE highlighted */}
            <polygon points={`${ax},${ay} ${ex},${ay} ${ax},${by}`} fill="rgba(225,29,72,0.14)" stroke="#e11d48" strokeWidth={2.2} />
            {/* Animated folded flap E-F-B_curr */}
            <polygon
              points={`${ex},${ay} ${fx},${by} ${bCurrX},${bCurrY}`}
              fill="rgba(16,185,129,0.24)"
              stroke="#059669"
              strokeWidth={2.5}
            />
            {/* Crease EF */}
            <line x1={ex} y1={ay} x2={fx} y2={by} stroke="#2563eb" strokeWidth={2.5} strokeDasharray="5 3" />

            {/* Clean non-overlapping labels */}
            <text x={ax - 6} y={ay - 8} textAnchor="middle" fontSize={12} fontWeight={900} fill="#1e293b">A</text>
            <text x={dx + 10} y={ay - 8} textAnchor="middle" fontSize={12} fontWeight={900} fill="#047857">D</text>
            <text x={ax - 6} y={by + 16} textAnchor="middle" fontSize={12} fontWeight={900} fill="#1e293b">B</text>
            <text x={dx + 10} y={by + 16} textAnchor="middle" fontSize={12} fontWeight={900} fill="#1e293b">C</text>
            <text x={ex} y={ay - 8} textAnchor="middle" fontSize={12} fontWeight={900} fill="#be123c">E</text>
            <text x={fx} y={by + 16} textAnchor="middle" fontSize={12} fontWeight={900} fill="#2563eb">F</text>

            <text x={ax - 12} y={(ay + by) / 2 + 4} textAnchor="end" fontSize={12} fontWeight={800} fill="#1d4ed8">6</text>
            <text x={(ax + ex) / 2} y={ay + 15} textAnchor="middle" fontSize={11.5} fontWeight={900} fill="#be123c">x</text>
            <text x={(ex + dx) / 2} y={ay - 8} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#047857">ED = 8-x</text>
            <circle cx={bCurrX} cy={bCurrY} r={5.5} fill="#059669" />

            {/* Right equations box (well-spaced, no overflow) */}
            <rect x={324} y={48} width={300} height={180} rx={12} fill="#ffffff" stroke="#0284c7" strokeWidth={1.8} />
            <text x={474} y={74} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#0369a1">把 B 折到 D（AB=6, AD=8）</text>
            <text x={340} y={104} fontSize={12} fontWeight={800} fill="#047857">① 折痕对称：折后 B 落到 D ⇒ EB = ED</text>
            <text x={340} y={132} fontSize={12} fontWeight={800} fill="#1d4ed8">② 设 AE = x，则 ED = EB = 8 - x</text>
            <text x={340} y={160} fontSize={12} fontWeight={900} fill="#be123c">③ Rt△ABE 勾股：6² + x² = (8 - x)²</text>
            <text x={340} y={188} fontSize={13} fontWeight={900} fill="#15803d">解得：36 = 64 - 16x ⇒ x = 7/4 = 1.75 ✓</text>
            <text x={474} y={214} textAnchor="middle" fontSize={11} fontWeight={700} fill="#64748b">当前翻折进度：{foldPct}%</text>
          </>
        ) : (
          <>
            {/* Moving points rectangle */}
            <rect x={mAx} y={mTopY} width={mBx - mAx} height={mBotY - mTopY} fill="rgba(59,130,246,0.06)" stroke="#94a3b8" strokeWidth={2} />
            {/* Quad APQC */}
            <polygon
              points={`${mAx},${mTopY} ${px},${mTopY} ${mBx},${mBotY} ${qx},${mBotY}`}
              fill={isPara ? 'rgba(16,185,129,0.24)' : 'rgba(245,158,11,0.16)'}
              stroke={isPara ? '#059669' : '#d97706'}
              strokeWidth={2.5}
            />
            <circle cx={px} cy={mTopY} r={6.5} fill="#2563eb" stroke="#ffffff" strokeWidth={2} />
            <circle cx={qx} cy={mBotY} r={6.5} fill="#e11d48" stroke="#ffffff" strokeWidth={2} />

            <text x={mAx - 10} y={mTopY - 8} fontSize={12} fontWeight={900} fill="#1e293b">A</text>
            <text x={mBx + 6} y={mTopY - 8} fontSize={12} fontWeight={900} fill="#1e293b">B</text>
            <text x={mAx - 10} y={mBotY + 16} fontSize={12} fontWeight={900} fill="#1e293b">D</text>
            <text x={mBx + 6} y={mBotY + 16} fontSize={12} fontWeight={900} fill="#1e293b">C</text>
            <text x={px} y={mTopY - 12} textAnchor="middle" fontSize={12} fontWeight={900} fill="#1d4ed8">P(AP={ap})</text>
            <text x={qx} y={mBotY + 20} textAnchor="middle" fontSize={12} fontWeight={900} fill="#be123c">Q(QC={qc})</text>

            {/* Right readout */}
            <rect x={324} y={48} width={300} height={180} rx={12} fill={isPara ? '#dcfce7' : '#ffffff'} stroke={isPara ? '#16a34a' : '#cbd5e1'} strokeWidth={isPara ? 2 : 1.4} />
            <text x={474} y={76} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#1e293b">P: 1cm/s(A→B) | Q: 2cm/s(D→C→D)</text>
            <text x={474} y={108} textAnchor="middle" fontSize={14} fontWeight={800} fill="#1d4ed8">当前时间 t = {t} 秒（{t <= 6 ? 'Q 去程' : 'Q 折返！'}）</text>
            <text x={474} y={138} textAnchor="middle" fontSize={14} fontWeight={900} fill={isPara ? '#15803d' : '#be123c'}>
              AP = {ap} cm，QC = {qc} cm
            </text>
            <text x={474} y={172} textAnchor="middle" fontSize={14} fontWeight={900} fill={isPara ? '#15803d' : '#475569'}>
              {isPara ? '🎉 AP = QC！APQC 是平行四边形！' : 'AP ≠ QC，暂不是平行四边形'}
            </text>
            <text x={474} y={206} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#047857">
              两个成立时刻：t = 4s（去程）与 t = 12s（折返）！
            </text>
          </>
        )}

        <rect x={36} y={240} width={588} height={34} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={262} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e40af">
          {tab === 'fold'
            ? '折叠核心：折痕两侧全等搬边，塞进直角三角形列勾股方程！'
            : '动点核心：用 t 表示路程，盯紧折返节点（t=6s）分段列方程并检验范围！'}
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => setTab('fold')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: tab === 'fold' ? '#0284c7' : '#cbd5e1',
            background: tab === 'fold' ? '#0284c7' : '#ffffff',
            color: tab === 'fold' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          模型①：矩形翻折动画
        </button>
        <button
          type="button"
          onClick={() => setTab('move')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: tab === 'move' ? '#0284c7' : '#cbd5e1',
            background: tab === 'move' ? '#0284c7' : '#ffffff',
            color: tab === 'move' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          模型②：双动点折返动画
        </button>

        {tab === 'fold' ? (
          <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#047857' }}>
            翻折进度 {foldPct}%
            <input type="range" min={0} max={100} step={5} value={foldPct} onChange={(e) => setFoldPct(Number(e.target.value))} />
          </label>
        ) : (
          <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#1d4ed8' }}>
            时间 t = {t} 秒
            <input type="range" min={0} max={12} step={1} value={t} onChange={(e) => setT(Number(e.target.value))} />
          </label>
        )}
      </div>
    </div>
  );
}
