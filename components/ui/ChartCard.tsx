'use client';
import React, { ReactNode } from 'react';
type Props = { children: ReactNode; title?: string };
export default function ChartCard({ children, title }: Props) {
  return (
    <div className='bg-white dark:bg-slate-800 rounded-md shadow p-4'>
      {title && <h3 className='text-lg font-semibold mb-2'>{title}</h3>}
      <div>{children}</div>
    </div>
  );
}