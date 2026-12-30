'use client';

import React, { useState } from 'react';

interface NotePreset {
  name: string;
  ratioLabel: string;
  lenFrac: number; // fraction of full string L (e.g. 1, 3/4, 2/3, 1/2)
  freqHz: number;
  desc: string;
}

const NOTES: NotePreset[] = [
  { name: 'Do (基准音)', ratioLabel: '1 : 1', lenFrac: 1, freqHz: 262, desc: '全弦振动，基础音高' },
  { name: 'Fa (纯四度)', ratioLabel: '3 : 4', lenFrac: 0.75, freqHz: 349, desc: '弦长 3/4，频率变为 4/3 倍' },
  { name: 'Sol (纯五度)', ratioLabel: '2 : 3', lenFrac: 2 / 3, freqHz: 392, desc: '弦长 2/3，频率变为 3/2 倍（极和谐）' },
  { name: "Do' (高八度)", ratioLabel: '1 : 2', lenFrac: 0.5, freqHz: 523, desc: '弦长减半，频率翻倍，升高一个八度！' },
];

export default function MusicAndMathG8Lab() {
  const [idx, setIdx] = useState<number>(2);
  const note = NOTES[idx];

  // String from x=50 to x=410 (full length = 360px)
  const startX = 50;
  const fullW = 360;
  const activeW = fullW * note.lenFrac;
  const bridgeX = startX + activeW;
  const strY = 122;

  // Standing wave visualization inside [startX, bridgeX]
  // Higher frequency -> more visual cycles in the wave panel below [50..410, 175..255]
  const cycles = 2 / note.lenFrac; // 2 cycles for Do, 4 cycles for Do'
  const wavePts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const t = i / 120;
    const x = startX + t * fullW;
    const y = 216 - Math.sin(t * cycles * Math.PI * 2) * 26;
    wavePts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  return (
    <div style={{ width: '100%' }}>
      <svg
        viewBox="0 0 660 285"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
          borderRadius: 12,
          border: '1px solid #e2e8f0',
        }}
      >
        {/* Header */}
        <rect x="16" y="12" width="628" height="36" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text x="30" y="35" fontSize="14" fontWeight="700" fill="#0f172a">
          弦长与频率的数学秘密：弦越短 ⇒ 振动越快 ⇒ 音越高（f × L = 定值）
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13" fontWeight="800" fill="#2563eb">
          {note.name} · {note.freqHz} Hz
        </text>

        {/* Left Top: Guitar / Guzheng String Stage */}
        <rect x="20" y="58" width="414" height="104" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="34" y="79" fontSize="12" fontWeight="700" fill="#475569">
          拨弦有效长度：L = {(note.lenFrac * 100).toFixed(0)}% 全弦（品柱按弦位置）
        </text>

        {/* Wooden fretboard strip */}
        <rect x="44" y="106" width="372" height="32" rx="6" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
        {/* Inactive right string */}
        <line x1={bridgeX} y1={strY} x2={startX + fullW} y2={strY} stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="4 3" />
        {/* Active vibrating string envelope */}
        <path
          d={`M ${startX} ${strY} Q ${startX + activeW / 2} ${strY - 14} ${bridgeX} ${strY} Q ${startX + activeW / 2} ${strY + 14} ${startX} ${strY}`}
          fill="#3b82f6"
          opacity="0.2"
        />
        <line x1={startX} y1={strY} x2={bridgeX} y2={strY} stroke="#2563eb" strokeWidth="3.5" />

        {/* Left nut & Movable fret/finger */}
        <rect x={startX - 4} y="102" width="6" height="40" rx="2" fill="#0f172a" />
        <rect x={bridgeX - 4} y="98" width="8" height="48" rx="3" fill="#dc2626" />
        <text x={bridgeX} y="94" textAnchor="middle" fontSize="11" fontWeight="800" fill="#dc2626">
          按弦点 ({note.ratioLabel})
        </text>
        <text x={startX + activeW / 2} y="154" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1d4ed8">
          有效振动弦长 = {note.ratioLabel.split(':')[0]}/{note.ratioLabel.split(':')[1].trim()} L
        </text>

        {/* Left Bottom: Sound Wave Frequency Visualizer */}
        <rect x="20" y="170" width="414" height="100" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="34" y="188" fontSize="11.5" fontWeight="700" fill="#475569">
          相同时间内的声波波形（波峰越密 = 频率 f 越高）
        </text>
        <line x1="50" y1="216" x2="410" y2="216" stroke="#e2e8f0" strokeWidth="1.2" />
        <polyline points={wavePts.join(' ')} fill="none" stroke="#16a34a" strokeWidth="2.8" />
        <text x="410" y="261" textAnchor="end" fontSize="11" fontWeight="700" fill="#15803d">
          频率倍数：{(1 / note.lenFrac).toFixed(2)} × f₀（{note.freqHz} Hz）
        </text>

        {/* Right: Math Formula Card */}
        <rect x="446" y="58" width="198" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="460" y="82" fontSize="13" fontWeight="800" fill="#0f172a">
          乐律里的函数规律
        </text>

        <rect x="458" y="94" width="174" height="50" rx="8" fill="#eff6ff" stroke="#bfdbfe" />
        <text x="470" y="114" fontSize="12" fontWeight="700" fill="#1d4ed8">
          当前音程：{note.name}
        </text>
        <text x="470" y="134" fontSize="12" fontWeight="800" fill="#0f172a">
          弦长比 = {note.ratioLabel}
        </text>

        <rect x="458" y="152" width="174" height="52" rx="8" fill="#f0fdf4" stroke="#bbf7d0" />
        <text x="470" y="172" fontSize="11.5" fontWeight="700" fill="#15803d">
          频率与弦长关系
        </text>
        <text x="470" y="192" fontSize="11" fill="#334155">
          {note.desc}
        </text>

        <rect x="458" y="212" width="174" height="48" rx="8" fill="#fff7ed" stroke="#fed7aa" />
        <text x="470" y="231" fontSize="11.5" fontWeight="700" fill="#c2410c">
          十二平均律
        </text>
        <text x="470" y="249" fontSize="11" fill="#334155">
          每升 1 半音，频率 × 2^(1/12)
        </text>
      </svg>

      {/* Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 8,
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: 12,
          padding: '10px 14px',
          background: '#f8fafc',
          borderRadius: 10,
          border: '1px solid #e2e8f0',
        }}
      >
        {NOTES.map((n, i) => (
          <button
            key={n.name}
            onClick={() => setIdx(i)}
            style={{
              padding: '6px 13px',
              borderRadius: 8,
              border: idx === i ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: idx === i ? '#eff6ff' : '#ffffff',
              color: idx === i ? '#1d4ed8' : '#334155',
              fontWeight: idx === i ? 700 : 500,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {n.name}（{n.ratioLabel}）
          </button>
        ))}
      </div>
    </div>
  );
}
