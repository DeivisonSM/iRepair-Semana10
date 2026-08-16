import { BrowserRouter, Routes, Route } from "react-router";
import { MainLayout } from "./layouts/MainLayout";

import { LoginPage } from "./pages/LoginPage";
import { DashboardPage } from "./pages/DashboardPage.tsx";
import { ClientsPage } from "./pages/ClientsPage.tsx";
import { ServiceOrdersPage } from "./pages/ServiceOrdersPage.tsx";
import { Route404Page } from "./pages/Route404Page.tsx";

import { PrivateRoute } from "./components/PrivateRoute";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        
        <Route element={<PrivateRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="clients" element={<ClientsPage />} />
            <Route path="service-orders" element={<ServiceOrdersPage />} />
            <Route path="*" element={<Route404Page />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}