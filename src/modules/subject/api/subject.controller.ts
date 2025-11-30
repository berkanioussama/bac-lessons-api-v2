import { Context } from "hono";
import { GetSubjectByIdUseCase } from "../application/queries/get-subject-by-id.usecase";
import { GetAllSubjectsUseCase } from "../application/queries/get-all-subjects.usecase";

export class SubjectController {
    constructor(
        private getAllSubjectsUseCase: GetAllSubjectsUseCase,
        private getSubjectByIdUseCase: GetSubjectByIdUseCase
    ) {}

    getAllSubjects(c: Context) {
        try {
            const subjects = this.getAllSubjectsUseCase.execute();
            return c.json(subjects);
        } catch (error) {
            return c.json({ error: "Internal server error" }, 500);
        }
    }

    getSubjectById(c: Context) {
        try {
            const subject = this.getSubjectByIdUseCase.execute(c.req.param("id"));
            return c.json(subject);
        } catch (error) {
            return c.json({ error: "Internal server error" }, 500);
        }
    }
}
    