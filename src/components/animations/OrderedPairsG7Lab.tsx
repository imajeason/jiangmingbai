'use client';

import React, { useState } from 'react';

export default function OrderedPairsG7Lab() {
  const [col, setCol] = useState<number>(2);
  const [row, setRow] = useState<number>(4);

  const samePos = col === row;
  const cols = [1, 2, 3, 4, 5];
  const rows = [1, 2, 3, 4, 5];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0f172a' }}>
          电影院座位图（约定：<strong>(第几列, 第几排)</strong>）：点击任意座位对比顺序！
        </div>
        <button
          type="button"
          onClick={() => { const oldC = col; setCol(row); setRow(oldC); }}
          style={{
            padding: '6px 12px', borderRadius: 999, border: '1px solid #d97706', cursor: 'pointer', fontSize: 13, fontWeight: 700,
            background: '#fffbeb', color: '#b45309',
          }}
        >
          一键互换顺序 ({row}, {col})
        </button>
      </div>

      {/* 教室/电影院座位表 */}
      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <div style={{ textAlign: 'center', fontSize: 12.5, fontWeight: 800, color: '#475569', background: '#e2e8f0', borderRadius: 8, padding: '4px 0', marginBottom: 10 }}>
          电影银幕（前方）
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '52px repeat(5, 1fr)', gap: 6, alignItems: 'center' }}>
          <div />
          {cols.map((c) => (
            <div key={'ch' + c} style={{ textAlign: 'center', fontSize: 12, fontWeight: 700, color: '#2563eb' }}>第{c}列</div>
          ))}
          {rows.map((r) => (
            <React.Fragment key={'r' + r}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#059669' }}>第{r}排</div>
              {cols.map((c) => {
                const isMain = c === col && r === row;
                const isSwap = !samePos && c === row && r === col;
                return (
                  <button
                    key={`${c}-${r}`}
                    type="button"
                    onClick={() => { setCol(c); setRow(r); }}
                    style={{
                      padding: '8px 2px', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontWeight: 800,
                      border: isMain ? '2px solid #1d4ed8' : isSwap ? '2px dashed #d97706' : '1px solid #cbd5e1',
                      background: isMain ? '#2563eb' : isSwap ? '#fef3c7' : '#ffffff',
                      color: isMain ? '#ffffff' : isSwap ? '#b45309' : '#475569',
                    }}
                  >
                    ({c},{r})
                  </button>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 对比结论卡 */}
      <div style={{ padding: '10px 14px', borderRadius: 10, background: samePos ? '#ecfdf5' : '#eff6ff', color: samePos ? '#065f46' : '#1e3a8a', fontSize: 13.5, lineHeight: 1.6 }}>
        <strong>蓝色主座 ({col}, {row})</strong>：第 {col} 列、第 {row} 排；
        {samePos
          ? ' 当两个数相等时，互换顺序仍是同一个座位！'
          : ` 黄色对照座 (${row}, ${col})：第 ${row} 列、第 ${col} 排 —— 两个数顺序一换，位置完全不同！这就是“有序”数对的真正含义。`}
      </div>
    </div>
  );
}
