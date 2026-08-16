import { useEffect, useState } from "react";

import { NewServiceForm } from "../components/NewServiceForm";
import { FilterBar } from "../components/FilterBar";
import { ServiceList } from "../components/ServiceList";
import { Loading } from "../components/Loading";
import { ErrorMessage } from "../components/ErrorMessage";

import { getAllServiceOrders, createServiceOrder, updateServiceOrder, deleteServiceOrder } from "../services/serviceOrderService";

import { getAllClients } from "../services/clientService";

import type { Client, ServiceOrder, CreateServiceOrderData, ServiceOrderStatus, Filter } from "../types";

export function ServiceOrdersPage() {
  const [services, setServices] = useState<ServiceOrder[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<Filter>("total");

  useEffect(() => {
    async function loadData() {
      try {
        const [servicesData, clientsData] = await Promise.all([getAllServiceOrders(), getAllClients()]);
        setServices(servicesData);
        setClients(clientsData);
      } catch (err) {
        console.error("Erro ao buscar os Dados:", err);
        setError("Não foi possível carregar os dados.");
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, []);

  async function handleCreateOS(data: CreateServiceOrderData) {
    try {
      setIsSubmitting(true);
      const service = await createServiceOrder(data);
      setServices(prev => [...prev, service]);
    } catch (err) {
      console.error("Erro ao criar OS:", err);
      setError("Não foi possível criar a ordem de serviço.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteOS(id: number) {
    try {
      await deleteServiceOrder(id);
      setServices((prev) =>
        prev.filter(service => service.id !== id)
      );
    } catch (err) {
      console.error("Erro ao excluir OS:", err);
      setError("Não foi possível excluir a ordem de serviço.");
    }
  }

  async function handleStatusChange(id: number, status: ServiceOrderStatus) {
    try {
      const currentService = services.find(service => service.id === id);

      if (!currentService) return;

      const updatedService = await updateServiceOrder(id,
        {
          clientId: currentService.clientId,
          device: currentService.device,
          issue: currentService.issue,
          status
        }
      );

      setServices((prev) =>
        prev.map(service => service.id === id ? updatedService : service)
      );
    } catch (err) {
      console.error("Erro ao atualizar OS:", err);
      setError("Não foi possível atualizar a ordem de serviço.");
    }
  }

  const filteredServices = filter === "total"
    ? services
    : services.filter(
      service =>
        service.status === filter
    );

  return (
    <section className="space-y-8">
      <NewServiceForm
        clients={clients}
        isSubmitting={isSubmitting}
        onSubmit={handleCreateOS}
      />

      {isLoading ? (
        <Loading message="Carregando ordens..." />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : (
        <>
          <FilterBar
            filter={filter}
            setFilter={setFilter}
            services={services}
          />

          <ServiceList
            services={filteredServices}
            clients={clients}
            onDelete={handleDeleteOS}
            onStatusChange={handleStatusChange}
          />

        </>
      )}
    </section>
  );
}