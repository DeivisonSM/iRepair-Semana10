import type { ServiceOrder, ServiceOrderStatus } from "../types";

interface ServiceCardProps {
    service: ServiceOrder;
    clientName: string;
    onDelete: (id: number) => void;
    onStatusChange: (id: number, status: ServiceOrderStatus) => void;
}

export function ServiceCard({ service, clientName, onDelete, onStatusChange }: ServiceCardProps) {
    const nextStatus = () => {
        if (service.status === "open") {
            onStatusChange(service.id, "in_progress");
        } else if (service.status === "in_progress") {
            onStatusChange(service.id, "done");
        }
    };

    const handleDelete = () => {
        if (window.confirm("Deseja realmente excluir esta Ordem de Serviço?")) {
            onDelete(service.id);
        }
    };

    return (
        <div className="h-full p-6 flex flex-col bg-white rounded-2xl shadow-sm border border-slate-200 hover:shadow-lg transition-all duration-300">
            <div className="mb-4 flex justify-between items-start gap-4">
                <h2 className="text-xl font-bold text-slate-800 line-clamp-1">
                    {clientName}
                </h2>

                <span className={`px-3 py-1 shrink-0 text-xs font-bold rounded-full border ${service.status === "open"
                    ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                    : service.status === "in_progress"
                        ? "bg-amber-100 text-amber-700 border-amber-200"
                        : "bg-gray-100 text-gray-700 border-gray-200"
                    }`}
                >
                    {service.status === "open" && "Aberto"}
                    {service.status === "in_progress" && "Em andamento"}
                    {service.status === "done" && "Finalizado"}
                </span>
            </div>

            <div className="mb-6 grow space-y-3">
                <p className="text-sm text-slate-600">
                    <span className="mb-0.5 block uppercase font-semibold text-slate-400  tracking-wide text-xs">
                        Aparelho
                    </span>
                    <span className="text-slate-800 line-clamp-1">{service.device}</span>
                </p>

                <p className="text-sm text-slate-600">
                    <span className="mb-0.5 block uppercase font-semibold text-slate-400  tracking-wide text-xs">
                        Defeito
                    </span>
                    <span className="text-slate-800 line-clamp-1">{service.issue}</span>
                </p>
            </div>

            <div className="mt-auto pt-4 flex gap-3 border-t border-slate-100">
                {service.status !== "done" && (
                    <button
                        onClick={nextStatus}
                        className="py-2.5 flex-1 rounded-xl text-sm font-semibold bg-sky-900 hover:bg-sky-800 text-white transition-colors cursor-pointer"
                    >
                        {service.status === "open" ? "Iniciar" : "Finalizar"}
                    </button>
                )}

                <button
                    onClick={handleDelete}
                    className={`py-2.5 text-sm font-semibold rounded-xl transition-colors bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer 
                    ${service.status === "done" ? "flex-1" : "px-5"}`}
                >
                    Excluir
                </button>
            </div>
        </div>
    );
}