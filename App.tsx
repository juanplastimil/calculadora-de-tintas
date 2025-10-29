import React, { useState, useCallback } from 'react';
import type { ColorEntry } from './types';
import Header from './components/Header';
import ColorInputRow from './components/ColorInputRow';
import TotalsDisplay from './components/TotalsDisplay';
import PlusIcon from './components/icons/PlusIcon';

const createEmptyEntry = (): ColorEntry => ({
  id: crypto.randomUUID(),
  name: '',
  percentage: '',
  weight: '',
});

const App: React.FC = () => {
  const [colorEntries, setColorEntries] = useState<ColorEntry[]>([
    createEmptyEntry(),
    createEmptyEntry(),
  ]);

  const handleAddColor = () => {
    setColorEntries([...colorEntries, createEmptyEntry()]);
  };

  const handleRemoveColor = (id: string) => {
    const newEntries = colorEntries.filter(entry => entry.id !== id);
    // After removing, we might need to recalculate if the base was removed
    recalculateWeights(newEntries, null);
  };
  
  const recalculateWeights = (entries: ColorEntry[], editedEntryId: string | null) => {
      // Find the base entry. Prioritize the one just edited if it has a weight.
      // Otherwise, find the first entry with a valid weight.
      const manuallyEditedBase = editedEntryId ? entries.find(e => e.id === editedEntryId && e.weight !== '' && !isNaN(parseFloat(e.weight))) : null;
      const firstValidBase = entries.find(e => e.weight !== '' && !isNaN(parseFloat(e.weight)));
      const baseEntry = manuallyEditedBase || firstValidBase;

      if (baseEntry && parseFloat(baseEntry.percentage) > 0) {
          const baseWeight = parseFloat(baseEntry.weight);
          const basePercentage = parseFloat(baseEntry.percentage);
          const weightPerPercent = baseWeight / basePercentage;

          const calculatedEntries = entries.map(entry => {
              // If this entry is the base for our calculation, keep its weight as is,
              // preserving the user's raw input (e.g., "1." or "1.5")
              if(entry.id === baseEntry.id) {
                return entry;
              }

              const percentage = parseFloat(entry.percentage);
              if (!isNaN(percentage) && percentage >= 0) {
                  const calculatedWeight = percentage * weightPerPercent;
                  return { ...entry, weight: calculatedWeight.toFixed(3) };
              }
              return { ...entry, weight: '' };
          });
          setColorEntries(calculatedEntries);
      } else {
          // No valid base. Clear all weights except for the one potentially being edited.
          const clearedEntries = entries.map(e => ({
              ...e,
              weight: (editedEntryId && e.id === editedEntryId) ? e.weight : ''
          }));
          setColorEntries(clearedEntries);
      }
  };


  const handleUpdateColor = useCallback((id: string, field: keyof ColorEntry, value: string) => {
    const updatedEntries = colorEntries.map(entry =>
      entry.id === id ? { ...entry, [field]: value } : entry
    );
    recalculateWeights(updatedEntries, id);
  }, [colorEntries]);

  const handleReset = () => {
    setColorEntries([createEmptyEntry(), createEmptyEntry()]);
  };

  return (
    <div className="min-h-screen text-slate-200 font-sans p-4">
      <div className="max-w-3xl mx-auto">
        <Header />
        <main className="mt-4 bg-slate-800/50 rounded-xl p-4 md:p-6 border border-slate-700 shadow-lg">
          <div className="grid grid-cols-12 gap-2 mb-4 px-2 text-slate-400 font-semibold text-sm">
            <div className="col-span-12 sm:col-span-5">Color</div>
            <div className="col-span-6 sm:col-span-3 text-right">Porcentaje</div>
            <div className="col-span-6 sm:col-span-3 text-right">Peso (kg)</div>
            <div className="col-span-12 sm:col-span-1"></div>
          </div>
          <div className="space-y-3">
            {colorEntries.map(entry => (
              <ColorInputRow
                key={entry.id}
                entry={entry}
                onUpdate={handleUpdateColor}
                onRemove={handleRemoveColor}
              />
            ))}
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between mt-6 pt-4 border-t border-slate-700 gap-4">
            <button
              onClick={handleAddColor}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200"
            >
              <PlusIcon className="w-5 h-5" />
              Añadir Color
            </button>
            <button
              onClick={handleReset}
              className="w-full sm:w-auto bg-slate-600 hover:bg-slate-500 text-slate-100 font-bold py-2 px-4 rounded-md transition-colors duration-200"
            >
              Reiniciar
            </button>
          </div>
        </main>
        {colorEntries.some(e => e.percentage || e.weight) && (
            <TotalsDisplay entries={colorEntries} />
        )}
      </div>
    </div>
  );
};

export default App;