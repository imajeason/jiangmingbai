'use client';

import React, { useState } from 'react';

type ModelKey = 'median' | 'cut' | 'hand' | 'kmodel';

const MODELS: Array<{ key: ModelKey; label: string; trigger: string; action: string; proof: string }> = [
  {
    key: 'median',
    label: '① 倍长中线（8字型）',
    trigger: '题目出现“中线 / 中点”，但边角分散无法直接用',
    action: '延长中线 AD 至 E 使 DE = AD，连接 CE',
    proof: '构造 △ABD ≌ △ECD (SAS) ⇒ 把 AB 转移到 CE，集中到一个三角形里！',
  },
  {
    key: 'cut',
    label: '② 截长补短法',
    trigger: '要证明“一条长边 = 两条短边之和（c = a + b）”',
    action: '截长：在长边上截取一段 = a，证剩余段 = b；或补短延长 a',
    proof: '常配角平分线构造对称 SAS 全等，把折线拉直对比！',
  },
  {
    key: 'hand',
    label: '③ 手拉手旋转模型',
    trigger: '共顶点的两个等边三角形或两个等腰直角三角形',
    action: '左手拉左手、右手拉右手连两条线段（如 BD、CE）',
    proof: '等角加公共角得夹角相等 ⇒ 必出 SAS 全等，两连线相等！',
  },
  {
    key: 'kmodel',
    label: '④ 一线三垂直（K字型）',
    trigger: '一条直线上出现三个直角（常伴等腰直角三角形）',
    action: '过两顶点向该直线作垂线，标出互余角 ∠1 + ∠2 = 90°',
    proof: '同角的余角相等 + 斜边相等 ⇒ 必出 AAS 全等！',
  },
];

export default function CongruenceAuxModelsG8Lab() {
  const [mKey, setMKey] = useState<ModelKey>('median');
  const cur = MODELS.find((m) => m.key === mKey) || MODELS[0];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          全等四大压轴辅助线模型：看特征，秒画虚线，直接出全等！
        </text>

        {/* Left SVG diagram */}
        <rect x={36} y={44} width={250} height={176} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        {mKey === 'median' && (
          <g>
            {/* Triangle ABC + extended median AD to E */}
            <polygon points="150,64 82,134 218,134" fill="rgba(59,130,246,0.12)" stroke="#2563eb" strokeWidth={2} />
            <polygon points="150,134 218,134 150,204" fill="rgba(225,29,72,0.16)" stroke="#e11d48" strokeWidth={2} strokeDasharray="5 3" />
            <line x1={150} y1={64} x2={150} y2={204} stroke="#e11d48" strokeWidth={2.5} />
            <text x={150} y={56} textAnchor="middle" fontSize={12} fontWeight={900} fill="#1d4ed8">A</text>
            <text x={70} y={138} fontSize={12} fontWeight={900} fill="#1d4ed8">B</text>
            <text x={224} y={138} fontSize={12} fontWeight={900} fill="#1d4ed8">C</text>
            <text x={136} y={148} fontSize={11.5} fontWeight={900} fill="#be123c">D</text>
            <text x={150} y={216} textAnchor="middle" fontSize={12} fontWeight={900} fill="#be123c">E (DE=AD)</text>
          </g>
        )}
        {mKey === 'cut' && (
          <g>
            <line x1={62} y1={164} x2={256} y2={164} stroke="#1e293b" strokeWidth={3} />
            <line x1={62} y1={164} x2={146} y2={76} stroke="#2563eb" strokeWidth={3} />
            <line x1={146} y1={76} x2={256} y2={164} stroke="#16a34a" strokeWidth={3} />
            <line x1={146} y1={76} x2={176} y2={164} stroke="#e11d48" strokeWidth={2.5} strokeDasharray="5 3" />
            <circle cx={176} cy={164} r={5} fill="#e11d48" />
            <text x={118} y={182} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#2563eb">截出段 = a</text>
            <text x={218} y={182} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#047857">剩段 = b</text>
          </g>
        )}
        {mKey === 'hand' && (
          <g>
            {/* Common vertex O(156, 118), two equilateral-like triangles */}
            <polygon points="156,118 82,118 119,58" fill="rgba(37,99,235,0.16)" stroke="#2563eb" strokeWidth={2} />
            <polygon points="156,118 242,148 196,196" fill="rgba(16,185,129,0.16)" stroke="#059669" strokeWidth={2} />
            <line x1={82} y1={118} x2={196} y2={196} stroke="#e11d48" strokeWidth={2.5} strokeDasharray="5 3" />
            <line x1={119} y1={58} x2={242} y2={148} stroke="#e11d48" strokeWidth={2.5} strokeDasharray="5 3" />
            <circle cx={156} cy={118} r={5} fill="#1e293b" />
            <text x={164} y={114} fontSize={12} fontWeight={900} fill="#1e293b">O(共顶点)</text>
          </g>
        )}
        {mKey === 'kmodel' && (
          <g>
            <line x1={52} y1={186} x2={270} y2={186} stroke="#1e293b" strokeWidth={2.5} />
            <polygon points="82,186 82,102 152,186" fill="rgba(37,99,235,0.16)" stroke="#2563eb" strokeWidth={2} />
            <polygon points="152,186 236,186 236,116" fill="rgba(16,185,129,0.16)" stroke="#059669" strokeWidth={2} />
            <line x1={82} y1={102} x2={236} y2={116} stroke="#e11d48" strokeWidth={2} strokeDasharray="4 3" />
            <rect x={82} y={176} width={10} height={10} fill="none" stroke="#2563eb" strokeWidth={1.6} />
            <rect x={226} y={176} width={10} height={10} fill="none" stroke="#059669" strokeWidth={1.6} />
            <text x={152} y={204} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#be123c">三个直角排成一线！</text>
          </g>
        )}

        {/* Right recipe card */}
        <rect x={302} y={44} width={322} height={176} rx={12} fill="#ffffff" stroke="#0284c7" strokeWidth={1.8} />
        <text x={320} y={72} fontSize={14.5} fontWeight={900} fill="#0369a1">{cur.label}</text>
        <text x={320} y={102} fontSize={12} fontWeight={800} fill="#be123c">🔍 识别信号：</text>
        <text x={320} y={122} fontSize={12} fontWeight={700} fill="#334155">{cur.trigger}</text>
        <text x={320} y={150} fontSize={12} fontWeight={800} fill="#1d4ed8">✏️ 辅助线画法：</text>
        <text x={320} y={170} fontSize={12} fontWeight={700} fill="#334155">{cur.action}</text>
        <text x={320} y={202} fontSize={12} fontWeight={800} fill="#047857">🎯 必杀全等：{cur.proof.slice(0, 26)}</text>

        <rect x={36} y={232} width={588} height={40} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={330} y={257} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#065f46">{cur.proof}</text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {MODELS.map((m) => (
          <button
            key={m.key}
            type="button"
            onClick={() => setMKey(m.key)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: mKey === m.key ? '#0284c7' : '#cbd5e1',
              background: mKey === m.key ? '#0284c7' : '#ffffff',
              color: mKey === m.key ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );
}
