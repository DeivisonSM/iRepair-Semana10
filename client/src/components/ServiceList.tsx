import { ServiceCard } from "./ServiceCard";
import type { ServiceOrder, ServiceOrderStatus, Client } from "../types";

interface ServiceListProps {
    services: ServiceOrder[];
    clients: Client[];
    onDelete: (id: number) => void;
    onStatusChange: (id: number, status: ServiceOrderStatus) => void;
}

export function ServiceList({ services, clients, onDelete, onStatusChange }: ServiceListProps) {
    function getClientName(clientId: number) {
        const client = clients.find(
            client => client.id === clientId
        );

        return (client != null && client.name != null) ? client.name : "Cliente não encontrado";
    }

    return (
        <div className="mt-6 grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {
                services.length === 0 ? (
                    <p className="py-10 col-span-full text-slate-500 text-center bg-white rounded-2xl border border-dashed border-slate-300">
                        Nenhuma ordem de serviço encontrada.
                    </p>
                ) : (
                    services.map((service) => (
                        <ServiceCard
                            key={service.id}
                            service={service}
                            clientName={getClientName(service.clientId)}
                            onDelete={onDelete}
                            onStatusChange={onStatusChange}
                        />
                    ))
                )
            }
        </div>
    );
}