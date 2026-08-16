import { SummaryCard } from "./SummaryCard";

import { useServiceStats } from "../hooks/useServiceStats";

import type { ServiceOrder } from "../types";

interface SummaryCardsProps {
    services: ServiceOrder[];
}

export function SummaryCards({ services }: SummaryCardsProps) {
    const {
        total,
        open,
        inProgress,
        done
    } = useServiceStats(services);
    
    const cards = [
        {
            title: "Total",
            value: total,
            colorClass: "text-sky-800",
        },
        {
            title: "Abertas",
            value: open,
            colorClass: "text-emerald-500",
        },
        {
            title: "Em andamento",
            value: inProgress,
            colorClass: "text-amber-500",
        },
        {
            title: "Finalizadas",
            value: done,
            colorClass: "text-gray-500",
        },
    ];

    return (
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => (
                <SummaryCard
                    key={card.title}
                    {...card}
                />
            ))}
        </div>
    );
}