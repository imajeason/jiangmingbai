'use client';

import React, { useState } from 'react';

const DATASETS = [
  {
    name: '一周最高气温（℃）',
    labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
    seriesA: { name: '北京', color: '#2563eb', values: [18, 21, 26, 24, 24, 29, 25] },
    seriesB: { name: '上海', color: '#f59e0b', values: [22, 23, 24, 27, 25, 26, 28] },
  },
  {
    name: '小明的跳绳成绩（下/分钟）',
    labels: ['第1周', '第2周', '第3周', '第4周', '第5周', '第6周', '第7周'],
    seriesA: { name: '小明', color: '#059669', values: [95, 108, 112, 130, 128, 145, 152] },
    seriesB: { name: '小红', color: '#db2777', values: [110, 114, 118, 122, 126, 132, 136] },
  },
];

export default function LineChartG5Lab() {
  const [dsIdx, setDsIdx] = useState<number>(0);
  const [showCompare, setShowCompare] = useState<boolean>(false);
  const [chartType, setChartType] = useState<'line' | 'bar'>('line');
  const [activeIdx, setActiveIdx] = useState<number>(2);

  const ds = DATASETS[dsIdx];
  const allVals = showCompare ? [...ds.seriesA.values, ...ds.seriesB.values] : ds.seriesA.values;
  const minVal = Math.floor((Math.min(...allVals) - 4) / 10) * 10;
  const maxVal = Math.ceil((Math.max(...allVals) + 6) / 10) * 10;

  const w = 540;
  const h = 230;
  const padL = 48;
  const padR = 24;
  const padT = 26;
  const padB = 38;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const xPos = (i: number) => padL + (i / (ds.labels.length - 1)) * plotW;
  const yPos = (v: number) => padT + ((maxVal - v) / Math.max(1, maxVal - minVal)) * plotH;

  const ticks = 4;
  const tickVals = Array.from({ length: ticks + 1 }, (_, i) => Math.round(minVal + ((maxVal - minVal) * i) / ticks));

  const diffText = (i: number) => {
    if (i === 0) return '起点数据，无前一项可比较。';
    const d = ds.seriesA.values[i] - ds.seriesA.values[i - 1];
    if (d > 0) return `从 ${ds.labels[i - 1]} 到 ${ds.labels[i]}：增加了 ${d}（折线上升 ↑）`;
    if (d < 0) return `从 ${ds.labels[i - 1]} 到 ${ds.labels[i]}：减少了 ${Math.abs(d)}（折线下降 ↓）`;
    return `从 ${ds.labels[i - 1]} 到 ${ds.labels[i]}：保持不变（折线水平 →）`;
  };

  const makePoints = (vals: number[]) => vals.map((v, i) => `${xPos(i)},${yPos(v)}`).join(' ');

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {DATASETS.map((d, i) => (
            <button
              key={d.name}
              onClick={() => {
                setDsIdx(i);
                setActiveIdx(2);
              }}
              style={{
                padding: '6px 12px',
                borderRadius: 999,
                border: dsIdx === i ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                background: dsIdx === i ? '#2563eb' : '#f8fafc',
                color: dsIdx === i ? '#fff' : '#0f172a',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {d.name}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button
            onClick={() => setChartType((t) => (t === 'line' ? 'bar' : 'line'))}
            style={{ padding: '6px 10px', borderRadius: 8, border: '1px solid #cbd5e1', background: '#f1f5f9', fontSize: 12.5, fontWeight: 600, cursor: 'pointer', color: '#0f172a' }}
          >
            切换为{chartType === 'line' ? '条形图对比' : '折线统计图'}
          </button>
          <button
            onClick={() => setShowCompare((c) => !c)}
            style={{
              padding: '6px 10px',
              borderRadius: 8,
              border: `1px solid ${showCompare ? '#f59e0b' : '#cbd5e1'}`,
              background: showCompare ? '#fef3c7' : '#f8fafc',
              fontSize: 12.5,
              fontWeight: 600,
              cursor: 'pointer',
              color: showCompare ? '#92400e' : '#334155',
            }}
          >
            {showCompare ? '隐藏复式对比' : '开启复式折线'}
          </button>
        </div>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0' }}>
        <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Grid lines */}
          {tickVals.map((tv) => {
            const y = yPos(tv);
            return (
              <g key={tv}>
                <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="#e2e8f0" strokeDasharray="4 4" />
                <text x={padL - 8} y={y + 4} textAnchor="end" fontSize={11} fill="#64748b">
                  {tv}
                </text>
              </g>
            );
          })}
          {/* Axes */}
          <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#64748b" strokeWidth={1.5} />
          <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#64748b" strokeWidth={1.5} />

          {/* Bars or Lines */}
          {chartType === 'bar' ? (
            ds.seriesA.values.map((v, i) => {
              const bw = showCompare ? 18 : 28;
              const cx = xPos(i);
              const by = yPos(v);
              const bh = h - padB - by;
              const bVal = ds.seriesB.values[i];
              const byB = yPos(bVal);
              const bhB = h - padB - byB;
              return (
                <g key={i} onClick={() => setActiveIdx(i)} style={{ cursor: 'pointer' }}>
                  <rect
                    x={showCompare ? cx - bw - 2 : cx - bw / 2}
                    y={by}
                    width={bw}
                    height={bh}
                    rx={3}
                    fill={ds.seriesA.color}
                    opacity={activeIdx === i ? 1 : 0.72}
                  />
                  {showCompare && (
                    <rect
                      x={cx + 2}
                      y={byB}
                      width={bw}
                      height={bhB}
                      rx={3}
                      fill={ds.seriesB.color}
                      opacity={activeIdx === i ? 1 : 0.72}
                    />
                  )}
                </g>
              );
            })
          ) : (
            <>
              <polyline fill="none" stroke={ds.seriesA.color} strokeWidth={3} points={makePoints(ds.seriesA.values)} />
              {showCompare && (
                <polyline
                  fill="none"
                  stroke={ds.seriesB.color}
                  strokeWidth={2.5}
                  strokeDasharray="6 4"
                  points={makePoints(ds.seriesB.values)}
                />
              )}
              {ds.seriesA.values.map((v, i) => {
                const cx = xPos(i);
                const cy = yPos(v);
                return (
                  <g key={`a-${i}`} onClick={() => setActiveIdx(i)} style={{ cursor: 'pointer' }}>
                    <circle cx={cx} cy={cy} r={activeIdx === i ? 7 : 5} fill="#fff" stroke={ds.seriesA.color} strokeWidth={3} />
                    <text x={cx} y={cy - 11} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ds.seriesA.color}>
                      {v}
                    </text>
                  </g>
                );
              })}
              {showCompare &&
                ds.seriesB.values.map((v, i) => {
                  const cx = xPos(i);
                  const cy = yPos(v);
                  return (
                    <g key={`b-${i}`}>
                      <circle cx={cx} cy={cy} r={4.5} fill={ds.seriesB.color} />
                      <text x={cx} y={cy + 16} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ds.seriesB.color}>
                        {v}
                      </text>
                    </g>
                  );
                })}
            </>
          )}

          {/* X Labels */}
          {ds.labels.map((lb, i) => (
            <text
              key={lb}
              x={xPos(i)}
              y={h - padB + 18}
              textAnchor="middle"
              fontSize={12}
              fontWeight={activeIdx === i ? 700 : 500}
              fill={activeIdx === i ? '#0f172a' : '#475569'}
              onClick={() => setActiveIdx(i)}
              style={{ cursor: 'pointer' }}
            >
              {lb}
            </text>
          ))}
        </svg>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5, display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between' }}>
        <span>
          <strong>{ds.seriesA.name} · {ds.labels[activeIdx]}：</strong>{ds.seriesA.values[activeIdx]}
        </span>
        <span>{diffText(activeIdx)}</span>
      </div>
    </div>
  );
}
