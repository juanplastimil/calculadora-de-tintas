import React from 'react';
import type { ColorEntry } from '../types';
import TrashIcon from './icons/TrashIcon';

interface ColorInputRowProps {
  entry: ColorEntry;
  onUpdate: (id: string, field: keyof ColorEntry, value: string) => void;
  onRemove: (id:string) => void;
}

const ColorInputRow: React.FC<ColorInputRowProps> = ({ entry, onUpdate, onRemove }) => {
  const handleInputChange = (field: keyof ColorEntry, value: string) => {
    // Allow decimal points and prevent negative numbers for percentage and weight
    if (field === 'percentage' || field === 'weight') {
      if (value !== '' && (!/^\d*\.?\d*$/.test(value) || parseFloat(value) < 0)) {
        return;
      }
    }
    onUpdate(entry.id, field, value);
  };
  
  return (
    <div className="grid grid-cols-12 gap-2 items-center animate-fade-in">
      <div className="col-span-12 sm:col-span-5">
        <label htmlFor={`color-${entry.id}`} className="sr-only">Nombre del Color</label>
        <input
          id={`color-${entry.id}`}
          type="text"
          value={entry.name}
          onChange={(e) => handleInputChange('name', e.target.value)}
          placeholder="Nombre del Color"
          className="w-full bg-slate-800 border border-slate-600 rounded-md px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
      </div>
      <div className="col-span-6 sm:col-span-3">
        <label htmlFor={`percentage-${entry.id}`} className="sr-only">Porcentaje (%)</label>
        <div className="relative">
          <input
            id={`percentage-${entry.id}`}
            type="text" // Use text to allow trailing dot
            value={entry.percentage}
            onChange={(e) => handleInputChange('percentage', e.target.value)}
            placeholder="%"
            className="w-full bg-slate-800 border border-slate-600 rounded-md px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-400 text-right pr-7"
          />
          <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400">%</span>
        </div>
      </div>
      <div className="col-span-6 sm:col-span-3">
         <label htmlFor={`weight-${entry.id}`} className="sr-only">Peso (kg)</label>
         <div className="relative">
          <input
            id={`weight-${entry.id}`}
            type="text" // Use text to allow trailing dot
            value={entry.weight}
            onChange={(e) => handleInputChange('weight', e.target.value)}
            placeholder="Peso"
            className="w-full bg-slate-800 border border-slate-600 rounded-md px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-400 text-right pr-8"
          />
          <span className="absolute inset-y-0 right-0 flex items-center pr-2 text-slate-400">kg</span>
        </div>
      </div>
      <div className="col-span-12 sm:col-span-1 flex justify-end">
        <button
          onClick={() => onRemove(entry.id)}
          className="p-2 text-slate-400 hover:text-red-500 rounded-full hover:bg-slate-700 transition-colors duration-200"
          aria-label="Eliminar color"
        >
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default ColorInputRow;