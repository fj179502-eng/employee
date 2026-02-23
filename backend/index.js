import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import departmentRoutes from "./routes/departmentRoutes.js";
import employeeRoutes from "./routes/employeeRoutes.js";
import attendanceRoutes from "./routes/attendanceRoutes.js"
import leaveRequestRoutes from "./routes/leaveRequestRoutes.js";
import leaveBalancesRoutes from "./routes/leaveBalancesRoutes.js";
const PORT = process.env.PORT || 5000;
const app = express();

app.use(express.json());
app.use(cors({ origin: "http://localhost:3000" }));
app.use("/api/auth", authRoutes);
app.use("/api/department", departmentRoutes);
app.use("/api/employee", employeeRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/request", leaveRequestRoutes);
app.use("/api/balance", leaveBalancesRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on the port http://localhost:${PORT}`);
})