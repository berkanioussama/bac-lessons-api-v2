import { LessonRepository } from "../../domain/lesson.repository";
import { LessonOutputDTO } from "../dto/lesson-output.dto";
import { LessonMapper } from "../mapper/lesson.mapper";

export class GetLessonByIdUseCase {
    constructor(private lessonRepository: LessonRepository) {}

    execute(id: string): LessonOutputDTO {
        const lesson = this.lessonRepository.findById(id);
        if (!lesson) {
            throw new Error('Lesson not found');
        }
        return LessonMapper.toDTO(lesson);
    }
}