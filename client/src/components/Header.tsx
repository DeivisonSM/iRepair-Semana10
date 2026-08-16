import { useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";

export function Header() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    async function handleLogout() {
        try {
            await logout();
            navigate("/login", { replace: true });
        } catch {
            navigate("/login", { replace: true });
        }
    }

    return (
        <header className="p-6 md:p-8 rounded-3xl bg-linear-to-r from-sky-900 to-sky-800 text-white shadow-lg">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide">
                        iRepair
                    </h1>

                    <p className="mt-2 text-lg font-medium text-sky-200">
                        Dashboard de Ordens de Serviço
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="text-right">
                        <p className="text-xs font-medium uppercase tracking-wide text-sky-300">
                            Usuário autenticado
                        </p>

                        <p className="mt-1 text-sm font-semibold text-white">
                            {user?.email}
                        </p>
                    </div>

                    <div className="h-10 w-px bg-sky-700" />

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-sm font-semibold transition-colors cursor-pointer"
                    >
                        Sair
                    </button>
                </div>
            </div>
        </header>
    );
}