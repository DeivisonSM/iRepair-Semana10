import { useState } from "react";

import type { Client, CreateServiceOrderData, ServiceOrderStatus } from "../types";

interface NewServiceFormProps {
    clients: Client[];
    isSubmitting: boolean;
    onSubmit: (data: CreateServiceOrderData) => Promise<void>;
}

export function NewServiceForm({ clients, isSubmitting, onSubmit }: NewServiceFormProps) {
    const [clientId, setClientId] = useState("");
    const [device, setDevice] = useState("");
    const [issue, setIssue] = useState("");
    const [status, setStatus] = useState<ServiceOrderStatus>("open");

    async function handleSubmit (e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!clientId || !device.trim() || !issue.trim()) return;

        await onSubmit({
            clientId: Number(clientId),
            device,
            issue,
            status
        });

        setClientId("");
        setDevice("");
        setIssue("");
        setStatus("open");
    }

    const inputClass = "w-full p-3 block text-sm rounded-xl outline-none bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors";

    return (
        <section className="mb-8 p-6 md:p-8 rounded-3xl bg-white border border-slate-100 shadow-sm">
            <h2 className="mb-6 text-2xl font-bold  text-slate-800">
                Nova Ordem de Serviço
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 grid-cols-1 md:grid-cols-2">

                    <select
                        required
                        value={clientId}
                        onChange={(e) => setClientId(e.target.value)}
                        className={inputClass}
                    >
                        <option value="">
                            Selecione um cliente
                        </option>

                        {clients.map(client => (
                            <option
                                key={client.id}
                                value={client.id}
                            >
                                {client.name}
                            </option>
                        ))}
                    </select>

                    <input
                        type="text"
                        placeholder="Aparelho"
                        value={device}
                        onChange={(e) => setDevice(e.target.value)}
                        className={inputClass}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Defeito relatado"
                        value={issue}
                        onChange={(e) => setIssue(e.target.value)}
                        className={inputClass}
                        required
                    />

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value as ServiceOrderStatus)}
                        className={inputClass}
                    >
                        <option value="open">Aberto</option>
                        <option value="in_progress">Em andamento</option>
                        <option value="done">Finalizado</option>
                    </select>
                </div>

                <div className="pt-2 flex justify-end">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full md:w-auto px-8 py-3 rounded-xl bg-sky-900 hover:bg-sky-800 text-white font-semibold shadow-sm shadow-blue-200 transition-colors cursor-pointer"
                    >
                        {isSubmitting
                            ? "Salvando..."
                            : "Salvar Serviço"}
                    </button>
                </div>
            </form>
        </section>
    );
}