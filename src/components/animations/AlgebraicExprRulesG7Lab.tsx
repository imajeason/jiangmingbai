'use client';

import React, { useState } from 'react';

interface RuleItem {
  expr: string;
  ok: boolean;
  fix: string;
  rule: string;
}

const ITEMS: RuleItem[] = [
  { expr: 'a × 3', ok: false, fix: '3a', rule: '数字写在字母前面，乘号省略！' },
  { expr: '1又1/2 a', ok: false, fix: '(3/2)a', rule: '带分数与字母相乘必须化为假分数！' },
  { expr: 's ÷ t', ok: false, fix: 's / t', rule: '除法一律写成分数线形式！' },
  { expr: 'a + b 元', ok: false, fix: '(a + b) 元', rule: '带单位的和差形式必须加括号！' },
  { expr: '-1x', ok: false, fix: '-x', rule: '系数为 1 或 -1 时，省略数字 1！' },
  { expr: '2x² - 3y', ok: true, fix: '完全规范 ✓', rule: '数字在前、省略乘号、相同字母写成幂！' },
  { expr: 'x + 2 = 5', ok: false, fix: '不是代数式（这是等式/方程）', rule: '含 =、>、<、≠ 的式子都不是代数式！' },
];

export default function AlgebraicExprRulesG7Lab() {
  const [answers, setAnswers] = useState<Record<string, boolean>>({});

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0f172a', marginBottom: 10 }}>
        代数式规范“质检员”：点击判断下列写法是否符合初中规范！
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {ITEMS.map((item) => {
          const picked = answers[item.expr];
          const answered = picked !== undefined;
          const correct = answered && picked === item.ok;
          return (
            <div key={item.expr} style={{ border: '1px solid #e2e8f0', borderRadius: 10, padding: '10px 12px', background: '#f8fafc' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 16, fontWeight: 800, color: '#0f172a' }}>{item.expr}</span>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    onClick={() => setAnswers((p) => ({ ...p, [item.expr]: true }))}
                    style={{ padding: '4px 12px', borderRadius: 8, border: picked === true ? '1.5px solid #059669' : '1px solid #cbd5e1', background: picked === true ? '#dcfce7' : '#fff', color: '#065f46', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
                  >
                    规范 ✓
                  </button>
                  <button
                    onClick={() => setAnswers((p) => ({ ...p, [item.expr]: false }))}
                    style={{ padding: '4px 12px', borderRadius: 8, border: picked === false ? '1.5px solid #dc2626' : '1px solid #cbd5e1', background: picked === false ? '#fee2e2' : '#fff', color: '#991b1b', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
                  >
                    不规范 ✗
                  </button>
                </div>
              </div>
              {answered && (
                <div style={{ marginTop: 6, fontSize: 12.5, color: correct ? '#166534' : '#991b1b' }}>
                  {correct ? '判断正确！' : '再注意一下：'}正确写法：<strong>{item.fix}</strong>（{item.rule}）
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
