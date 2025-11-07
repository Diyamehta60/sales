'use client';
import React from 'react';
type Props = { threshold: number; setThreshold: (v: number) => void };
export default function FilterInput({ threshold, setThreshold }: Props) {
  return (
    <div className='flex items-center gap-3'>
      <label className='text-sm'>Sales threshold:</label>
      <input
        type='number'
        value={threshold}
        onChange={(e) => setThreshold(Number(e.target.value))}
        className='border rounded px-2 py-1 w-36'
      />
    </div>
  );
}