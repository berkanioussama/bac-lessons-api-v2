import { Context } from "hono";
import { GetLessonByIdUseCase } from "../application/queries/get-lesson-by-id.usecase";
import { GetAllLessonsUseCase } from "../application/queries/get-all-lessons.usecase";

export class LessonController {
    constructor(
        private getAllLessonsUseCase: GetAllLessonsUseCase,
        private getLessonByIdUseCase: GetLessonByIdUseCase
    ) {}

    getAllLessons(c: Context) {
        try {
            const lessons = this.getAllLessonsUseCase.execute();
            return c.json(lessons);
        } catch (error) {
            return c.json({ error: "Internal server error" }, 500);
        }
    }

    getLessonById(c: Context) {
        try {
            const lesson = this.getLessonByIdUseCase.execute(c.req.param("id"));
            return c.json(lesson);
        } catch (error) {
            return c.json({ error: "Internal server error" }, 500);
        }
    }
}