import { LessonRepository } from "../../domain/lesson.repository";
import { LessonOutputDTO } from "../dto/lesson-output.dto";
import { LessonMapper } from "../mapper/lesson.mapper";

export class GetAllLessonsUseCase {
    constructor(private lessonRepository: LessonRepository) {}

    execute(): LessonOutputDTO[] {
        const lessons = this.lessonRepository.findAll();
        const output: LessonOutputDTO[] = lessons.map((lesson) => LessonMapper.toDTO(lesson));
        return output;
    }
}