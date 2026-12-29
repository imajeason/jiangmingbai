'use client';

import React, { useState } from 'react';

type ConceptKey = 'population' | 'individual' | 'sample' | 'size';

interface CaseItem {
  id: string;
  label: string;
  story: string;
  population: string;
  individual: string;
  sample: string;
  size: string;
  trapPop: string;
  trapSize: string;
}

const CASES: CaseItem[] = [
  {
    id: 'height',
    label: '例1：测初一学生身高',
    story: '为了解某校 2000 名七年级学生的身高，随机抽取 150 名学生测量身高。',
    population: '该校 2000 名七年级学生的【身高】全体',
    individual: '该校每一名七年级学生的【身高】',
    sample: '所抽取的 150 名学生的【身高】',
    size: '150（纯数字，绝不带“名”！）',
    trapPop: '❌ 不能只写“2000名学生”，漏掉考察指标“身高”直接扣分！',
    trapSize: '❌ 不能写成“150名”，样本容量只是个数，不带单位！',
  },
  {
    id: 'score',
    label: '例2：抽查期中数学成绩',
    story: '为了解全市 8000 名考生的数学成绩，随机抽取 500 份试卷分析成绩。',
    population: '全市 8000 名考生的【数学成绩】全体',
    individual: '全市每一名考生的【数学成绩】',
    sample: '所抽取的 500 名考生的【数学成绩】',
    size: '500（纯数字，绝不带“份/名”！）',
    trapPop: '❌ 不能写“8000名考生”，考察对象是他们的“数学成绩”！',
    trapSize: '❌ 不能写成“500份”，样本容量不带单位！',
  },
];

const CONCEPTS: Array<{ key: ConceptKey; label: string; color: string }> = [
  { key: 'population', label: '总体', color: '#2563eb' },
  { key: 'sample', label: '样本', color: '#16a34a' },
  { key: 'individual', label: '个体', color: '#d97706' },
  { key: 'size', label: '样本容量', color: '#e11d48' },
];

export default function PopulationSampleG7Lab() {
  const [caseIdx, setCaseIdx] = useState<number>(0);
  const [focus, setFocus] = useState<ConceptKey>('population');

  const c = CASES[caseIdx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          统计四大概念层级图：总体 ⊃ 样本 ⊃ 个体，样本容量是“纯数字”！
        </text>

        {/* Story banner */}
        <rect x={36} y={40} width={588} height={38} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={64} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1e40af">{c.story}</text>

        {/* Left nested Venn-like diagram */}
        <g transform="translate(154, 178)">
          {/* Population circle */}
          <circle
            cx={0}
            cy={0}
            r={82}
            fill={focus === 'population' ? 'rgba(37, 99, 235, 0.22)' : 'rgba(37, 99, 235, 0.08)'}
            stroke="#2563eb"
            strokeWidth={focus === 'population' ? 3.5 : 1.5}
          />
          <text x={0} y={-58} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1d4ed8">总体（全部数据）</text>

          {/* Sample circle */}
          <circle
            cx={0}
            cy={12}
            r={50}
            fill={focus === 'sample' ? 'rgba(22, 163, 74, 0.28)' : 'rgba(22, 163, 74, 0.12)'}
            stroke="#16a34a"
            strokeWidth={focus === 'sample' ? 3.5 : 1.5}
          />
          <text x={0} y={-16} textAnchor="middle" fontSize={12} fontWeight={800} fill="#15803d">样本（抽出的部分）</text>

          {/* Individual dot */}
          <circle
            cx={0}
            cy={22}
            r={16}
            fill={focus === 'individual' ? '#f59e0b' : '#fde68a'}
            stroke="#b45309"
            strokeWidth={focus === 'individual' ? 3 : 1.5}
          />
          <text x={0} y={26} textAnchor="middle" fontSize={11} fontWeight={900} fill={focus === 'individual' ? '#ffffff' : '#92400e'}>个体</text>

          {/* Sample size badge */}
          <rect
            x={32}
            y={38}
            width={74}
            height={26}
            rx={13}
            fill={focus === 'size' ? '#e11d48' : '#ffe4e6'}
            stroke="#e11d48"
            strokeWidth={1.8}
          />
          <text x={69} y={55} textAnchor="middle" fontSize={11} fontWeight={900} fill={focus === 'size' ? '#ffffff' : '#be123c'}>
            容量={c.size.split('（')[0]}
          </text>
        </g>

        {/* Right detail card */}
        <rect x={280} y={94} width={344} height={96} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.6} />
        <text x={298} y={120} fontSize={14} fontWeight={900} fill={CONCEPTS.find((k) => k.key === focus)?.color}>
          当前查看：{CONCEPTS.find((k) => k.key === focus)?.label}
        </text>
        <text x={298} y={150} fontSize={14} fontWeight={800} fill="#1e293b">
          {focus === 'population' && c.population}
          {focus === 'individual' && c.individual}
          {focus === 'sample' && c.sample}
          {focus === 'size' && c.size}
        </text>
        <text x={298} y={176} fontSize={11.5} fontWeight={600} fill="#64748b">
          点击下方概念按钮切换高亮层级，看清包含关系
        </text>

        {/* Red trap warning card */}
        <rect x={280} y={202} width={344} height={66} rx={10} fill="#fff1f2" stroke="#fda4af" />
        <text x={296} y={225} fontSize={12} fontWeight={800} fill="#be123c">考场两大高频扣分坑：</text>
        <text x={296} y={244} fontSize={11.5} fontWeight={700} fill="#9f1239">{c.trapPop}</text>
        <text x={296} y={261} fontSize={11.5} fontWeight={700} fill="#9f1239">{c.trapSize}</text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {CASES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setCaseIdx(idx)}
            style={{
              padding: '5px 10px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: caseIdx === idx ? '#0284c7' : '#cbd5e1',
              background: caseIdx === idx ? '#0284c7' : '#ffffff',
              color: caseIdx === idx ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {CONCEPTS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setFocus(item.key)}
              style={{
                padding: '5px 10px',
                borderRadius: 8,
                border: '1px solid',
                borderColor: focus === item.key ? item.color : '#cbd5e1',
                background: focus === item.key ? item.color : '#ffffff',
                color: focus === item.key ? '#ffffff' : '#334155',
                fontWeight: 800,
                fontSize: 12.5,
                cursor: 'pointer',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
