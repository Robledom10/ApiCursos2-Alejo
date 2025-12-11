import { Router } from "express";
import {
    getAllEnrollements,
    getEnrollementById,
    getEnrollementsByStudentId,
    getEnrollementsByCourseId,
    createEnrollement,
    updateEnrollement,
    deleteEnrollement,
} from "../controllers/enrollements.controller";

import { validateCourseCapacity } from "../middlewares/validate-course-capacity.middleware";
import { validateSchema } from "../middlewares/validateSchema";
import {
    createEnrollementSchema,
    updateEnrollementSchema
} from "../schemas/enrollement.schema";

const router = Router();

router.get("/", getAllEnrollements);
router.get("/:id", getEnrollementById);
router.get("/students/:id", getEnrollementsByStudentId);
router.get("/courses/:id", getEnrollementsByCourseId);
router.post("/", validateSchema(createEnrollementSchema), validateCourseCapacity, createEnrollement);
router.put("/:id", validateSchema(updateEnrollementSchema), updateEnrollement);
router.delete("/:id", deleteEnrollement);

export default router;

