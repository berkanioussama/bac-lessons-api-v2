import { Lesson } from "../../domain/lesson.entity";
import { LessonOutputDTO } from "../dto/lesson-output.dto";

export class LessonMapper {
    static toDTO(lesson: Lesson): LessonOutputDTO {
        return {
            id: lesson.id,
            classId: lesson.classId,
            title: lesson.title,
            trimestre: lesson.trimestre,
        };
    }
}