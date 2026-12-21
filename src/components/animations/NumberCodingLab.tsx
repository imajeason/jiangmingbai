'use client';

import React, { useState } from 'react';
import { Sparkles, Info } from 'lucide-react';
import styles from '@/styles/animations.module.css';

const idCards = [
  { num: '110101200101151234', addr: '110101', birth: '20010115', office: '15', gender: '1', check: '4' },
  { num: '320106199508203456', addr: '320106', birth: '19950820', office: '34', gender: '5', check: '6' },
  { num: '440305201003087890', addr: '440305', birth: '20100308', office: '78', gender: '9', check: '0' },
];

const idSegments = [
  { key: 'addr', label: '地址码', start: 0, len: 6, color: '#3b82f6', desc: '前6位：省(2位)+市(2位)+县/区(2位)\n表示户籍所在地' },
  { key: 'birth', label: '出生日期', start: 6, len: 8, color: '#10b981', desc: '第7~14位：出生年月日\n格式：YYYYMMDD' },
  { key: 'office', label: '顺序码', start: 14, len: 2, color: '#f59e0b', desc: '第15~16位：派出所顺序码\n区分同一天同一地区出生的人' },
  { key: 'gender', label: '性别码', start: 16, len: 1, color: '#ec4899', desc: '第17位：奇数=男性\n偶数=女性' },
  { key: 'check', label: '校验码', start: 17, len: 1, color: '#8b5cf6', desc: '第18位：校验码(0~9或X)\n用于验证身份证真伪' },
];

const zipSegments = [
  { key: 'prov', label: '省/直辖市', start: 0, len: 2, color: '#3b82f6', desc: '前2位：省（自治区、直辖市）\n如10=北京 20=上海 51=广东' },
  { key: 'zone', label: '邮区', start: 2, len: 1, color: '#10b981', desc: '第3位：邮区代号\n表示省内的邮政大区' },
  { key: 'county', label: '县/市', start: 3, len: 1, color: '#f59e0b', desc: '第4位：县（市）邮局代号\n进一步缩小到具体区县' },
  { key: 'post', label: '投递局', start: 4, len: 2, color: '#8b5cf6', desc: '后2位（第5~6位）：投递局（所）\n决定具体送到哪个片区' },
];

const zipExamples = [
  { num: '100000', name: '北京市' },
  { num: '200000', name: '上海市' },
  { num: '510000', name: '广州市' },
];

export default function NumberCodingLab() {
  const [tab, setTab] = useState<'id' | 'zip'>('id');
  const [cardIdx, setCardIdx] = useState(0);
  const [activeSeg, setActiveSeg] = useState<string | null>('birth');
  const [zipIdx, setZipIdx] = useState(0);
  const [activeZipSeg, setActiveZipSeg] = useState<string | null>('prov');

  const card = idCards[cardIdx];
  const zipData = zipExamples[zipIdx];

  return (
    <div className={styles.labContainer} style={{ padding: 16, maxWidth: 700, margin: '0 auto' }}>
      <div className={styles.labToolbar} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>数字编码解密局</span>
      </div>

      {/* Tab Switch */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        <button
          onClick={() => { setTab('id'); setActiveSeg(null); }}
          style={{
            padding: '6px 16px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14,
            background: tab === 'id' ? '#3b82f6' : '#e5e7eb', color: tab === 'id' ? '#fff' : '#374151'
          }}
        >身份证解码器</button>
        <button
          onClick={() => { setTab('zip'); setActiveZipSeg(null); }}
          style={{
            padding: '6px 16px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14,
            background: tab === 'zip' ? '#3b82f6' : '#e5e7eb', color: tab === 'zip' ? '#fff' : '#374151'
          }}
        >邮政编码解剖台</button>
      </div>

      {tab === 'id' && (
        <div>
          {/* Example selector */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
            {idCards.map((c, i) => (
              <button key={i} onClick={() => { setCardIdx(i); setActiveSeg(null); }}
                style={{
                  padding: '4px 10px', borderRadius: 6, border: 'none', cursor: 'pointer', fontSize: 12,
                  background: cardIdx === i ? '#dbeafe' : '#f3f4f6', color: '#1e40af', fontWeight: cardIdx === i ? 700 : 400
                }}>示例{i + 1}</button>
            ))}
          </div>

          {/* SVG ID Card */}
          <svg viewBox="0 0 680 200" width="100%" style={{ maxHeight: 220, display: 'block', marginBottom: 10 }}>
            <rect x="10" y="10" width="660" height="180" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="340" y="38" textAnchor="middle" fontSize="13" fill="#64748b" fontWeight="600">点击彩色分段查看含义</text>

            {/* Segments */}
            {idSegments.map((seg) => {
              const x = 30 + seg.start * 34;
              const w = seg.len * 34 - 2;
              const isActive = activeSeg === seg.key;
              return (
                <g key={seg.key} onClick={() => setActiveSeg(isActive ? null : seg.key)} style={{ cursor: 'pointer' }}>
                  <rect x={x} y={55} width={w} height={40} rx={6}
                    fill={isActive ? seg.color : seg.color + '99'} stroke={seg.color} strokeWidth={isActive ? 2.5 : 1} />
                  <text x={x + w / 2} y={80} textAnchor="middle" fontSize="14" fill="#fff" fontWeight="700">
                    {card.num.slice(seg.start, seg.start + seg.len)}
                  </text>
                  <text x={x + w / 2} y={110} textAnchor="middle" fontSize="11" fill={seg.color} fontWeight="600">
                    {seg.label}
                  </text>
                </g>
              );
            })}

            {/* Info card */}
            {activeSeg && (
              <g>
                <rect x="30" y="125" width="620" height="55" rx="8" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1" />
                {idSegments.filter(s => s.key === activeSeg).map(seg => (
                  <text key={seg.key} x="45" y="148" fontSize="13" fill="#1e40af">
                    {seg.desc.split('\n').map((line, li) => (
                      <tspan key={li} x="45" dy={li === 0 ? 0 : 18}>{line}</tspan>
                    ))}
                  </text>
                ))}
              </g>
            )}
          </svg>

          {/* Conclusion */}
          <div style={{ background: '#fef3c7', borderRadius: 8, padding: '10px 14px', display: 'flex', alignItems: 'flex-start', gap: 8 }}>
            <Info size={16} color="#92400e" style={{ marginTop: 2, flexShrink: 0 }} />
            <span style={{ fontSize: 13, color: '#78350f', lineHeight: 1.6 }}>
              身份证号码共18位，每一位都有特定含义！编码让信息有序、唯一、可验证。
            </span>
          </div>
        </div>
      )}

      {tab === 'zip' && (
        <div>
          {/* Example selector */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
            {zipExamples.map((z, i) => (
              <button key={i} onClick={() => { setZipIdx(i); setActiveZipSeg(null); }}
                style={{
                  padding: '4px 10px', borderRadius: 6, border: 'none', cursor: 'pointer', fontSize: 12,
                  background: zipIdx === i ? '#d1fae5' : '#f3f4f6', color: '#065f46', fontWeight: zipIdx === i ? 700 : 400
                }}>{z.name}({z.num})</button>
            ))}
          </div>

          {/* SVG Zip Code */}
          <svg viewBox="0 0 680 190" width="100%" style={{ maxHeight: 200, display: 'block', marginBottom: 10 }}>
            <rect x="10" y="10" width="660" height="170" rx="12" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.5" />
            <text x="340" y="38" textAnchor="middle" fontSize="13" fill="#166534" fontWeight="600">邮政编码 {zipData.num} — 点击分段查看含义</text>

            {/* Segments */}
            {zipSegments.map((seg) => {
              const x = 80 + seg.start * 120;
              const w = seg.len * 120 - 4;
              const isActive = activeZipSeg === seg.key;
              return (
                <g key={seg.key} onClick={() => setActiveZipSeg(isActive ? null : seg.key)} style={{ cursor: 'pointer' }}>
                  <rect x={x} y={55} width={w} height={42} rx={8}
                    fill={isActive ? seg.color : seg.color + '88'} stroke={seg.color} strokeWidth={isActive ? 3 : 1.5} />
                  <text x={x + w / 2} y={82} textAnchor="middle" fontSize="18" fill="#fff" fontWeight="700">
                    {zipData.num.slice(seg.start, seg.start + seg.len)}
                  </text>
                  <text x={x + w / 2} y={114} textAnchor="middle" fontSize="12" fill={seg.color} fontWeight="600">
                    {seg.label}
                  </text>
                </g>
              );
            })}

            {/* Info card */}
            {activeZipSeg && (
              <g>
                <rect x="80" y="125" width="520" height="48" rx="8" fill="#ecfdf5" stroke="#6ee7b7" strokeWidth="1" />
                {zipSegments.filter(s => s.key === activeZipSeg).map(seg => (
                  <text key={seg.key} x="95" y="148" fontSize="13" fill="#065f46">
                    {seg.desc.split('\n').map((line, li) => (
                      <tspan key={li} x="95" dy={li === 0 ? 0 : 17}>{line}</tspan>
                    ))}
                  </text>
                ))}
              </g>
            )}
          </svg>

          {/* Conclusion */}
          <div style={{ background: '#d1fae5', borderRadius: 8, padding: '10px 14px', display: 'flex', alignItems: 'flex-start', gap: 8 }}>
            <Info size={16} color="#065f46" style={{ marginTop: 2, flexShrink: 0 }} />
            <span style={{ fontSize: 13, color: '#064e3b', lineHeight: 1.6 }}>
              邮政编码共6位，从大到小逐级划分区域，帮助邮件快速准确投递！
            </span>
          </div>
        </div>
      )}
    </div>
  );
}