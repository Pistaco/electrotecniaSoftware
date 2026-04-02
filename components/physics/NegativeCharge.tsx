import React from 'react';

export interface ChargeProps extends React.HTMLAttributes<HTMLDivElement> {
  id: string;
  draggable?: boolean;
}

export const NegativeCharge: React.FC<ChargeProps> = ({ id, draggable, className, ...props }) => {
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        id={id}
        draggable={draggable}
        className={`relative size-[48px] bg-[#003852] rounded-[12px] border-4 border-[#f3f3f3] flex items-center justify-center cursor-pointer transition-shadow duration-200 hover:shadow-[0px_0px_20px_0px_rgba(0,56,82,0.4)] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] ${className || ''}`}
        {...props}
      >
        <svg width="18" height="3" viewBox="0 0 18 3" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect y="0.25" width="17.5" height="2.5" fill="white"/>
        </svg>
      </div>
      <span className="text-[10px] font-bold font-mono text-zinc-500 bg-white/80 px-1 rounded border border-zinc-200 pointer-events-none uppercase">
        {id}
      </span>
    </div>
  );
};
