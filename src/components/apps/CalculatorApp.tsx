import React, { useState } from 'react';

export const CalculatorApp: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [prevVal, setPrevVal] = useState<number | null>(null);
  const [op, setOp] = useState<string | null>(null);
  const [resetNext, setResetNext] = useState(false);

  const pressDigit = (d: string) => {
    if (resetNext || display === '0') {
      setDisplay(d === '.' ? '0.' : d);
      setResetNext(false);
    } else {
      if (d === '.' && display.includes('.')) return;
      setDisplay(display + d);
    }
  };

  const applyOp = (nextOp: string) => {
    const current = parseFloat(display);
    if (prevVal !== null && op && !resetNext) {
      const res = compute(prevVal, current, op);
      setDisplay(String(res));
      setPrevVal(res);
    } else {
      setPrevVal(current);
    }
    setOp(nextOp);
    setResetNext(true);
  };

  const compute = (a: number, b: number, operator: string): number => {
    switch (operator) {
      case '+':
        return a + b;
      case '-':
        return a - b;
      case '×':
        return a * b;
      case '÷':
        return b === 0 ? 0 : Number((a / b).toFixed(8));
      default:
        return b;
    }
  };

  const pressEqual = () => {
    if (prevVal === null || !op) return;
    const res = compute(prevVal, parseFloat(display), op);
    setDisplay(String(res));
    setPrevVal(null);
    setOp(null);
    setResetNext(true);
  };

  const clear = () => {
    setDisplay('0');
    setPrevVal(null);
    setOp(null);
    setResetNext(false);
  };

  const buttons = [
    ['C', '±', '%', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '='],
  ];

  const handleBtn = (label: string) => {
    if (label === 'C') return clear();
    if (label === '±') return setDisplay(String(-parseFloat(display)));
    if (label === '%') return setDisplay(String(parseFloat(display) / 100));
    if (['+', '-', '×', '÷'].includes(label)) return applyOp(label);
    if (label === '=') return pressEqual();
    pressDigit(label);
  };

  return (
    <div dir="ltr" className="flex flex-col h-full bg-slate-50 dark:bg-slate-900 p-4 select-none">
      <div className="mb-3 p-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-right">
        <div className="text-[11px] font-mono text-slate-400 h-4">
          {prevVal !== null && op ? `${prevVal} ${op}` : ''}
        </div>
        <div className="text-3xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100 truncate">
          {display}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 flex-1">
        {buttons.flat().map((btn) => {
          const isZero = btn === '0';
          const isOp = ['÷', '×', '-', '+', '='].includes(btn);
          return (
            <button
              key={btn}
              onClick={() => handleBtn(btn)}
              className={`${isZero ? 'col-span-2' : ''} rounded-lg text-sm font-medium transition-colors ${
                btn === '='
                  ? 'bg-amber-600 text-white hover:bg-amber-700'
                  : isOp
                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-slate-300 dark:hover:bg-slate-700'
                  : 'bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {btn}
            </button>
          );
        })}
      </div>
    </div>
  );
};
