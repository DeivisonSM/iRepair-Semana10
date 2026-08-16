import type { Request, Response } from "express";
import { serviceOrdersService } from "./service-orders.service.js";

class ServiceOrdersController {
    async getAll(req: Request, res: Response) {
        try {
            const serviceOrders = await serviceOrdersService.getAll();

            return res.status(200).json(serviceOrders);
        } catch {
            return res.status(500).json({
                message: "Erro ao buscar ordens de serviço."
            });
        }
    }

    async create(req: Request, res: Response) {
        try {
            const {
                clientId,
                device,
                issue,
                status
            } = req.body;

            if (
                !clientId ||
                !device ||
                !issue
            ) {
                return res.status(400).json({
                    message: "Cliente, aparelho e defeito são obrigatórios."
                });
            }

            const serviceOrder = await serviceOrdersService.create({
                clientId: Number(clientId),
                device,
                issue,
                status
            });

            return res.status(201).json(serviceOrder);
        } catch {
            return res.status(500).json({
                message: "Erro ao criar ordem de serviço."
            });
        }
    }

    async update(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);

            if (Number.isNaN(id)) {
                return res.status(400).json({
                    message: "ID inválido."
                });
            }

            const {
                clientId,
                device,
                issue,
                status
            } = req.body;

            if (
                !clientId ||
                !device ||
                !issue ||
                !status
            ) {
                return res.status(400).json({
                    message: "Cliente, aparelho, defeito e status são obrigatórios."
                });
            }

            const serviceOrder = await serviceOrdersService.update(id, {
                clientId: Number(clientId),
                device,
                issue,
                status
            });

            return res.status(200).json(serviceOrder);
        } catch {
            return res.status(500).json({
                message: "Erro ao atualizar ordem de serviço."
            });
        }
    }

    async delete(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);

            if (Number.isNaN(id)) {
                return res.status(400).json({
                    message: "ID inválido."
                });
            }

            await serviceOrdersService.delete(id);

            return res.status(204).send();
        } catch {
            return res.status(500).json({
                message: "Erro ao excluir ordem de serviço."
            });
        }
    }
}

export const serviceOrdersController = new ServiceOrdersController();