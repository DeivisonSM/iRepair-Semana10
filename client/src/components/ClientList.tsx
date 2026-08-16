import { ClientCard } from "./ClientCard";
import type { Client } from "../types";

interface ClientListProps {
    clients: Client[];
    onDelete: (id: number) => void;
}

export function ClientList({ clients, onDelete }: ClientListProps) {
    return (
        <div className="mt-6 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {
                clients.length === 0 ? (
                    <p className="py-10 col-span-full text-slate-500 text-center bg-white rounded-2xl border border-dashed border-slate-300">
                        Nenhum cliente cadastrado.
                    </p>
                ) : (
                    clients.map((client) => (
                        <ClientCard
                            key={client.id}
                            client={client}
                            onDelete={onDelete}
                        />
                    ))
                )
            }   
        </div>
    )
}