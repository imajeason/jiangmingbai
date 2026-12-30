'use client';

import React, { useState } from 'react';

type DatasetKey = 'odd' | 'even';

const DATASETS: Record<DatasetKey, { label: string; raw: number[]; modeVal: number; modeCount: number }> = {
  odd: { label: '奇数个数据（7 个）', raw: [88, 72, 80, 95, 80, 76, 80], modeVal: 80, modeCount: 3 },
  even: { label: '偶数个数据（8 个）', raw: [92, 74, 82, 78, 86, 78, 96, 78], modeVal: 78, modeCount: 3 },
};

export default function MedianAndModeG8Lab() {
  const [key, setKey] = useState<DatasetKey>('even');
  const [sorted, setSorted] = useState<boolean>(true);

  const ds = DATASETS[key];
  const arr = sorted ? [...ds.raw].sort((a, b) => a - b) : ds.raw;
  const n = arr.length;
  const sortedArr = [...ds.raw].sort((a, b) => a - b);
  const median =
    n % 2 === 1 ? sortedArr[(n - 1) / 2] : +((sortedArr[n / 2 - 1] + sortedArr[n / 2]) / 2).toFixed(1);

  const isMedianSlot = (i: number) => {
    if (!sorted) return false;
    if (n % 2 === 1) return i === (n - 1) / 2;
    return i === n / 2 - 1 || i === n / 2;
  };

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
          中位数与众数：{ds.label}（找中位数第一步必须先排序！）
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13" fontWeight="800" fill={sorted ? '#15803d' : '#dc2626'}>
          {sorted ? `✓ 已排序：中位数 = ${median}，众数 = ${ds.modeVal}` : '⚠ 未排序！此时中间位置不是中位数'}
        </text>

        {/* Tile Stage */}
        <rect x="20" y="58" width="624" height="122" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="36" y="80" fontSize="12" fontWeight="700" fill="#475569">
          {sorted ? '已按从小到大排队（蓝色框 = 中间位置，金色角标 = 出现最多的众数）' : '原始乱序数据（点击下方“一键排序”再找中位数！）'}
        </text>

        {arr.map((v, i) => {
          const gap = n === 7 ? 80 : 72;
          const startX = n === 7 ? 56 : 44;
          const x = startX + i * gap;
          const med = isMedianSlot(i);
          const isMode = v === ds.modeVal;
          return (
            <g key={`${i}-${v}`} transform={`translate(${x}, 98)`}>
              <rect
                x="0"
                y="0"
                width="60"
                height="52"
                rx="10"
                fill={med ? '#eff6ff' : isMode ? '#fefce8' : '#f8fafc'}
                stroke={med ? '#2563eb' : isMode ? '#eab308' : '#cbd5e1'}
                strokeWidth={med ? 2.8 : isMode ? 2 : 1.5}
              />
              <text x="30" y="33" textAnchor="middle" fontSize="18" fontWeight="800" fill={med ? '#1d4ed8' : '#0f172a'}>
                {v}
              </text>
              <text x="30" y="68" textAnchor="middle" fontSize="11" fill="#64748b">
                第 {i + 1} 个
              </text>
              {isMode && (
                <g transform="translate(40, -8)">
                  <rect x="0" y="0" width="26" height="16" rx="8" fill="#eab308" />
                  <text x="13" y="11.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff">
                    众
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Bottom 2 Cards: Median vs Mode */}
        <rect x="20" y="192" width="306" height="78" rx="10" fill={sorted ? '#eff6ff' : '#fef2f2'} stroke={sorted ? '#93c5fd' : '#fca5a5'} />
        <text x="36" y="216" fontSize="13" fontWeight="800" fill={sorted ? '#1d4ed8' : '#dc2626'}>
          中位数（位置代表）= {sorted ? median : '请先排序！'}
        </text>
        <text x="36" y="238" fontSize="12" fill="#334155">
          {!sorted
            ? '乱序时直接看中间会算错，务必先从小到大排序'
            : n % 2 === 1
              ? `共 7 个（奇数）⇒ 直接取正中间第 4 个：${median}`
              : `共 8 个（偶数）⇒ 取第 4、5 个平均：(${sortedArr[3]}+${sortedArr[4]})÷2 = ${median}`}
        </text>
        <text x="36" y="257" fontSize="11" fill="#64748b">
          中位数唯一，但偶数个时未必出现在原数据中
        </text>

        <rect x="338" y="192" width="306" height="78" rx="10" fill="#fefce8" stroke="#fde047" />
        <text x="354" y="216" fontSize="13" fontWeight="800" fill="#a16207">
          众数（频次冠军）= {ds.modeVal}
        </text>
        <text x="354" y="238" fontSize="12" fill="#334155">
          数值 {ds.modeVal} 出现了 {ds.modeCount} 次（全组最多！）
        </text>
        <text x="354" y="257" fontSize="11" fill="#64748b">
          注意：众数是数据本身（{ds.modeVal}），不是出现次数（{ds.modeCount}）！
        </text>
      </svg>

      {/* Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 10,
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 12,
          padding: '10px 14px',
          background: '#f8fafc',
          borderRadius: 10,
          border: '1px solid #e2e8f0',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          <button
            onClick={() => setKey('odd')}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: key === 'odd' ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: key === 'odd' ? '#eff6ff' : '#ffffff',
              color: key === 'odd' ? '#1d4ed8' : '#334155',
              fontWeight: key === 'odd' ? 700 : 500,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            奇数个（7个）
          </button>
          <button
            onClick={() => setKey('even')}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: key === 'even' ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: key === 'even' ? '#eff6ff' : '#ffffff',
              color: key === 'even' ? '#1d4ed8' : '#334155',
              fontWeight: key === 'even' ? 700 : 500,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            偶数个（8个）
          </button>
        </div>

        <button
          onClick={() => setSorted((s) => !s)}
          style={{
            padding: '6px 14px',
            borderRadius: 8,
            border: 'none',
            background: sorted ? '#64748b' : '#2563eb',
            color: '#ffffff',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          {sorted ? '恢复乱序对比' : '一键从小到大排序'}
        </button>
      </div>
    </div>
  );
}
