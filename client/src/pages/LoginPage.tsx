import { useState } from "react";
import { Navigate, useNavigate } from "react-router";

import { useAuth } from "../contexts/AuthContext";

export function LoginPage() {
    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    if (isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        setError("");
        setIsLoading(true);

        try {
            await login(email, senha);
            navigate("/", { replace: true });
        } catch {
            setError("Email ou senha inválidos.");
        } finally {
            setIsLoading(false);
        }
    }

    const inputClass =
        "w-full p-3.5 block text-sm rounded-xl outline-none bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors";

    return (
        <main className="min-h-screen bg-slate-50 text-slate-900 font-sans flex items-center justify-center p-6">
            <div className="w-full max-w-md">
                <section className="bg-white rounded-3xl border border-slate-100 shadow-lg overflow-hidden">

                    {/* Cabeçalho */}
                    <div className="p-8 md:p-10 bg-linear-to-r from-sky-900 to-sky-800 text-white">
                        <h1 className="text-4xl font-extrabold tracking-wide">
                            iRepair
                        </h1>

                        <p className="mt-2 text-sky-200 font-medium">
                            Dashboard de Ordens de Serviço
                        </p>
                    </div>

                    {/* Formulário */}
                    <div className="p-8 md:p-10">
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold text-slate-800">
                                Entrar
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Acesse o sistema para gerenciar suas ordens de serviço.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Email
                                </label>

                                <input
                                    id="email"
                                    type="email"
                                    placeholder="seu@email.com"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    className={inputClass}
                                    required
                                    autoComplete="email"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="senha"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Senha
                                </label>

                                <input
                                    id="senha"
                                    type="password"
                                    placeholder="Digite sua senha"
                                    value={senha}
                                    onChange={(event) => setSenha(event.target.value)}
                                    className={inputClass}
                                    required
                                    autoComplete="current-password"
                                />
                            </div>

                            {error && (
                                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm font-medium">
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full py-3.5 px-6 rounded-xl bg-sky-900 hover:bg-sky-800 disabled:bg-slate-400 text-white font-semibold shadow-sm transition-colors cursor-pointer disabled:cursor-not-allowed"
                            >
                                {isLoading ? "Entrando..." : "Entrar"}
                            </button>
                        </form>
                    </div>
                </section>

                <p className="mt-6 text-center text-xs text-slate-400">
                    iRepair • Sistema de Gerenciamento de Ordens de Serviço
                </p>
            </div>
        </main>
    );
}