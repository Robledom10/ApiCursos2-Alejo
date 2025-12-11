// src/schemas/enrollement.schema.ts
import { z } from "zod";

export const createEnrollementSchema = z.object({
  studentId: z.number().min(1, "studentId debe ser un número válido"),
  courseId: z.number().min(1, "courseId debe ser un número válido"),
});

// Para actualizar, todos los campos opcionales
export const updateEnrollementSchema = createEnrollementSchema.partial();
