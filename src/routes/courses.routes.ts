import { Router } from "express";
import {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse
} from "../controllers/courses.controller";

import { validateSchema } from "../middlewares/validateSchema";
import { createCourseSchema, updateCourseSchema } from "../schemas/course.schema";

const router = Router();

router.get("/", getAllCourses);
router.get("/:id", getCourseById);
router.post("/", validateSchema(createCourseSchema), createCourse);
router.put("/:id", validateSchema(updateCourseSchema), updateCourse);
router.delete("/:id", deleteCourse);

export default router;
