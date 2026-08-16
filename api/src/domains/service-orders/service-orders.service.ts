import { prisma } from "../../config/prismaClient.js";

interface CreateServiceOrderData {
    clientId: number;
    device: string;
    issue: string;
    status?: "open" | "in_progress" | "done";
}

class ServiceOrdersService {
    async getAll() {
        return prisma.serviceOrder.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });
    }

    async create(data: CreateServiceOrderData) {
        return prisma.serviceOrder.create({
            data: {
                clientId: data.clientId,
                device: data.device,
                issue: data.issue,
                status: data.status
            }
        });
    }

    async update(id: number, data: CreateServiceOrderData) {
        return prisma.serviceOrder.update({
            where: {
                id
            },
            data: {
                clientId: data.clientId,
                device: data.device,
                issue: data.issue,
                status: data.status
            }
        });
    }

    async delete(id: number) {
        return prisma.serviceOrder.delete({
            where: {
                id
            }
        });
    }
}

export const serviceOrdersService = new ServiceOrdersService();