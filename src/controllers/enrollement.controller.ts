import { Request, Response } from "express";
import { enrollementService } from "../services/enrollement.service";

export const enrollementController = {

    getAll(req: Request, res: Response) {
        const data = enrollementService.getAll();
        res.json(data);
    },

    getById(req: Request, res: Response) {
        const id = Number(req.params.id);
        const enrollement = enrollementService.getById(id);

        if (!enrollement) {
            return res.status(404).json({ message: "Enrollment no funciona" });
        }

        res.json(enrollement);
    },

    create(req: Request, res: Response) {
        const { studentId, courseId } = req.body;

        if (!studentId || !courseId) {
            return res.status(400).json({ message: "Estudiante id y curso id requerido" });
        }

        const newEnrollement = enrollementService.create(studentId, courseId);
        res.status(201).json(newEnrollement);
    },

    delete(req: Request, res: Response) {
        const id = Number(req.params.id);
        const deleted = enrollementService.delete(id);

        if (!deleted) {
            return res.status(404).json({ message: "Enrollment no funciona" });
        }

        res.json({ message: "Enrollment deleted successfully" });
    }
};
