import { Lesson } from "../domain/lesson.entity";
import { LessonRepository } from "../domain/lesson.repository";
import { lessonsData } from "./lessons.data";

export class LessonRepositoryImpl implements LessonRepository {
    findAll(): Lesson[] {
        const lessons = lessonsData.map((lesson) => {
            return new Lesson(lesson.id, lesson.classId, lesson.title, lesson.trimestre);
        });
        return lessons;
    }
    findById(id: string): Lesson | null {
        const lesson = lessonsData.find((lesson) => lesson.id === id);
        if (!lesson) return null;
        return new Lesson(lesson.id, lesson.classId, lesson.title, lesson.trimestre);
    }
}