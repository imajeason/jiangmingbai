'use client';

import React, { useState } from 'react';

export default function FastestPhoneTreeLab() {
  const [minute, setMinute] = useState<number>(3);
  const [mode, setMode] = useState<'optimal' | 'single'>('optimal');

  const maxMinutes = 5;
  const rows = Array.from({ length: maxMinutes + 1 }, (_, t) => {
    const totalOptimal = Math.pow(2, t);
    const studentsOptimal = totalOptimal - 1;
    const totalSingle = 1 + t;
    const studentsSingle = t;
    return { t, totalOptimal, studentsOptimal, totalSingle, studentsSingle };
  });

  const cur = rows[minute];
  const displayStudents = mode === 'optimal' ? cur.studentsOptimal : cur.studentsSingle;
  const displayTotal = mode === 'optimal' ? cur.totalOptimal : cur.totalSingle;

  const nodesToShow = Math.min(displayTotal, 32);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={() => setMode('optimal')}
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              border: mode === 'optimal' ? '1.5px solid #059669' : '1px solid #cbd5e1',
              background: mode === 'optimal' ? '#059669' : '#f8fafc',
              color: mode === 'optimal' ? '#fff' : '#0f172a',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            最优方案（人人都打）
          </button>
          <button
            onClick={() => setMode('single')}
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              border: mode === 'single' ? '1.5px solid #64748b' : '1px solid #cbd5e1',
              background: mode === 'single' ? '#64748b' : '#f8fafc',
              color: mode === 'single' ? '#fff' : '#0f172a',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            普通方案（老师单打）
          </button>
        </div>

        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>第</span>
          {[0, 1, 2, 3, 4, 5].map((t) => (
            <button
              key={t}
              onClick={() => setMinute(t)}
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                border: minute === t ? '2px solid #2563eb' : '1px solid #cbd5e1',
                background: minute === t ? '#2563eb' : '#f8fafc',
                color: minute === t ? '#fff' : '#334155',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {t}
            </button>
          ))}
          <span style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>分钟</span>
        </div>
      </div>

      {/* Visual dot crowd */}
      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 14, border: '1px solid #e2e8f0', marginBottom: 14 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', marginBottom: 10 }}>
          第 {minute} 分钟结束时知道消息的人（红=老师，绿=新接到电话的队员，蓝=之前就知道的队员）
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {Array.from({ length: nodesToShow }).map((_, i) => {
            const isTeacher = i === 0;
            const prevTotal = minute === 0 ? 1 : mode === 'optimal' ? Math.pow(2, minute - 1) : minute;
            const isNew = !isTeacher && i >= prevTotal;
            return (
              <div
                key={i}
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  background: isTeacher ? '#ef4444' : isNew ? '#10b981' : '#3b82f6',
                  color: '#fff',
                  fontSize: 11,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {isTeacher ? '师' : i}
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 10, fontSize: 13.5, color: '#1e3a8a' }}>
          已知总数（含老师）：<strong>{displayTotal}</strong> 人 ｜ 已通知队员：<strong>{displayStudents}</strong> 人
          {mode === 'optimal' && `（公式：2^${minute} - 1 = ${displayStudents}）`}
        </div>
      </div>

      {/* Comparison table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: '#f1f5f9', color: '#0f172a' }}>
              <th style={{ padding: '7px 10px', border: '1px solid #cbd5e1' }}>时间</th>
              <th style={{ padding: '7px 10px', border: '1px solid #cbd5e1' }}>最优：已知总数(含师)</th>
              <th style={{ padding: '7px 10px', border: '1px solid #cbd5e1' }}>最优：通知队员(2^t-1)</th>
              <th style={{ padding: '7px 10px', border: '1px solid #cbd5e1' }}>普通：老师单打队员</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr
                key={r.t}
                onClick={() => setMinute(r.t)}
                style={{
                  background: r.t === minute ? '#dbeafe' : '#ffffff',
                  cursor: 'pointer',
                  textAlign: 'center',
                  fontWeight: r.t === minute ? 700 : 400,
                }}
              >
                <td style={{ padding: '6px 10px', border: '1px solid #cbd5e1' }}>第 {r.t} 分钟</td>
                <td style={{ padding: '6px 10px', border: '1px solid #cbd5e1' }}>{r.totalOptimal} 人</td>
                <td style={{ padding: '6px 10px', border: '1px solid #cbd5e1', color: '#047857' }}>{r.studentsOptimal} 人</td>
                <td style={{ padding: '6px 10px', border: '1px solid #cbd5e1', color: '#64748b' }}>{r.studentsSingle} 人</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
