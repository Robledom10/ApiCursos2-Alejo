import { Request, Response } from "express";
import { studentService } from "../services/student.service";

export const studentController = {

    getAll(req: Request, res: Response) {
        res.json(studentService.getAll());
    },

    getById(req: Request, res: Response) {
        const id = Number(req.params.id);
        const student = studentService.getById(id);

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json(student);
    },

    create(req: Request, res: Response) {
        const { firstName, lastName, email } = req.body;

        if (!firstName || !lastName || !email) {
            return res.status(400).json({
                message: "firstName, lastName and email are required"
            });
        }

        const newStudent = studentService.create(firstName, lastName, email);
        res.status(201).json(newStudent);
    },

    update(req: Request, res: Response) {
        const id = Number(req.params.id);
        const updatedStudent = studentService.update(id, req.body);

        if (!updatedStudent) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json(updatedStudent);
    },

    delete(req: Request, res: Response) {
        const id = Number(req.params.id);
        const deleted = studentService.delete(id);

        if (!deleted) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json({ message: "Student deleted successfully" });
    }
};
