// src/routes/students.routes.ts
import { Router } from "express";
import {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
} from "../controllers/students.controller";

import { validateSchema } from "../middlewares/validateSchema";
import {
  createStudentSchema,
  updateStudentSchema
} from "../schemas/student.schema";

const router = Router();

router.get("/", getAllStudents);
router.get("/:id", getStudentById);
router.post("/", validateSchema(createStudentSchema), createStudent);
router.put("/:id", validateSchema(updateStudentSchema), updateStudent);
router.delete("/:id", deleteStudent);

export default router;
