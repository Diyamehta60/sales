'use client';
import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart, Bar,
  LineChart, Line,
  PieChart, Pie,
  Cell, CartesianGrid, XAxis, YAxis, Tooltip, Legend
} from 'recharts';
import { YearSales, monthlySales } from '../../data/sales';

type Props = { type: 'bar' | 'line' | 'pie'; threshold?: number; year: 2024 | 2023 | 2022; };
const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7f50', '#a569bd'];

export default function SalesChart({ type, threshold = 0, year }: Props) {
  const key = year === 2024 ? 'sales2024' : year === 2023 ? 'sales2023' : 'sales2022';
  const filtered = useMemo(() => monthlySales.filter((m) => (m as any)[key] >= threshold), [threshold, key]);

  if (type === 'pie') {
    const pieData = filtered.map((m) => ({ name: m.month, value: (m as any)[key] }));
    return (
      <ResponsiveContainer width='100%' height={300}>
        <PieChart>
          <Pie data={pieData} dataKey='value' nameKey='name' outerRadius={100} label>
            {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip /><Legend />
        </PieChart>
      </ResponsiveContainer>
    );
  }
  if (type === 'line') {
    return (
      <ResponsiveContainer width='100%' height={300}>
        <LineChart data={filtered}>
          <CartesianGrid strokeDasharray='3 3' />
          <XAxis dataKey='month' /><YAxis /><Tooltip />
          <Line type='monotone' dataKey={key} stroke='#8884d8' activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
    );
  }
  return (
    <ResponsiveContainer width='100%' height={300}>
      <BarChart data={filtered}>
        <CartesianGrid strokeDasharray='3 3' />
        <XAxis dataKey='month' /><YAxis /><Tooltip />
        <Bar dataKey={key} fill='#82ca9d' />
      </BarChart>
    </ResponsiveContainer>
  );
}