'use client';

import React, { useState } from 'react';
import { PositiveCharge } from '@/components/physics/PositiveCharge';
import { NegativeCharge } from '@/components/physics/NegativeCharge';
import { FieldCanvas } from '@/components/physics/FieldCanvas';
import { PlacementModal } from '@/components/physics/PlacementModal';
import { ChargeData, calculateRelativePosition } from '@/lib/physics';

export default function Home() {
  const [charges, setCharges] = useState<ChargeData[]>([
    { id: 'q1', x: 200, y: 200, strength: 1 },
    { id: 'q2', x: 500, y: 200, strength: -1 },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pendingChargeType, setPendingChargeType] = useState<'positive' | 'negative' | null>(null);

  const handleAddClick = (type: 'positive' | 'negative') => {
    if (charges.length === 0) {
      // First charge at center
      setCharges([{ id: 'q1', x: 400, y: 300, strength: type === 'positive' ? 1 : -1 }]);
    } else {
      setPendingChargeType(type);
      setIsModalOpen(true);
    }
  };

  const handleConfirmPlacement = (config: {
    referenceId: string;
    axis: 'x' | 'y';
    direction: 'positive' | 'negative';
    distance: number;
  }) => {
    const refCharge = charges.find(c => c.id === config.referenceId);
    if (!refCharge || !pendingChargeType) return;

    const newPos = calculateRelativePosition(
      { x: refCharge.x, y: refCharge.y },
      config.axis,
      config.direction,
      config.distance
    );

    const newCharge: ChargeData = {
      id: `q${charges.length + 1}`,
      x: newPos.x,
      y: newPos.y,
      strength: pendingChargeType === 'positive' ? 1 : -1
    };

    setCharges([...charges, newCharge]);
    setIsModalOpen(false);
    setPendingChargeType(null);
  };

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <header className="p-4 border-b dark:border-zinc-800 bg-white dark:bg-zinc-950 flex justify-between items-center z-30">
        <h1 className="text-xl font-bold tracking-tight">Electrotecnia Software</h1>
        <div className="text-sm text-zinc-500 font-mono">Posicionamiento Relativo por Comandos</div>
      </header>

      <main className="flex-1 relative overflow-hidden bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)]">
        {/* The Field Canvas */}
        <div className="absolute inset-0 z-0">
          <FieldCanvas 
            charges={charges} 
            width={2000} 
            height={2000} 
            linesPerCharge={16}
          />
        </div>

        {/* The Charges */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {charges.map((charge) => {
            const Component = charge.strength > 0 ? PositiveCharge : NegativeCharge;
            return (
              <div
                key={charge.id}
                className="absolute pointer-events-auto"
                style={{
                  top: charge.y - 24,
                  left: charge.x - 24,
                }}
              >
                <Component id={charge.id} />
              </div>
            );
          })}
        </div>

        {/* Bottom Toolbar */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4">
           <div className="flex gap-4 p-2 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md rounded-2xl shadow-2xl border border-zinc-200 dark:border-zinc-800">
             <button 
               onClick={() => handleAddClick('positive')}
               className="group flex items-center gap-2 px-4 py-2 bg-[#944a00] text-white rounded-xl text-sm font-semibold hover:scale-105 transition-all shadow-lg shadow-orange-900/20"
             >
               <span className="text-lg">+</span> Add Positive
             </button>
             <button 
               onClick={() => handleAddClick('negative')}
               className="group flex items-center gap-2 px-4 py-2 bg-[#003852] text-white rounded-xl text-sm font-semibold hover:scale-105 transition-all shadow-lg shadow-blue-900/20"
             >
               <span className="text-lg">-</span> Add Negative
             </button>
             <div className="w-px h-8 bg-zinc-200 dark:bg-zinc-800 self-center" />
             <button 
               onClick={() => setCharges([])}
               className="px-4 py-2 text-zinc-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl text-sm font-medium transition-all"
             >
               Clear All
             </button>
           </div>
           
           {charges.length > 0 && (
             <div className="text-[10px] text-zinc-400 font-mono bg-white/50 dark:bg-zinc-900/50 px-2 py-0.5 rounded-full border border-zinc-200 dark:border-zinc-800">
               {charges.length} cargas activas en el sistema
             </div>
           )}
        </div>

        {/* Modal */}
        <PlacementModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onConfirm={handleConfirmPlacement}
          existingCharges={charges}
          chargeType={pendingChargeType || 'positive'}
        />
      </main>
    </div>
  );
}
