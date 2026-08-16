import { useServiceStats } from "../hooks/useServiceStats";
import type { ServiceOrder } from "../types";

interface StatusOverviewProps {
    services: ServiceOrder[];
}

export function StatusOverview({ services }: StatusOverviewProps) {
    const { total, open, inProgress, done } = useServiceStats(services);

    const calcPercent = (value: number) => total === 0 ? 0 : Math.round((value / total) * 100);

    const stats = [
        { label: "Abertas", value: open, percent: calcPercent(open), color: "bg-emerald-500" },
        { label: "Em andamento", value: inProgress, percent: calcPercent(inProgress), color: "bg-amber-500" },
        { label: "Finalizadas", value: done, percent: calcPercent(done), color: "bg-gray-500" },
    ];

    return (
        <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm h-full flex flex-col">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Taxa de Conclusão</h3>
            
            <div className="flex-1 flex flex-col justify-center space-y-6">
                {stats.map((stat) => (
                    <div key={stat.label}>
                        <div className="flex justify-between items-end mb-2">
                            <span className="text-sm font-semibold text-slate-600">{stat.label}</span>
                            <span className="text-sm font-bold text-slate-800">{stat.percent}% <span className="text-xs font-normal text-slate-400">({stat.value})</span></span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                            <div
                                className={`h-2.5 rounded-full ${stat.color} transition-all duration-1000`}
                                style={{ width: `${stat.percent}%` }} // tive que usar o style apenas nesse ponto 
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}