import React, { useState } from 'react';
import { Delete } from 'lucide-react';

interface CalculatorProps {
  onUnlock: () => void;
}

const CalculatorMode: React.FC<CalculatorProps> = ({ onUnlock }) => {
  const [display, setDisplay] = useState('0');
  const SAFE_CODE = '1111'; // The secret code to unlock the app

  const handlePress = (val: string) => {
    if (display === '0') setDisplay(val);
    else setDisplay(display + val);

    // Check code continuously
    const currentInput = display === '0' ? val : display + val;
    if (currentInput.includes(SAFE_CODE)) {
      onUnlock();
    }
  };

  const handleClear = () => setDisplay('0');
  const handleDelete = () => setDisplay(display.length > 1 ? display.slice(0, -1) : '0');

  const calcBtnClass = "bg-gray-800 text-white text-2xl h-20 rounded-full hover:bg-gray-700 active:bg-gray-600 transition flex items-center justify-center font-light";
  const opBtnClass = "bg-orange-500 text-white text-2xl h-20 rounded-full hover:bg-orange-400 active:bg-orange-600 transition flex items-center justify-center font-medium";
  const topBtnClass = "bg-gray-300 text-black text-xl h-20 rounded-full hover:bg-gray-200 active:bg-white transition flex items-center justify-center font-medium";

  return (
    <div className="h-screen bg-black flex flex-col p-4 pb-12">
      <div className="flex-1 flex items-end justify-end p-6">
        <span className="text-white text-6xl font-light tracking-tight truncate">{display}</span>
      </div>
      
      <div className="grid grid-cols-4 gap-4">
        <button onClick={handleClear} className={topBtnClass}>AC</button>
        <button onClick={handleDelete} className={topBtnClass}><Delete size={24}/></button>
        <button className={topBtnClass}>%</button>
        <button className={opBtnClass}>÷</button>

        {['7', '8', '9'].map(n => (
          <button key={n} onClick={() => handlePress(n)} className={calcBtnClass}>{n}</button>
        ))}
        <button className={opBtnClass}>×</button>

        {['4', '5', '6'].map(n => (
          <button key={n} onClick={() => handlePress(n)} className={calcBtnClass}>{n}</button>
        ))}
        <button className={opBtnClass}>-</button>

        {['1', '2', '3'].map(n => (
          <button key={n} onClick={() => handlePress(n)} className={calcBtnClass}>{n}</button>
        ))}
        <button className={opBtnClass}>+</button>

        <button onClick={() => handlePress('0')} className={`${calcBtnClass} col-span-2 rounded-[50px] pl-8 justify-start`}>0</button>
        <button className={calcBtnClass}>,</button>
        <button className={opBtnClass}>=</button>
      </div>

      <div className="mt-8 text-center text-gray-600 text-[10px]">
        Calculatrice v2.1.0 - Tapez le code secret pour déverrouiller
      </div>
    </div>
  );
};

export default CalculatorMode;