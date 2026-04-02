'use client';

import React, { useState } from 'react';
import { ChargeData } from '@/lib/physics';

interface PlacementModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (config: {
    referenceId: string;
    axis: 'x' | 'y';
    direction: 'positive' | 'negative';
    distance: number;
  }) => void;
  existingCharges: ChargeData[];
  chargeType: 'positive' | 'negative';
}

export const PlacementModal: React.FC<PlacementModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  existingCharges,
  chargeType,
}) => {
  const [referenceId, setReferenceId] = useState(existingCharges[0]?.id || '');
  const [axis, setAxis] = useState<'x' | 'y'>('x');
  const [direction, setDirection] = useState<'positive' | 'negative'>('positive');
  const [distance, setDistance] = useState(100);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-zinc-100 dark:border-zinc-800">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
            Posicionar Carga {chargeType === 'positive' ? 'Positiva (+)' : 'Negativa (-)'}
          </h2>
          <p className="text-sm text-zinc-500 mt-1">
            Define la ubicación relativa a otra carga.
          </p>
        </div>

        <div className="p-6 space-y-4">
          {/* Referencia */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
              Carga de Referencia
            </label>
            <select
              value={referenceId}
              onChange={(e) => setReferenceId(e.target.value)}
              className="w-full p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {existingCharges.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.id} ({c.strength > 0 ? '+' : '-'})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Eje */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Eje
              </label>
              <div className="flex p-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                <button
                  onClick={() => setAxis('x')}
                  className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${
                    axis === 'x' 
                      ? 'bg-white dark:bg-zinc-700 shadow-sm text-blue-600 dark:text-blue-400' 
                      : 'text-zinc-500'
                  }`}
                >
                  Eje X
                </button>
                <button
                  onClick={() => setAxis('y')}
                  className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${
                    axis === 'y' 
                      ? 'bg-white dark:bg-zinc-700 shadow-sm text-blue-600 dark:text-blue-400' 
                      : 'text-zinc-500'
                  }`}
                >
                  Eje Y
                </button>
              </div>
            </div>

            {/* Dirección */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Dirección
              </label>
              <div className="flex p-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                <button
                  onClick={() => setDirection('positive')}
                  className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${
                    direction === 'positive' 
                      ? 'bg-white dark:bg-zinc-700 shadow-sm text-blue-600 dark:text-blue-400' 
                      : 'text-zinc-500'
                  }`}
                >
                  {axis === 'x' ? 'Derecha (+)' : 'Abajo (+)'}
                </button>
                <button
                  onClick={() => setDirection('negative')}
                  className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${
                    direction === 'negative' 
                      ? 'bg-white dark:bg-zinc-700 shadow-sm text-blue-600 dark:text-blue-400' 
                      : 'text-zinc-500'
                  }`}
                >
                  {axis === 'x' ? 'Izquierda (-)' : 'Arriba (-)'}
                </button>
              </div>
            </div>
          </div>

          {/* Distancia */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
              Distancia (número)
            </label>
            <input
              type="number"
              value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
              className="w-full p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Ej: 100"
            />
          </div>
        </div>

        <div className="p-6 bg-zinc-50 dark:bg-zinc-800/50 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-xl transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={() => onConfirm({ referenceId, axis, direction, distance })}
            className="flex-1 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg shadow-blue-500/30 transition-all"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
};
