import type { Request, Response } from "express";
import { clientsService } from "./clients.service.js";

class ClientsController {
    async getAll(req: Request, res: Response) {
        try {
            const clients = await clientsService.getAll();

            return res.status(200).json(clients);
        } catch {
            return res.status(500).json({
                message: "Erro ao buscar clientes."
            });
        }
    }

    async create(req: Request, res: Response) {
        try {
            const { name, phone, email } = req.body;

            if (!name || !phone || !email) {
                return res.status(400).json({
                    message: "Nome, telefone e email são obrigatórios."
                });
            }

            const client = await clientsService.create({
                name,
                phone,
                email
            });

            return res.status(201).json(client);
        } catch {
            return res.status(500).json({
                message: "Erro ao criar cliente."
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

            await clientsService.delete(id);

            return res.status(204).send();
        } catch {
            return res.status(500).json({
                message: "Erro ao excluir cliente."
            });
        }
    }
}

export const clientsController = new ClientsController();