// src/schemas/course.schema.ts
import { z } from "zod";

export const createCourseSchema = z.object({
  code: z.string().min(3, "El código debe tener al menos 3 caracteres"),
  name: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
  capacity: z.number().min(1, "La capacidad debe ser mínimo 1"),
});

export const updateCourseSchema = createCourseSchema.partial();
