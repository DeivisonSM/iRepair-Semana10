interface SummaryCardProps {
  title: string;
  value: number;
  colorClass: string;
}

export function SummaryCard({ title, value, colorClass }: SummaryCardProps) {
    return (
        <div className="p-6 flex flex-col justify-center rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
            <p className="text-sm font-medium uppercase text-slate-500 tracking-wider">
                {title}
            </p>
            <h2 className={`mt-3 text-4xl font-extrabold ${colorClass}`}>
                {value}
            </h2>
        </div>
    );
}
