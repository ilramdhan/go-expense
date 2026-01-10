"use client";

import { useState } from "react";
import { Select } from "@/components/ui/Select";

interface SpendingPoint {
    date: string;
    amount: number;
}

interface SpendingChartProps {
    data?: SpendingPoint[];
    onPeriodChange?: (period: 'week' | 'month' | 'year') => void;
}

export function SpendingChart({ data = [], onPeriodChange }: SpendingChartProps) {
    const [period, setPeriod] = useState<'week' | 'month' | 'year'>('month');

    const handlePeriodChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newPeriod = e.target.value as 'week' | 'month' | 'year';
        setPeriod(newPeriod);
        onPeriodChange?.(newPeriod);
    };
    // Generate path from data points
    const generatePath = () => {
        if (data.length === 0) {
            // Return a flat line if no data
            return "M0,200 L800,200";
        }

        const maxAmount = Math.max(...data.map(d => d.amount), 1);
        const width = 800;
        const height = 200;
        const padding = 25;

        const points = data.map((point, index) => {
            const x = (index / (data.length - 1 || 1)) * width;
            const y = height - ((point.amount / maxAmount) * (height - padding));
            return { x, y };
        });

        if (points.length === 1) {
            return `M0,${points[0].y} L800,${points[0].y}`;
        }

        // Create smooth curve using bezier
        let path = `M${points[0].x},${points[0].y}`;
        for (let i = 1; i < points.length; i++) {
            const prev = points[i - 1];
            const curr = points[i];
            const cpx1 = prev.x + (curr.x - prev.x) / 3;
            const cpx2 = curr.x - (curr.x - prev.x) / 3;
            path += ` C${cpx1},${prev.y} ${cpx2},${curr.y} ${curr.x},${curr.y}`;
        }
        return path;
    };

    const generateAreaPath = () => {
        const linePath = generatePath();
        return linePath + " V250 H0 Z";
    };

    const getLabels = () => {
        if (data.length === 0) {
            const today = new Date();
            return Array.from({ length: 6 }, (_, i) => {
                const date = new Date(today);
                date.setDate(date.getDate() - (5 - i) * 5);
                return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            });
        }

        const step = Math.max(1, Math.floor(data.length / 5));
        return data.filter((_, i) => i % step === 0).map(d => d.date).slice(0, 6);
    };

    const getHighlightPoint = () => {
        if (data.length === 0) return null;

        const maxAmount = Math.max(...data.map(d => d.amount), 1);
        const maxIndex = data.findIndex(d => d.amount === maxAmount);
        const width = 800;
        const height = 200;
        const padding = 25;

        const x = (maxIndex / (data.length - 1 || 1)) * width;
        const y = height - ((maxAmount / maxAmount) * (height - padding));

        return { x, y, amount: maxAmount };
    };

    const highlight = getHighlightPoint();
    const labels = getLabels();

    return (
        <div className="col-span-1 md:col-span-2 lg:col-span-8 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-soft flex flex-col transition-colors">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Spending Activity</h2>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Daily spending over time</p>
                </div>
                <div className="w-32">
                    <Select value={period} onChange={handlePeriodChange}>
                        <option value="week">This Week</option>
                        <option value="month">This Month</option>
                        <option value="year">This Year</option>
                    </Select>
                </div>
            </div>
            <div className="flex-1 w-full min-h-[250px] relative">
                {data.length === 0 ? (
                    <div className="flex items-center justify-center h-full text-zinc-400 dark:text-zinc-500">
                        <div className="text-center">
                            <span className="material-symbols-outlined text-4xl mb-2">show_chart</span>
                            <p>No spending data yet</p>
                            <p className="text-sm">Add transactions to see your spending chart</p>
                        </div>
                    </div>
                ) : (
                    <>
                        <svg className="w-full h-full overflow-visible" viewBox="0 0 800 250">
                            <defs>
                                <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                                    <stop offset="0%" stopColor="#137fec" stopOpacity="0.1"></stop>
                                    <stop offset="100%" stopColor="#137fec" stopOpacity="0"></stop>
                                </linearGradient>
                            </defs>
                            {/* Grid Lines */}
                            <line className="stroke-zinc-100 dark:stroke-zinc-800" strokeWidth="1" x1="0" x2="800" y1="250" y2="250"></line>
                            <line className="stroke-zinc-100 dark:stroke-zinc-800" strokeDasharray="4 4" strokeWidth="1" x1="0" x2="800" y1="187.5" y2="187.5"></line>
                            <line className="stroke-zinc-100 dark:stroke-zinc-800" strokeDasharray="4 4" strokeWidth="1" x1="0" x2="800" y1="125" y2="125"></line>
                            <line className="stroke-zinc-100 dark:stroke-zinc-800" strokeDasharray="4 4" strokeWidth="1" x1="0" x2="800" y1="62.5" y2="62.5"></line>
                            {/* Area */}
                            <path d={generateAreaPath()} fill="url(#chartGradient)"></path>
                            {/* Line */}
                            <path d={generatePath()} fill="none" stroke="#137fec" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path>
                            {/* Highlight Point */}
                            {highlight && (
                                <circle cx={highlight.x} cy={highlight.y} className="fill-primary stroke-white dark:stroke-zinc-900" r="6" strokeWidth="2"></circle>
                            )}
                        </svg>
                        {/* Tooltip for highlighted point */}
                        {highlight && (
                            <div
                                className="absolute bg-zinc-900 dark:bg-zinc-700 text-white text-xs py-1 px-2 rounded transform -translate-x-1/2 -translate-y-full pointer-events-none shadow-lg"
                                style={{
                                    left: `${(highlight.x / 800) * 100}%`,
                                    top: `${(highlight.y / 250) * 100 - 5}%`
                                }}
                            >
                                ${highlight.amount.toLocaleString()}
                                <div className="absolute top-full left-1/2 -ml-1 border-4 border-transparent border-t-zinc-900 dark:border-t-zinc-700"></div>
                            </div>
                        )}
                    </>
                )}
                {/* X Axis Labels */}
                <div className="flex justify-between text-xs text-zinc-400 dark:text-zinc-500 mt-2">
                    {labels.map((label, i) => (
                        <span key={i}>{label}</span>
                    ))}
                </div>
            </div>
        </div>
    );
}
