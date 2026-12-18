'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, RotateCcw, CheckCircle2 } from 'lucide-react';
import styles from '@/styles/animations.module.css';

interface Product {
  id: string;
  name: string;
  price: number;
  color: string;
  mnemonic: string;
}

const PRODUCTS: Product[] = [
  { id: 'pencil', name: '铅笔', price: 2, color: '#F59E0B', mnemonic: '' },
  { id: 'notebook', name: '笔记本', price: 5, color: '#3B82F6', mnemonic: '' },
  { id: 'pencilcase', name: '文具盒', price: 8, color: '#8B5CF6', mnemonic: '' },
  { id: 'crayons', name: '彩笔', price: 6, color: '#EF4444', mnemonic: '' },
];

const PAYMENT_OPTIONS = [
  { label: '刚好付清', value: 0 },
  { label: '付50元', value: 50 },
  { label: '付100元', value: 100 },
];

function getMnemonic(a: number, b: number): string {
  const mnemonics: Record<string, string> = {
    '2_2': '二二得四', '2_3': '二三得六', '2_4': '二四得八', '2_5': '二五一十', '2_6': '二六十二',
    '5_2': '二五一十', '5_3': '三五十五', '5_4': '四五二十', '5_5': '五五二十五', '5_6': '五六三十',
    '8_2': '二八十六', '8_3': '三八二十四', '8_4': '四八三十二', '8_5': '五八四十', '8_6': '六八四十八',
    '6_2': '二六十二', '6_3': '三六十八', '6_4': '四六二十四', '6_5': '五六三十', '6_6': '六六三十六',
  };
  const key1 = `${a}_${b}`;
  const key2 = `${b}_${a}`;
  return mnemonics[key1] || mnemonics[key2] || '';
}

function drawPencil(x: number, y: number, scale: number) {
  const s = scale;
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={0} y={4 * s} width={36 * s} height={12 * s} rx={2} fill="#FBBF24" />
      <polygon points={`${36 * s},${4 * s} ${44 * s},${10 * s} ${36 * s},${16 * s}`} fill="#F97316" />
      <rect x={-4 * s} y={5 * s} width={6 * s} height={10 * s} rx={1} fill="#EC4899" />
      <line x1={8 * s} y1={5 * s} x2={8 * s} y2={15 * s} stroke="#D97706" strokeWidth={1} />
    </g>
  );
}

function drawNotebook(x: number, y: number, scale: number) {
  const s = scale;
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={0} y={0} width={32 * s} height={40 * s} rx={3} fill="#60A5FA" />
      <rect x={4 * s} y={0} width={28 * s} height={40 * s} rx={2} fill="#93C5FD" />
      <line x1={10 * s} y1={8 * s} x2={26 * s} y2={8 * s} stroke="#3B82F6" strokeWidth={1.5} />
      <line x1={10 * s} y1={14 * s} x2={26 * s} y2={14 * s} stroke="#3B82F6" strokeWidth={1.5} />
      <line x1={10 * s} y1={20 * s} x2={26 * s} y2={20 * s} stroke="#3B82F6" strokeWidth={1.5} />
      <line x1={10 * s} y1={26 * s} x2={22 * s} y2={26 * s} stroke="#3B82F6" strokeWidth={1.5} />
    </g>
  );
}

function drawPencilCase(x: number, y: number, scale: number) {
  const s = scale;
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={0} y={6 * s} width={44 * s} height={24 * s} rx={8} fill="#A78BFA" />
      <rect x={2 * s} y={8 * s} width={40 * s} height={20 * s} rx={6} fill="#C4B5FD" />
      <line x1={4 * s} y1={18 * s} x2={40 * s} y2={18 * s} stroke="#7C3AED" strokeWidth={2} />
      <circle cx={22 * s} cy={18 * s} r={3 * s} fill="#7C3AED" />
    </g>
  );
}

function drawCrayons(x: number, y: number, scale: number) {
  const s = scale;
  const colors = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6'];
  return (
    <g transform={`translate(${x},${y})`}>
      {colors.map((c, i) => (
        <g key={i}>
          <rect x={i * 10 * s} y={4 * s} width={8 * s} height={32 * s} rx={2} fill={c} />
          <polygon
            points={`${i * 10 * s},${4 * s} ${(i * 10 + 4) * s},${0} ${((i + 1) * 10) * s},${4 * s}`}
            fill={c}
          />
        </g>
      ))}
    </g>
  );
}

function ProductIcon({ productId, x, y, scale }: { productId: string; x: number; y: number; scale: number }) {
  switch (productId) {
    case 'pencil': return drawPencil(x, y, scale);
    case 'notebook': return drawNotebook(x, y, scale);
    case 'pencilcase': return drawPencilCase(x, y, scale);
    case 'crayons': return drawCrayons(x, y, scale);
    default: return null;
  }
}

export default function MultiplicationShoppingLab() {
  const [selectedProductIndex, setSelectedProductIndex] = useState(0);
  const [quantity, setQuantity] = useState(3);
  const [paymentIndex, setPaymentIndex] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const selectedProduct = PRODUCTS[selectedProductIndex];
  const totalPrice = selectedProduct.price * quantity;
  const paymentValue = PAYMENT_OPTIONS[paymentIndex].value;
  const actualPayment = paymentValue === 0 ? totalPrice : paymentValue;
  const change = actualPayment - totalPrice;
  const notEnough = change < 0;
  const mnemonic = getMnemonic(selectedProduct.price, quantity);

  useEffect(() => {
    setShowResult(false);
    const timer = setTimeout(() => setShowResult(true), 300);
    return () => clearTimeout(timer);
  }, [selectedProductIndex, quantity, paymentIndex]);

  const handleReset = () => {
    setSelectedProductIndex(0);
    setQuantity(3);
    setPaymentIndex(0);
    setShowResult(false);
  };

  const renderShelf = () => {
    return (
      <g>
        {/* Shelf background */}
        <rect x={20} y={15} width={680} height={90} rx={10} fill="#FEF3C7" stroke="#F59E0B" strokeWidth={2} />
        <text x={360} y={38} textAnchor="middle" fontSize={16} fontWeight="bold" fill="#92400E">
          迷你文具店货架
        </text>
        {/* Product slots */}
        {PRODUCTS.map((product, index) => {
          const slotX = 50 + index * 170;
          const isSelected = index === selectedProductIndex;
          return (
            <g key={product.id} onClick={() => setSelectedProductIndex(index)} style={{ cursor: 'pointer' }}>
              <rect
                x={slotX}
                y={45}
                width={140}
                height={52}
                rx={8}
                fill={isSelected ? '#DBEAFE' : '#FFFFFF'}
                stroke={isSelected ? '#3B82F6' : '#D1D5DB'}
                strokeWidth={isSelected ? 3 : 1}
              />
              <ProductIcon productId={product.id} x={slotX + 10} y={52} scale={0.7} />
              <text x={slotX + 65} y={68} textAnchor="middle" fontSize={13} fontWeight="bold" fill="#1F2937">
                {product.name}
              </text>
              <text x={slotX + 65} y={88} textAnchor="middle" fontSize={14} fontWeight="bold" fill={product.color}>
                {product.price}元/件
              </text>
            </g>
          );
        })}
      </g>
    );
  };

  const renderProductQueue = () => {
    const startX = 30;
    const cardWidth = 80;
    const gap = 10;
    return (
      <g>
        <text x={20} y={125} fontSize={14} fontWeight="bold" fill="#374151">
          购买清单（共{quantity}件）：
        </text>
        {Array.from({ length: quantity }).map((_, i) => {
          const cx = startX + i * (cardWidth + gap);
          return (
            <g key={i}>
              <rect x={cx} y={132} width={cardWidth} height={60} rx={6} fill="#F0FDF4" stroke="#86EFAC" strokeWidth={1.5} />
              <ProductIcon productId={selectedProduct.id} x={cx + 20} y={138} scale={0.55} />
              <text x={cx + cardWidth / 2} y={184} textAnchor="middle" fontSize={11} fill="#166534">
                {selectedProduct.price}元
              </text>
            </g>
          );
        })}
      </g>
    );
  };

  const renderCalculationArea = () => {
    const leftX = 20;
    const rightX = 375;
    const areaY = 210;
    const areaWidth = 335;
    const areaHeight = 195;

    return (
      <g>
        {/* Left panel - Calculate total */}
        <rect x={leftX} y={areaY} width={areaWidth} height={areaHeight} rx={10} fill="#EFF6FF" stroke="#93C5FD" strokeWidth={2} />
        <text x={leftX + areaWidth / 2} y={areaY + 24} textAnchor="middle" fontSize={15} fontWeight="bold" fill="#1E40AF">
          求总价
        </text>

        {/* Formula */}
        <text x={leftX + 20} y={areaY + 55} fontSize={16} fill="#1F2937">
          {selectedProduct.price}元 × {quantity}件 = ？
        </text>

        {/* Multiplication expression */}
        <rect x={leftX + 20} y={areaY + 65} width={295} height={40} rx={8} fill="#DBEAFE" />
        <text x={leftX + areaWidth / 2} y={areaY + 91} textAnchor="middle" fontSize={20} fontWeight="bold" fill="#1D4ED8">
          {selectedProduct.price} × {quantity} = {totalPrice}（元）
        </text>

        {/* Mnemonic */}
        <rect x={leftX + 20} y={areaY + 115} width={295} height={36} rx={8} fill="#FEF9C3" stroke="#FBBF24" strokeWidth={1.5} />
        <text x={leftX + areaWidth / 2} y={areaY + 139} textAnchor="middle" fontSize={16} fontWeight="bold" fill="#92400E">
          口诀：{mnemonic}
        </text>

        {/* Total highlight */}
        <rect x={leftX + 20} y={areaY + 158} width={295} height={30} rx={6} fill="#D1FAE5" />
        <text x={leftX + areaWidth / 2} y={areaY + 179} textAnchor="middle" fontSize={15} fontWeight="bold" fill="#065F46">
          总价 = {totalPrice}元
        </text>

        {/* Right panel - Calculate change */}
        <rect x={rightX} y={areaY} width={areaWidth} height={areaHeight} rx={10} fill={notEnough ? '#FEF2F2' : '#F0FDF4'} stroke={notEnough ? '#FCA5A5' : '#86EFAC'} strokeWidth={2} />
        <text x={rightX + areaWidth / 2} y={areaY + 24} textAnchor="middle" fontSize={15} fontWeight="bold" fill={notEnough ? '#991B1B' : '#166534'}>
          算找零
        </text>

        {/* Payment info */}
        <text x={rightX + 20} y={areaY + 55} fontSize={14} fill="#374151">
          付出：{actualPayment}元（{PAYMENT_OPTIONS[paymentIndex].label}）
        </text>

        {/* Subtraction formula */}
        <rect x={rightX + 20} y={areaY + 65} width={295} height={40} rx={8} fill={notEnough ? '#FEE2E2' : '#DCFCE7'} />
        <text x={rightX + areaWidth / 2} y={areaY + 91} textAnchor="middle" fontSize={18} fontWeight="bold" fill={notEnough ? '#DC2626' : '#166534'}>
          {actualPayment} − {totalPrice} = {Math.abs(change)}（元）
        </text>

        {/* Result */}
        {notEnough ? (
          <g>
            <rect x={rightX + 20} y={areaY + 115} width={295} height={70} rx={8} fill="#FEE2E2" stroke="#EF4444" strokeWidth={2} />
            <text x={rightX + areaWidth / 2} y={areaY + 142} textAnchor="middle" fontSize={16} fontWeight="bold" fill="#DC2626">
              钱不够！还差 {-change} 元
            </text>
            <text x={rightX + areaWidth / 2} y={areaY + 168} textAnchor="middle" fontSize={13} fill="#991B1B">
              需要再付 {-change} 元才够哦
            </text>
          </g>
        ) : (
          <g>
            <rect x={rightX + 20} y={areaY + 115} width={295} height={70} rx={8} fill="#D1FAE5" stroke="#34D399" strokeWidth={2} />
            {change === 0 ? (
              <text x={rightX + areaWidth / 2} y={areaY + 150} textAnchor="middle" fontSize={16} fontWeight="bold" fill="#065F46">
                刚好付清，不用找零！
              </text>
            ) : (
              <>
                <text x={rightX + areaWidth / 2} y={areaY + 145} textAnchor="middle" fontSize={16} fontWeight="bold" fill="#065F46">
                  应找回：{change} 元
                </text>
                <text x={rightX + areaWidth / 2} y={areaY + 170} textAnchor="middle" fontSize={13} fill="#047857">
                  {actualPayment} − {totalPrice} = {change}
                </text>
              </>
            )}
          </g>
        )}
      </g>
    );
  };

  return (
    <div className={styles.labContainer}>
      <div className={styles.labToolbar}>
        <Sparkles size={20} />
        <span style={{ fontWeight: 'bold', fontSize: 16 }}>乘法购物小达人</span>
        <button
          className={styles.controlBtn}
          onClick={handleReset}
          title="重置"
        >
          <RotateCcw size={16} />
          <span>重置</span>
        </button>
      </div>

      <div className={styles.canvasWrapper}>
        <svg viewBox="0 0 720 420" width="100%" height="100%" style={{ display: 'block' }}>
          {/* Background */}
          <rect x={0} y={0} width={720} height={420} fill="#FFFBEB" rx={8} />

          {renderShelf()}
          {renderProductQueue()}
          {renderCalculationArea()}

          {showResult && (
            <g>
              <circle cx={700} cy={15} r={0} fill="#34D399" opacity={0.3}>
                <animate attributeName="r" from="0" to="20" dur="0.5s" fill="freeze" />
              </circle>
            </g>
          )}
        </svg>
      </div>

      {/* Controls below SVG */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '12px 0', alignItems: 'center' }}>
        <span style={{ fontWeight: 'bold', fontSize: 14, color: '#374151' }}>购买数量：</span>
        {[2, 3, 4, 5, 6].map((q) => (
          <button
            key={q}
            className={quantity === q ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => setQuantity(q)}
          >
            {q}件
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '4px 0', alignItems: 'center' }}>
        <span style={{ fontWeight: 'bold', fontSize: 14, color: '#374151' }}>付款金额：</span>
        {PAYMENT_OPTIONS.map((opt, index) => (
          <button
            key={opt.label}
            className={paymentIndex === index ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => setPaymentIndex(index)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '4px 0', alignItems: 'center' }}>
        <span style={{ fontWeight: 'bold', fontSize: 14, color: '#374151' }}>选择商品：</span>
        {PRODUCTS.map((product, index) => (
          <button
            key={product.id}
            className={selectedProductIndex === index ? styles.controlBtnActive : styles.controlBtn}
            onClick={() => setSelectedProductIndex(index)}
          >
            {product.name}（{product.price}元）
          </button>
        ))}
      </div>

      {/* Summary */}
      <div style={{
        marginTop: 8,
        padding: '10px 16px',
        borderRadius: 8,
        background: notEnough ? '#FEF2F2' : '#F0FDF4',
        border: `2px solid ${notEnough ? '#FCA5A5' : '#86EFAC'}`,
        fontSize: 14,
        color: notEnough ? '#991B1B' : '#166534',
        fontWeight: 'bold',
      }}>
        <CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
        {notEnough
          ? `买${quantity}件${selectedProduct.name}需要${totalPrice}元，付${actualPayment}元还差${-change}元！`
          : change === 0
            ? `买${quantity}件${selectedProduct.name}共${totalPrice}元，刚好付清！`
            : `买${quantity}件${selectedProduct.name}共${totalPrice}元，付${actualPayment}元找回${change}元！`
        }
      </div>
    </div>
  );
}