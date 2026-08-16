import { NavLink } from "react-router";

export function Sidebar() {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2.5 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
      isActive
        ? "bg-sky-700 text-white shadow-md shadow-sky-900/10"
        : "text-slate-600 hover:bg-sky-50 hover:text-sky-800"
    }`;

  return (
    <nav className="flex flex-wrap items-center gap-2 p-2 bg-white rounded-2xl shadow-sm border border-slate-200 w-fit">
      <NavLink to="/" className={navLinkClass}>
        <span className="text-lg">📊</span>
        Dashboard
      </NavLink>

      <NavLink to="/clients" className={navLinkClass}>
        <span className="text-lg">👥</span>
        Clientes
      </NavLink>

      <NavLink to="/service-orders" className={navLinkClass}>
        <span className="text-lg">🛠️</span>
        Ordens de Serviço
      </NavLink>
    </nav>
  );
}