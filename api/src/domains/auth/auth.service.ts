import bcrypt from "bcrypt";

import { prisma } from "../../config/prismaClient.js";
import { generateAccessToken, generateRefreshToken } from "../../utils/token.js";

const SALT_ROUNDS = 10;

class AuthService {
    async register(email: string, senha: string) {
        const usuarioExistente = await prisma.user.findUnique({
            where: {
                email
            }
        });

        if (usuarioExistente) {
            return null;
        }

        const senhaHash = await bcrypt.hash(senha, SALT_ROUNDS);

        const usuario = await prisma.user.create({
            data: {
                email,
                senha: senhaHash
            },
            select: {
                id: true,
                email: true,
                createdAt: true
            }
        });

        return usuario;
    }

    async login(email: string, senha: string) {
        const usuario = await prisma.user.findUnique({
            where: {
                email
            }
        });

        if (!usuario) {
            return null;
        }

        const senhaCorreta = await bcrypt.compare(
            senha,
            usuario.senha
        );

        if (!senhaCorreta) {
            return null;
        }

        const accessToken = generateAccessToken({
            id: usuario.id,
            email: usuario.email,
        });

        const refreshToken = generateRefreshToken({
            id: usuario.id,
            email: usuario.email,
        });

        return {
            usuario: {
                id: usuario.id,
                email: usuario.email,
            },
            accessToken,
            refreshToken,
        };
    }
}

export const authService = new AuthService();