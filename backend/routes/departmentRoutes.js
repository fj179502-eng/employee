import express from "express";
import { addDepartment, getDepartment, getAllDepartment, updateDepartment, deleteDepartment } from "../controller/departmentController.js";
import { verifyToken } from '../middleware/authMiddleware.js';
import { allowRoles } from '../middleware/roleMiddleware.js';
const router = express.Router();

router.post("/department", verifyToken, allowRoles('admin', 'manager'), addDepartment);
router.get("/department", verifyToken, getAllDepartment);
router.get("/department/:id", verifyToken, getDepartment);
router.put("/department/:id", verifyToken, allowRoles('admin', 'manager'), updateDepartment);
router.delete("/department/:id", verifyToken, allowRoles('admin', 'manager'), deleteDepartment);

export default router;


