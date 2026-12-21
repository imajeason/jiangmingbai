'use client';

import React, { useState } from 'react';
import { Sparkles, AlertCircle, CheckCircle } from 'lucide-react';
import styles from '@/styles/animations.module.css';

export default function StudentIdCodingLab() {
  const [year, setYear] = useState(2024);
  const [classNum, setClassNum] = useState(3);
  const [studentNum, setStudentNum] = useState(15);
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [useGradeMode, setUseGradeMode] = useState(false);

  // 生成学号逻辑
  const currentYear = 2024;
  const grade = useGradeMode ? (currentYear - year + 3) : (year % 100);
  const classStr = String(classNum).padStart(2, '0');
  const studentStr = String(studentNum).padStart(2, '0');
  const genderCode = gender === 'male' ? '1' : '2';
  
  const yearPart = useGradeMode ? String(grade) : String(year % 100).padStart(2, '0');
  const studentId = `${yearPart}${classStr}${studentStr}${genderCode}`;

  // 唯一性检测
  const isUnique = !useGradeMode;

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={18} color="#2563eb" />
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e3a8a' }}>校园学号生成器</span>
      </div>

      {/* 控制面板 */}
      <div style={{ 
        padding: '20px', 
        background: '#f0f9ff', 
        borderRadius: '12px',
        marginBottom: '20px'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          {/* 入学年份选择 */}
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
              入学年份
            </label>
            <select 
              value={year} 
              onChange={(e) => setYear(Number(e.target.value))}
              style={{
                width: '100%',
                padding: '8px',
                borderRadius: '8px',
                border: '2px solid #3b82f6',
                fontSize: '14px'
              }}
            >
              <option value={2023}>2023年</option>
              <option value={2024}>2024年</option>
              <option value={2025}>2025年</option>
              <option value={2026}>2026年</option>
            </select>
          </div>

          {/* 班级选择 */}
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
              班级（1-12班）
            </label>
            <input
              type="range"
              min="1"
              max="12"
              value={classNum}
              onChange={(e) => setClassNum(Number(e.target.value))}
              style={{ width: '100%' }}
            />
            <div style={{ textAlign: 'center', fontWeight: 600, color: '#3b82f6' }}>
              {classNum}班
            </div>
          </div>

          {/* 班内序号 */}
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
              班内序号（1-45号）
            </label>
            <input
              type="range"
              min="1"
              max="45"
              value={studentNum}
              onChange={(e) => setStudentNum(Number(e.target.value))}
              style={{ width: '100%' }}
            />
            <div style={{ textAlign: 'center', fontWeight: 600, color: '#3b82f6' }}>
              {studentNum}号
            </div>
          </div>

          {/* 性别选择 */}
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
              性别
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => setGender('male')}
                style={{
                  flex: 1,
                  padding: '8px',
                  borderRadius: '8px',
                  border: gender === 'male' ? '2px solid #3b82f6' : '2px solid #d1d5db',
                  background: gender === 'male' ? '#dbeafe' : '#fff',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                男(1)
              </button>
              <button
                onClick={() => setGender('female')}
                style={{
                  flex: 1,
                  padding: '8px',
                  borderRadius: '8px',
                  border: gender === 'female' ? '2px solid #ec4899' : '2px solid #d1d5db',
                  background: gender === 'female' ? '#fce7f3' : '#fff',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                女(2)
              </button>
            </div>
          </div>
        </div>

        {/* 模式切换开关 */}
        <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <label style={{ fontWeight: 600, color: '#374151' }}>
            学号编码方式：
          </label>
          <button
            onClick={() => setUseGradeMode(!useGradeMode)}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: '2px solid #f59e0b',
              background: useGradeMode ? '#fef3c7' : '#fff',
              fontWeight: 600,
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            {useGradeMode ? '用当前年级（错误示范）' : '用入学年份（正确方式）'}
          </button>
        </div>
      </div>

      {/* SVG 学号卡片展示 */}
      <svg 
        viewBox="0 0 800 200" 
        width="100%" 
        style={{ maxHeight: '300px', marginBottom: '20px' }}
      >
        {/* 卡片背景 */}
        <rect x="50" y="40" width="700" height="120" rx="16" fill="#fefefe" stroke="#e5e7eb" strokeWidth="3" />
        
        {/* 学号各段 - 不同颜色 */}
        {/* 年份/年级部分 */}
        <rect x="80" y="70" width="120" height="60" rx="8" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" />
        <text x="140" y="95" textAnchor="middle" fontSize="24" fontWeight="bold" fill="#1e40af">
          {yearPart}
        </text>
        <text x="140" y="118" textAnchor="middle" fontSize="12" fill="#374151">
          {useGradeMode ? '年级' : '入学年份'}
        </text>

        {/* 班级部分 */}
        <rect x="220" y="70" width="100" height="60" rx="8" fill="#dcfce7" stroke="#10b981" strokeWidth="2" />
        <text x="270" y="95" textAnchor="middle" fontSize="24" fontWeight="bold" fill="#065f46">
          {classStr}
        </text>
        <text x="270" y="118" textAnchor="middle" fontSize="12" fill="#374151">
          班级
        </text>

        {/* 序号部分 */}
        <rect x="340" y="70" width="100" height="60" rx="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
        <text x="390" y="95" textAnchor="middle" fontSize="24" fontWeight="bold" fill="#92400e">
          {studentStr}
        </text>
        <text x="390" y="118" textAnchor="middle" fontSize="12" fill="#374151">
          序号
        </text>

        {/* 性别部分 */}
        <rect x="460" y="70" width="80" height="60" rx="8" fill="#fce7f3" stroke="#ec4899" strokeWidth="2" />
        <text x="500" y="95" textAnchor="middle" fontSize="24" fontWeight="bold" fill="#831843">
          {genderCode}
        </text>
        <text x="500" y="118" textAnchor="middle" fontSize="12" fill="#374151">
          性别
        </text>

        {/* 完整学号 */}
        <rect x="560" y="70" width="160" height="60" rx="8" fill="#f3e8ff" stroke="#a855f7" strokeWidth="2" />
        <text x="640" y="95" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#6b21a8">
          {studentId}
        </text>
        <text x="640" y="118" textAnchor="middle" fontSize="12" fill="#374151">
          完整学号
        </text>

        {/* 标题 */}
        <text x="400" y="25" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#1f2937">
          学号编码卡片
        </text>
      </svg>

      {/* 唯一性检测提示 */}
      <div style={{
        padding: '16px',
        background: isUnique ? '#dcfce7' : '#fee2e2',
        borderRadius: '12px',
        border: `2px solid ${isUnique ? '#10b981' : '#ef4444'}`,
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        {isUnique ? (
          <CheckCircle size={24} color="#059669" />
        ) : (
          <AlertCircle size={24} color="#dc2626" />
        )}
        <div>
          <div style={{ fontWeight: 700, color: isUnique ? '#065f46' : '#991b1b', marginBottom: '4px' }}>
            {isUnique ? '学号唯一性检测通过！' : '风险警告：用“当前年级”编码不合适！'}
          </div>
          <div style={{ fontSize: '14px', color: isUnique ? '#047857' : '#b91c1c' }}>
            {isUnique 
              ? '用入学年份固定不变，升级也不用换号，且全校每位同学唯一！'
              : '如果用当前年级，每升一年级全校都要改一次学号，还会导致历史档案重复混乱。'}
          </div>
        </div>
      </div>

      {/* 底部说明卡片 */}
      <div style={{
        padding: '20px',
        background: '#fef9e7',
        borderRadius: '12px',
        border: '2px solid #fbbf24'
      }}>
        <div style={{ fontWeight: 700, fontSize: 16, color: '#78350f', marginBottom: '12px' }}>
          💡 学号编码规则说明
        </div>
        <div style={{ fontSize: 14, lineHeight: 1.8, color: '#92400e' }}>
          <p style={{ margin: '8px 0' }}>
            <strong>正确方式：</strong>用入学年份（如24表示2024年入学）+ 班级 + 序号 + 性别码，这样每个学号都唯一。
          </p>
          <p style={{ margin: '8px 0' }}>
            <strong>错误示范：</strong>如果用当前年级，明年同一届同学的年级就变了，学号会重复！
          </p>
          <p style={{ margin: '8px 0' }}>
            <strong>前导补0：</strong>班级和序号不足两位时要在前面加0，保证位数统一（如3班→03班）。
          </p>
        </div>
      </div>
    </div>
  );
}