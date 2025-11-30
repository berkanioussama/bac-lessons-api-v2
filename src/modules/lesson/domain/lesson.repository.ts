import { Lesson } from "./lesson.entity";

export interface LessonRepository {
    findAll(): Lesson[]
    findById(id: string): Lesson | null
}