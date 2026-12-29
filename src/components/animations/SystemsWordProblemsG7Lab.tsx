'use client';

import React, { useState } from 'react';

interface WordProblem {
  id: string;
  label: string;
  story: string;
  rel1Text: string;
  rel2Text: string;
  varsText: string;
  eq1: string;
  eq2: string;
  solveText: string;
  checkText: string;
  answerText: string;
}

const PROBLEMS: WordProblem[] = [
  {
    id: 'tickets',
    label: '例1：公园门票问题',
    story: '某校组织 40 人游园，成人票 30 元/张，儿童票 15 元/张，共花 750 元。求成人与儿童各多少人？',
    rel1Text: '等量关系①：成人数 + 儿童数 = 总人数 40',
    rel2Text: '等量关系②：成人票总价 + 儿童票总价 = 750 元',
    varsText: '设成人有 x 人，儿童有 y 人（x、y 为正整数）',
    eq1: '① x + y = 40',
    eq2: '② 30x + 15y = 750（化简：2x + y = 50）',
    solveText: '② - ① 得 x = 10，回代①得 y = 30',
    checkText: '方程验：10+30=40 ✓，30×10+15×30=750 ✓；实际验：均为正整数 ✓',
    answerText: '答：成人有 10 人，儿童有 30 人。',
  },
  {
    id: 'buses',
    label: '例2：租车分配问题',
    story: '学校租用大、小客车共 8 辆接送 300 名师生，大车每辆坐 45 人，小车每辆坐 25 人，正好坐满。各租几辆？',
    rel1Text: '等量关系①：大车数 + 小车数 = 总车数 8',
    rel2Text: '等量关系②：大车总人数 + 小车总人数 = 300 人',
    varsText: '设租大客车 x 辆，小客车 y 辆（x、y 为正整数）',
    eq1: '① x + y = 8',
    eq2: '② 45x + 25y = 300（化简：9x + 5y = 60）',
    solveText: '①×5 得 5x + 5y = 40，与②相减得 4x = 20 ⇒ x = 5，y = 3',
    checkText: '方程验：5+3=8 ✓，45×5+25×3=300 ✓；实际验：均为正整数 ✓',
    answerText: '答：租大客车 5 辆，小客车 3 辆。',
  },
];

const SIX_STEPS = ['1. 审（找关系）', '2. 设（定未知数）', '3. 列（写方程组）', '4. 解（消元求值）', '5. 验（双重检验）', '6. 答（规范作答）'];

export default function SystemsWordProblemsG7Lab() {
  const [probIdx, setProbIdx] = useState<number>(0);
  const [step, setStep] = useState<number>(0);

  const p = PROBLEMS[probIdx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          列二元一次方程组解应用题：六步建模流水线
        </text>

        {/* Story banner */}
        <rect x={36} y={40} width={588} height={42} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={66} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#1e40af">
          题目：{p.story}
        </text>

        {/* Progress pipeline circles */}
        {['审', '设', '列', '解', '验', '答'].map((ch, i) => {
          const cx = 80 + i * 100;
          const active = i <= step;
          const current = i === step;
          return (
            <g key={ch}>
              {i < 5 && (
                <line
                  x1={cx + 18}
                  y1={108}
                  x2={cx + 82}
                  y2={108}
                  stroke={i < step ? '#0284c7' : '#cbd5e1'}
                  strokeWidth={3}
                />
              )}
              <circle
                cx={cx}
                cy={108}
                r={current ? 18 : 15}
                fill={current ? '#0284c7' : active ? '#38bdf8' : '#e2e8f0'}
                stroke={current ? '#0369a1' : '#ffffff'}
                strokeWidth={2}
              />
              <text x={cx} y={113} textAnchor="middle" fontSize={13} fontWeight={800} fill={active ? '#ffffff' : '#64748b'}>
                {ch}
              </text>
            </g>
          );
        })}

        {/* Active Step Detail Box */}
        <rect x={36} y={140} width={588} height={126} rx={12} fill="#ffffff" stroke="#0284c7" strokeWidth={2} />
        <text x={56} y={166} fontSize={14} fontWeight={800} fill="#0369a1">
          当前步骤：{SIX_STEPS[step]}
        </text>

        {step === 0 && (
          <>
            <rect x={56} y={180} width={548} height={32} rx={8} fill="#fef3c7" stroke="#f59e0b" />
            <text x={70} y={201} fontSize={13} fontWeight={700} fill="#92400e">{p.rel1Text}</text>
            <rect x={56} y={220} width={548} height={32} rx={8} fill="#fae8ff" stroke="#c026d3" />
            <text x={70} y={241} fontSize={13} fontWeight={700} fill="#86198f">{p.rel2Text}</text>
          </>
        )}

        {step === 1 && (
          <>
            <rect x={56} y={186} width={548} height={44} rx={8} fill="#ecfdf5" stroke="#10b981" />
            <text x={330} y={213} textAnchor="middle" fontSize={15} fontWeight={800} fill="#065f46">{p.varsText}</text>
            <text x={330} y={252} textAnchor="middle" fontSize={12} fontWeight={600} fill="#64748b">
              提示：设未知数时一定要写清单位，并注意是否隐含“非负整数”条件！
            </text>
          </>
        )}

        {step === 2 && (
          <>
            <rect x={56} y={180} width={548} height={32} rx={8} fill="#eff6ff" stroke="#3b82f6" />
            <text x={76} y={201} fontSize={14} fontWeight={800} fill="#1d4ed8">{p.eq1}</text>
            <rect x={56} y={220} width={548} height={32} rx={8} fill="#eff6ff" stroke="#3b82f6" />
            <text x={76} y={241} fontSize={14} fontWeight={800} fill="#1d4ed8">{p.eq2}</text>
          </>
        )}

        {step === 3 && (
          <>
            <rect x={56} y={186} width={548} height={48} rx={8} fill="#f0fdf4" stroke="#22c55e" />
            <text x={330} y={215} textAnchor="middle" fontSize={15} fontWeight={800} fill="#15803d">{p.solveText}</text>
            <text x={330} y={252} textAnchor="middle" fontSize={12} fontWeight={600} fill="#64748b">
              系数可先约分再消元，计算量立减一半！
            </text>
          </>
        )}

        {step === 4 && (
          <>
            <rect x={56} y={184} width={548} height={50} rx={8} fill="#fefce8" stroke="#eab308" />
            <text x={330} y={214} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#854d0e">{p.checkText}</text>
            <text x={330} y={252} textAnchor="middle" fontSize={12} fontWeight={600} fill="#64748b">
              双重检验：既要让方程成立，又要符合生活实际（不能算出“半个人”或负数）！
            </text>
          </>
        )}

        {step === 5 && (
          <>
            <rect x={56} y={186} width={548} height={48} rx={8} fill="#dcfce7" stroke="#16a34a" />
            <text x={330} y={215} textAnchor="middle" fontSize={16} fontWeight={900} fill="#15803d">{p.answerText}</text>
            <text x={330} y={252} textAnchor="middle" fontSize={12} fontWeight={600} fill="#64748b">
              问什么答什么，带好单位，完美收官！
            </text>
          </>
        )}
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {PROBLEMS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setProbIdx(idx);
              setStep(0);
            }}
            style={{
              padding: '5px 10px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: probIdx === idx ? '#0284c7' : '#cbd5e1',
              background: probIdx === idx ? '#0284c7' : '#ffffff',
              color: probIdx === idx ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {SIX_STEPS.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              onClick={() => setStep(idx)}
              style={{
                padding: '5px 8px',
                borderRadius: 8,
                border: '1px solid',
                borderColor: step === idx ? '#16a34a' : '#cbd5e1',
                background: step === idx ? '#16a34a' : '#ffffff',
                color: step === idx ? '#ffffff' : '#334155',
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              {lbl.split('（')[0]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
