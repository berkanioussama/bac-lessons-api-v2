import { Hono } from "hono";
import { LessonController } from "./lessons.controller";
import { GetAllLessonsUseCase } from "../application/queries/get-all-lessons.usecase";
import { GetLessonByIdUseCase } from "../application/queries/get-lesson-by-id.usecase";
import { LessonRepositoryImpl } from "../infrastructure/lesson.repository.impl";

const lessonRepositoryImpl = new LessonRepositoryImpl();
const getAllLessonsUseCase = new GetAllLessonsUseCase(lessonRepositoryImpl);
const getLessonByIdUseCase = new GetLessonByIdUseCase(lessonRepositoryImpl);

const lessonController = new LessonController(
    getAllLessonsUseCase,
    getLessonByIdUseCase
);

export const lessonRoutes = new Hono();

lessonRoutes.get("/", (c) => lessonController.getAllLessons(c))
lessonRoutes.get("/:id", (c) => lessonController.getLessonById(c))

export default lessonRoutes;