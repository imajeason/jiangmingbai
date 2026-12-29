'use client';

import React, { useState } from 'react';

const STEPS = [
  { name: '① 提出问题', detail: '明确要研究什么，例如“全校七年级同学每天平均睡眠时间是否达到 9 小时？”', tip: '问题必须具体、可测量，不能含糊不清。' },
  { name: '② 收集数据', detail: '确定调查方式（如按班随机抽样 120 人）与工具（匿名问卷），如实收集原始记录。', tip: '样本要有代表性，避免只问住校生或只问某一个班。' },
  { name: '③ 整理数据', detail: '用划记法分类汇总，制作频数分布表（如 <7h、7~8h、8~9h、≥9h），校验合计总数。', tip: '做到不重不漏，频数之和必须等于样本容量 120。' },
  { name: '④ 描述数据', detail: '选用合适的统计图呈现：用直方图看睡眠时长分布形态，用扇形图看达标占比。', tip: '图表标题、坐标单位、刻度起点必须规范无误导。' },
  { name: '⑤ 分析数据', detail: '算出各段频率与达标率（如仅 38% 达到 9 小时），找出主要集中在 7.5~8.5 小时区间。', tip: '让数据说话，提炼核心规律与异常点。' },
  { name: '⑥ 得出结论并决策', detail: '向学校建议优化晚自习与作业量，并注明结论是基于抽样的合理估计。', tip: '统计的终点不是画完图，而是用数据指导现实决策！' },
];

export default function StatActivityProcessG7Lab() {
  const [step, setStep] = useState<number>(0);
  const cur = STEPS[step];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          统计活动六步闭环：从“提出问题”到“用数据做决策”
        </text>

        {/* 6 nodes in 2 rows of 3 */}
        {STEPS.map((s, i) => {
          const row = Math.floor(i / 3);
          const col = i % 3;
          const x = 44 + col * 198;
          const y = 46 + row * 60;
          const active = i === step;
          const done = i < step;
          return (
            <g key={s.name} style={{ cursor: 'pointer' }} onClick={() => setStep(i)}>
              <rect
                x={x}
                y={y}
                width={176}
                height={42}
                rx={10}
                fill={active ? '#0284c7' : done ? '#bae6fd' : '#ffffff'}
                stroke={active ? '#0369a1' : '#94a3b8'}
                strokeWidth={active ? 2.5 : 1.2}
              />
              <text x={x + 88} y={y + 26} textAnchor="middle" fontSize={13} fontWeight={800} fill={active ? '#ffffff' : done ? '#0369a1' : '#475569'}>
                {s.name}
              </text>
            </g>
          );
        })}

        {/* Active Step Detail Card */}
        <rect x={44} y={176} width={572} height={88} rx={12} fill="#ffffff" stroke="#0284c7" strokeWidth={2} />
        <text x={64} y={202} fontSize={14.5} fontWeight={900} fill="#0369a1">{cur.name}</text>
        <text x={64} y={228} fontSize={13} fontWeight={700} fill="#1e293b">{cur.detail}</text>
        <text x={64} y={252} fontSize={12} fontWeight={700} fill="#047857">💡 要点提醒：{cur.tip}</text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {STEPS.map((s, i) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setStep(i)}
            style={{
              padding: '5px 10px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: step === i ? '#0284c7' : '#cbd5e1',
              background: step === i ? '#0284c7' : '#ffffff',
              color: step === i ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 12.5,
              cursor: 'pointer',
            }}
          >
            {s.name}
          </button>
        ))}
      </div>
    </div>
  );
}
