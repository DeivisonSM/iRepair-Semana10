import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import clientsRoutes from "../domains/clients/clients.routes";
import serviceOrdersRoutes from "../domains/service-orders/service-orders.routes";
import authRoutes from "../domains/auth/auth.routes";

const app = express();

app.use(cors({
    origin: "http://localhost:8080",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use("/clients", clientsRoutes);
app.use("/service-orders", serviceOrdersRoutes);
app.use("/auth", authRoutes);

export { app };