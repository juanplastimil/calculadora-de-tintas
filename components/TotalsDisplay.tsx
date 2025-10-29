import React, { useMemo } from 'react';
import type { ColorEntry } from '../types';

interface TotalsDisplayProps {
  entries: ColorEntry[];
}

const TotalsDisplay: React.FC<TotalsDisplayProps> = ({ entries }) => {
  const { totalPercentage, totalWeight } = useMemo(() => {
    return entries.reduce(
      (acc, entry) => {
        const percentage = parseFloat(entry.percentage) || 0;
        const weight = parseFloat(entry.weight) || 0;
        acc.totalPercentage += percentage;
        acc.totalWeight += weight;
        return acc;
      },
      { totalPercentage: 0, totalWeight: 0 }
    );
  }, [entries]);

  const percentageColor = useMemo(() => {
    if (totalPercentage === 100) return 'text-green-400';
    if (totalPercentage > 100) return 'text-red-400';
    return 'text-yellow-400';
  }, [totalPercentage]);

  return (
    <div className="bg-slate-800/50 rounded-lg p-4 mt-4 border border-slate-700 flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
      <div className="text-center sm:text-left">
        <span className="text-slate-400 font-medium">Porcentaje Total:</span>
        <span className={`ml-2 text-xl font-bold ${percentageColor}`}>
          {totalPercentage.toFixed(2)}%
        </span>
        {totalPercentage !== 100 && (
            <p className="text-xs text-slate-500">El total debe ser 100% para una fórmula correcta.</p>
        )}
      </div>
      <div className="text-center sm:text-right">
        <span className="text-slate-400 font-medium">Peso Total Estimado:</span>
        <span className="ml-2 text-xl font-bold text-teal-300">
          {totalWeight.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 3 })}kg
        </span>
      </div>
    </div>
  );
};

export default TotalsDisplay;