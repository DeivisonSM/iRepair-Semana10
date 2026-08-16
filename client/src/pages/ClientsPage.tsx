import { useEffect, useState } from "react";

import { NewClientForm } from "../components/NewClientForm";
import { ClientList } from "../components/ClientList";
import { Loading } from "../components/Loading";
import { ErrorMessage } from "../components/ErrorMessage";

import { getAllClients, createClient, deleteClient } from "../services/clientService";

import type { Client, CreateClientData } from "../types";

export function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadClients() {
      try {
        const data = await getAllClients();
        setClients(data);
      } catch (err) {
        console.error("Erro ao buscar Clientes:", err);
        setError("Não foi possível carregar os clientes.");
      } finally {
        setIsLoading(false);
      }
    }

    loadClients();
  }, []);

  async function handleCreateClient(data: CreateClientData) {
    try {
      setIsSubmitting(true);
      const client = await createClient(data);
      setClients((prev) => [...prev, client]);
    } catch (err) {
      console.error("Erro ao cadastrar Cliente:", err);
      setError("Não foi possível cadastrar o cliente.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteClient(id: number) {
    try {
      await deleteClient(id);
      setClients((prev) =>
        prev.filter((client) => client.id !== id)
      );
    } catch (err) {
      console.error("Erro ao excluir Cliente:", err);
      setError("Não foi possível excluir o cliente.");
    }
  }

  return (
    <section className="space-y-8">
      <NewClientForm
        isSubmitting={isSubmitting}
        onSubmit={handleCreateClient}
      />

      {isLoading ? (
        <Loading message="Carregando clientes..." />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : (
        <ClientList
          clients={clients}
          onDelete={handleDeleteClient}
        />
      )}
    </section>
  );
}