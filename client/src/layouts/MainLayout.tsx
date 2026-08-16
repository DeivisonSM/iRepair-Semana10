import { Outlet } from 'react-router';

import { Sidebar } from "../components/Sidebar";
import { Header } from "../components/Header";

export function MainLayout() {
    return (
        <div className="max-w-7xl min-h-screen mx-auto p-4 md:p-8 space-y-6 bg-slate-50 text-slate-900 font-sans selection:bg-blue-100">
            <Header />

            <Sidebar />

            <main className="w-full">
                <Outlet />
            </main>
        </div>
    );
}