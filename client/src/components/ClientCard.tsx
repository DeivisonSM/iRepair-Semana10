import type { Client } from "../types";

interface ClientCardProps {
    client: Client;
    onDelete: (id: number) => void;
}

export function ClientCard({ client, onDelete }: ClientCardProps) {
    const handleDelete = () => {
        if (window.confirm("Deseja realmente excluir este cliente?")) {
            onDelete(client.id);
        }
    };

    return (
        <div className="h-full p-6 flex flex-col bg-white rounded-2xl shadow-sm border border-slate-200 hover:shadow-lg transition-all duration-300">
            <div className="mb-6 grow flex flex-col gap-4">
                <h2 className="text-xl font-bold text-slate-800 line-clamp-2">
                    {client.name}
                </h2>

                <div className="space-y-3 mt-2">
                    <p className="flex items-center gap-3 text-sm text-slate-600">
                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-50 text-slate-400">
                            📧
                        </span>
                        <span className="line-clamp-1">{client.email}</span>
                    </p>

                    <p className="flex items-center gap-3 text-sm text-slate-600">
                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-50 text-slate-400">
                            📱
                        </span>
                        <span className="line-clamp-1">{client.phone}</span>
                    </p>
                </div>
            </div>

            <div className="mt-auto pt-4 border-t border-slate-100">
                <button
                    onClick={handleDelete}
                    className="w-full py-2.5 px-5 text-sm font-semibold rounded-xl transition-colors bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                >
                    Excluir
                </button>
            </div>
        </div>
    );
}