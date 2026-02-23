import express from "express";
import { addAttendance, getAllAttendance, updateAttendance, deleteAttendance, getAttendanceById } from "../controller/attendanceController.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { verifyToken } from "../middleware/authMiddleware.js";
const router = express.Router();

router.post("/attendance", addAttendance);
router.get("/attendance", getAllAttendance);
router.get("/attendance/:id", getAttendanceById);
router.put("/attendance/:id", updateAttendance);
router.delete("/attendance/:id", deleteAttendance);

export default router;