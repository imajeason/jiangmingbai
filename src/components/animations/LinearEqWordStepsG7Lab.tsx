'use client';

import React, { useState } from 'react';

const STEPS = [
  { tag: '1. 审', title: '审题找等量关系', body: '某车间有 22 名工人，每人每天可生产螺钉 1200 个或螺母 2000 个。1 个螺钉配 2 个螺母，怎样安排人数才能刚好配套？\n核心等量关系：螺母总数 = 2 × 螺钉总数！' },
  { tag: '2. 设', title: '设未知数（带单位！）', body: '设安排 x 名工人生产螺钉，则安排 (22 - x) 名工人生产螺母。（注意写明单位“名”！）' },
  { tag: '3. 列', title: '列一元一次方程', body: '2000(22 - x) = 2 × 1200x（螺母总数 = 2 × 螺钉总数，方程中不带单位）' },
  { tag: '4. 解', title: '解方程', body: '44000 - 2000x = 2400x → 4400x = 44000 → x = 10' },
  { tag: '5. 检', title: '双重检验（必查！）', body: '① 方程检验：左 = 2000×12 = 24000，右 = 2×1200×10 = 24000 ✓\n② 实际意义检验：x = 10 是正整数且 0 < 10 < 22，完全合理 ✓' },
  { tag: '6. 答', title: '完整作答', body: '答：应安排 10 名工人生产螺钉，12 名工人生产螺母，才能使每天生产的螺钉和螺母刚好配套。' },
];

export default function LinearEqWordStepsG7Lab() {
  const [idx, setIdx] = useState<number>(0);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {STEPS.map((s, i) => (
            <button
              key={s.tag}
              onClick={() => setIdx(i)}
              style={{
                padding: '6px 12px',
                borderRadius: 999,
                border: idx === i ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                background: idx === i ? '#2563eb' : i < idx ? '#dcfce7' : '#f8fafc',
                color: idx === i ? '#fff' : i < idx ? '#166534' : '#334155',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {s.tag}
            </button>
          ))}
        </div>
        <button
          onClick={() => setIdx((v) => (v + 1) % STEPS.length)}
          style={{ padding: '6px 14px', borderRadius: 999, border: 'none', background: '#059669', color: '#fff', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
        >
          {idx === STEPS.length - 1 ? '重头看一遍' : '下一步 →'}
        </button>
      </div>

      <div style={{ background: '#eff6ff', borderRadius: 12, padding: 16, border: '1.5px solid #93c5fd', minHeight: 112 }}>
        <div style={{ fontSize: 15, fontWeight: 800, color: '#1d4ed8', marginBottom: 8 }}>
          {STEPS[idx].tag} · {STEPS[idx].title}
        </div>
        <div style={{ fontSize: 14, color: '#0f172a', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
          {STEPS[idx].body}
        </div>
      </div>

      <div style={{ marginTop: 10, fontSize: 12.5, color: '#64748b', textAlign: 'center' }}>
        六字流程：审 → 设 → 列 → 解 → 检 → 答（最容易忘的是“设带单位”和“双重检验”！）
      </div>
    </div>
  );
}
