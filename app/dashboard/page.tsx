'use client';
import React, { useState } from 'react';
import ChartCard from '../../components/ui/ChartCard';
import SalesChart from '../../components/charts/SalesChart';
import FilterInput from '../../components/ui/FilterInput';

const chartOptions = ['bar', 'line', 'pie'] as const;
type ChartOption = typeof chartOptions[number];

const yearOptions = [2024, 2023, 2022] as const;
type YearOption = typeof yearOptions[number];

export default function DashboardPage() {
  const [chartType, setChartType] = useState<ChartOption>('bar');
  const [threshold, setThreshold] = useState<number>(0);
  const [year, setYear] = useState<YearOption>(2024);

  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">Sales Dashboard (Atomic Structure)</h1>
          <p className="text-sm text-slate-600">
            Sales overview for years 2022, 2023, 2024 (mock data)
          </p>
        </header>

        <section className="grid gap-4">
          <div className="flex justify-between items-center gap-4">
            <div className="flex gap-3">
              {chartOptions.map((t) => (
                <button
                  key={t}
                  onClick={() => setChartType(t)}
                  className={`px-3 py-1 rounded ${chartType === t ? 'bg-indigo-600 text-white' : 'bg-white'}`}
                >
                  {t.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <select
                value={String(year)}
                onChange={(e) => setYear(Number(e.target.value) as YearOption)}
                className="border rounded px-2 py-1"
              >
                {yearOptions.map((y) => (
                  <option key={y} value={String(y)}>
                    {y}
                  </option>
                ))}
              </select>

              <FilterInput threshold={threshold} setThreshold={setThreshold} />
            </div>
          </div>

          <ChartCard title={`Sales Chart ${year}`}>
            <SalesChart type={chartType} threshold={threshold} year={year} />
          </ChartCard>
        </section>
      </div>
    </main>
  );
}
