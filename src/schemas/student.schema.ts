import { z } from "zod";

export const createStudentSchema = z.object({
  firstName: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
  lastName: z.string().min(3, "El apellido debe tener al menos 3 caracteres"),
  email: z.string().email("El email no es válido"),
});

export const updateStudentSchema = createStudentSchema.partial();

