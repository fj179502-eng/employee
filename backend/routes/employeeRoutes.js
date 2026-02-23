import express from "express";
import { createEmployee, updateEmployee, getAllEmployee, getEmployee, deleteEmployee } from "../controller/employeeController.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { verifyToken } from "../middleware/authMiddleware.js";
const router = express.Router();

router.post("/employee", verifyToken, allowRoles('admin', 'manager'), createEmployee);
router.get("/employee/:id", verifyToken, getEmployee);
router.get("/employee", verifyToken, getAllEmployee);
router.put("/employee/:id", verifyToken, allowRoles('admin', 'manager'), updateEmployee);
router.delete("/employee/:id", verifyToken, allowRoles('admin', 'manager'), deleteEmployee);

export default router;