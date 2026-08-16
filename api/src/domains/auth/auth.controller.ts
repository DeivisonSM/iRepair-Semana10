import type { Request, Response } from "express";

import { authService } from "./auth.service.js";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../../utils/token.js";

class AuthController {
    async register(req: Request, res: Response) {
        try {
            const { email, senha } = req.body;

            if (!email || !senha) {
                return res.status(400).json({
                    message: "Email e senha são obrigatórios."
                });
            }

            const usuario = await authService.register(email, senha);

            if (!usuario) {
                return res.status(409).json({
                    message: "Email já cadastrado."
                });
            }

            return res.status(201).json(usuario);
        } catch {
            return res.status(500).json({
                message: "Erro ao cadastrar usuário."
            });
        }
    }

    async login(req: Request, res: Response) {
        try {
            const { email, senha } = req.body;

            if (!email || !senha) {
                return res.status(400).json({
                    message: "Email e senha são obrigatórios."
                });
            }

            const resultado = await authService.login(email, senha);

            if (!resultado) {
                return res.status(401).json({
                    message: "Credenciais inválidas."
                });
            }

            const accessToken = generateAccessToken({
                id: resultado.usuario.id,
                email: resultado.usuario.email
            });

            const refreshToken = generateRefreshToken({
                id: resultado.usuario.id,
                email: resultado.usuario.email
            });

            res.cookie("accessToken", accessToken, {
                httpOnly: true,
                secure: false,
                sameSite: "lax",
                maxAge: 15 * 60 * 1000
            });

            res.cookie("refreshToken", refreshToken, {
                httpOnly: true,
                secure: false,
                sameSite: "lax",
                maxAge: 7 * 24 * 60 * 60 * 1000
            });

            return res.status(200).json({
                usuario: resultado.usuario
            });
        } catch {
            return res.status(500).json({
                message: "Erro ao realizar login."
            });
        }
    }

    async refresh(req: Request, res: Response) {
        try {
            const refreshToken = req.cookies?.refreshToken;

            if (!refreshToken) {
                return res.status(401).json({
                    message: "Refresh token não fornecido."
                });
            }

            const payload = verifyRefreshToken(refreshToken);

            const accessToken = generateAccessToken({
                id: payload.id,
                email: payload.email
            });

            res.cookie("accessToken", accessToken, {
                httpOnly: true,
                secure: false,
                sameSite: "lax",
                maxAge: 15 * 60 * 1000
            });

            return res.status(200).json({
                message: "Access token renovado com sucesso."
            });
        } catch {
            return res.status(401).json({
                message: "Refresh token inválido ou expirado."
            });
        }
    }

    async logout(req: Request, res: Response) {
        res.clearCookie("accessToken");
        res.clearCookie("refreshToken");

        return res.status(200).json({
            message: "Logout realizado com sucesso."
        });
    }

    async me(req: Request, res: Response) {
        if (!req.user) {
            return res.status(401).json({
                message: "Não autenticado."
            });
        }

        return res.status(200).json({
            usuario: req.user
        });
    }
}

export const authController = new AuthController();