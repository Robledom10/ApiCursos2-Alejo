import { ZodError, ZodTypeAny } from "zod";
import { Request, Response, NextFunction } from "express";

export const validateSchema = (schema: ZodTypeAny) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({
          ok: false,
          errors: error.issues.map(issue => ({
            campo: issue.path.join("."),
            mensaje: issue.message
          }))
        });
      }

      return res.status(500).json({ ok: false, message: "Error inesperado" });
    }
  };
