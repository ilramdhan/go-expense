"use client";

interface CategoryBreakdown {
    name: string;
    amount: number;
    percentage: number;
    color: string;
}

interface ExpensesBreakdownProps {
    data?: CategoryBreakdown[];
}

const defaultColors = ['#137fec', '#10b981', '#f43f5e', '#fbbf24', '#8b5cf6', '#06b6d4'];

export function ExpensesBreakdown({ data = [] }: ExpensesBreakdownProps) {
    const total = data.reduce((sum, item) => sum + item.amount, 0);
    const circumference = 251.2; // 2 * π * 40

    // Calculate stroke dash offsets for each segment
    const calculateSegments = () => {
        if (data.length === 0) return [];

        let cumulativePercentage = 0;
        return data.slice(0, 6).map((item, index) => {
            const percentage = item.percentage || (item.amount / total) * 100;
            const dashArray = (percentage / 100) * circumference;
            const rotation = (cumulativePercentage / 100) * 360;
            cumulativePercentage += percentage;

            return {
                ...item,
                color: item.color || defaultColors[index % defaultColors.length],
                dashOffset: circumference - dashArray,
                rotation,
                displayPercentage: Math.round(percentage),
            };
        });
    };

    const segments = calculateSegments();

    return (
        <div className="col-span-1 md:col-span-2 lg:col-span-4 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-soft flex flex-col transition-colors">
            <h3 className="font-bold text-zinc-900 dark:text-zinc-100 mb-6">Expenses Breakdown</h3>
            <div className="flex-1 flex flex-col items-center justify-center gap-6">
                {data.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-48 text-zinc-400 dark:text-zinc-500">
                        <span className="material-symbols-outlined text-4xl mb-2">pie_chart</span>
                        <p>No expense data yet</p>
                        <p className="text-sm">Add expenses to see breakdown</p>
                    </div>
                ) : (
                    <>
                        {/* Donut Chart SVG */}
                        <div className="relative size-48">
                            <svg className="w-full h-full rotate-[-90deg]" viewBox="0 0 100 100">
                                {segments.map((segment, index) => (
                                    <circle
                                        key={index}
                                        className="drop-shadow-sm transition-all hover:stroke-[14]"
                                        cx="50"
                                        cy="50"
                                        fill="none"
                                        r="40"
                                        stroke={segment.color}
                                        strokeDasharray={circumference.toString()}
                                        strokeDashoffset={segment.dashOffset.toString()}
                                        strokeWidth="12"
                                        transform={`rotate(${segment.rotation} 50 50)`}
                                    />
                                ))}
                            </svg>
                            {/* Center Text */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <span className="text-xs text-zinc-400 dark:text-zinc-500 font-medium">Total</span>
                                <span className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                                    ${total.toLocaleString()}
                                </span>
                            </div>
                        </div>
                        {/* Legend */}
                        <div className="w-full grid grid-cols-2 gap-3 text-sm">
                            {segments.map((segment, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <span
                                        className="size-2.5 rounded-full"
                                        style={{ backgroundColor: segment.color }}
                                    />
                                    <span className="text-zinc-600 dark:text-zinc-400 truncate">
                                        {segment.name}
                                    </span>
                                    <span className="ml-auto font-medium text-zinc-900 dark:text-zinc-200">
                                        {segment.displayPercentage}%
                                    </span>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
