'use client';

import React, { useState } from 'react';

interface SurveyScenario {
  id: string;
  title: string;
  desc: string;
  answer: 'census' | 'sampling';
  reason: string;
  tag: string;
}

const SCENARIOS: SurveyScenario[] = [
  {
    id: 'rocket',
    title: '神舟飞船零件安全检测',
    desc: '发射前检查载人飞船上所有关键零部件是否合格',
    answer: 'census',
    reason: '事关航天员生命安全，绝对不允许任何漏检，必须全面调查（普查）！',
    tag: '精确度要求极高',
  },
  {
    id: 'bulbs',
    title: '检测一批 LED 灯泡的使用寿命',
    desc: '厂家生产了 10 万只灯泡，想了解平均能连续亮多少小时',
    answer: 'sampling',
    reason: '测试寿命必须把灯泡一直点到烧坏，属于破坏性检测，只能抽样调查！',
    tag: '具有破坏性',
  },
  {
    id: 'class',
    title: '统计本班 45 名同学的校服尺码',
    desc: '开学前班主任需要为全班每位同学订购合身的校服',
    answer: 'census',
    reason: '人数少且每位同学都需要准确尺码，适合全面调查（普查）！',
    tag: '范围小且需人人精准',
  },
  {
    id: 'river',
    title: '检测长江流域的水质污染情况',
    desc: '环保部门评估长达 6300 千米的长江水质达标率',
    answer: 'sampling',
    reason: '调查范围极大，不可能把整条长江的水全部拿来化验，只能多点抽样调查！',
    tag: '范围极大',
  },
  {
    id: 'shells',
    title: '检验一批炮弹的杀伤半径',
    desc: '军工厂验收刚下线的 5000 发炮弹的威力指标',
    answer: 'sampling',
    reason: '炮弹检验必须引爆，全测完就没有炮弹可用了，典型破坏性检测 → 抽样调查！',
    tag: '具有破坏性',
  },
  {
    id: 'population',
    title: '全国人口普查（每 10 年一次）',
    desc: '国家制定长远规划，需要精确掌握全国人口结构与总数',
    answer: 'census',
    reason: '虽然人数庞大、耗费人力物力，但国家需要极其精确的基数，专门组织全面调查！',
    tag: '国家级精准基数',
  },
];

export default function CensusVsSamplingG7Lab() {
  const [idx, setIdx] = useState<number>(0);
  const [choice, setChoice] = useState<'census' | 'sampling' | null>(null);

  const cur = SCENARIOS[idx];
  const isCorrect = choice === cur.answer;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          调查方式决策官：什么情况用“全面调查”，什么情况必用“抽样调查”？
        </text>

        {/* Scenario card */}
        <rect x={44} y={46} width={572} height={84} rx={12} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.8} />
        <text x={330} y={76} textAnchor="middle" fontSize={17} fontWeight={900} fill="#1e3a8a">
          场景 {idx + 1}/6：{cur.title}
        </text>
        <text x={330} y={108} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#475569">
          {cur.desc}
        </text>

        {/* Two decision icons */}
        <rect x={44} y={146} width={274} height={46} rx={10} fill={choice === 'census' ? '#dbeafe' : '#ffffff'} stroke={choice === 'census' ? '#2563eb' : '#cbd5e1'} strokeWidth={choice === 'census' ? 2.5 : 1.2} />
        <text x={181} y={174} textAnchor="middle" fontSize={14} fontWeight={800} fill="#1d4ed8">
          📋 全面调查（普查：人人/件件必查）
        </text>

        <rect x={342} y={146} width={274} height={46} rx={10} fill={choice === 'sampling' ? '#fef3c7' : '#ffffff'} stroke={choice === 'sampling' ? '#d97706' : '#cbd5e1'} strokeWidth={choice === 'sampling' ? 2.5 : 1.2} />
        <text x={479} y={174} textAnchor="middle" fontSize={14} fontWeight={800} fill="#b45309">
          🧪 抽样调查（抽一部分代表总体）
        </text>

        {/* Feedback panel */}
        <rect
          x={44}
          y={206}
          width={572}
          height={58}
          rx={10}
          fill={choice === null ? '#f1f5f9' : isCorrect ? '#dcfce7' : '#fff1f2'}
          stroke={choice === null ? '#cbd5e1' : isCorrect ? '#16a34a' : '#e11d48'}
        />
        {choice === null ? (
          <text x={330} y={240} textAnchor="middle" fontSize={14} fontWeight={700} fill="#64748b">
            请点击下方按钮做出判断：这个任务应该用全面调查还是抽样调查？
          </text>
        ) : (
          <>
            <text x={330} y={229} textAnchor="middle" fontSize={14.5} fontWeight={900} fill={isCorrect ? '#15803d' : '#be123c'}>
              {isCorrect ? '✓ 判断正确！' : '✗ 再想想！'} 关键特征：【{cur.tag}】 → 应选 {cur.answer === 'census' ? '全面调查' : '抽样调查'}
            </text>
            <text x={330} y={252} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#334155">
              {cur.reason}
            </text>
          </>
        )}
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => setChoice('census')}
          style={{
            padding: '6px 14px',
            borderRadius: 8,
            border: '1px solid #2563eb',
            background: choice === 'census' ? '#2563eb' : '#eff6ff',
            color: choice === 'census' ? '#ffffff' : '#1d4ed8',
            fontWeight: 800,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          选：全面调查
        </button>
        <button
          type="button"
          onClick={() => setChoice('sampling')}
          style={{
            padding: '6px 14px',
            borderRadius: 8,
            border: '1px solid #d97706',
            background: choice === 'sampling' ? '#d97706' : '#fef3c7',
            color: choice === 'sampling' ? '#ffffff' : '#b45309',
            fontWeight: 800,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          选：抽样调查
        </button>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {SCENARIOS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setIdx(i);
                setChoice(null);
              }}
              style={{
                padding: '5px 9px',
                borderRadius: 8,
                border: '1px solid',
                borderColor: idx === i ? '#0284c7' : '#cbd5e1',
                background: idx === i ? '#0284c7' : '#ffffff',
                color: idx === i ? '#ffffff' : '#334155',
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              场景{i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
