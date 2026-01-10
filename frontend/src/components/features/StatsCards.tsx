import { KPIStat } from "@/types/dashboard";

export function StatsCards({ stats }: { stats: KPIStat[] }) {
    return (
        <>
            {stats.map((stat, index) => (
                <div
                    key={index}
                    className={`col-span-1 ${index === 0 ? "md:col-span-2" : ""
                        } lg:col-span-4 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-soft flex flex-col justify-between min-h-[160px]`}
                >
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-zinc-50 dark:bg-zinc-800 rounded-lg border border-zinc-100 dark:border-zinc-700">
                            <span className="material-symbols-outlined text-zinc-500 dark:text-zinc-400">
                                {stat.icon}
                            </span>
                        </div>
                        <span
                            className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full border ${stat.trend === "up"
                                ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-500/20"
                                : "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-100 dark:border-rose-500/20"
                                }`}
                        >
                            <span className="material-symbols-outlined text-[14px]">
                                {stat.trend === "up" ? "trending_up" : "trending_down"}
                            </span>
                            {stat.changeType === "increase" ? "+" : "-"}
                            {stat.change.toFixed(2)}%
                            {stat.period && <span className="ml-1 hidden sm:inline">{stat.period}</span>}
                        </span>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                            {stat.label}
                        </p>
                        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                            ${stat.value.toLocaleString()}
                        </h2>
                    </div>
                </div>
            ))}
        </>
    );
}
