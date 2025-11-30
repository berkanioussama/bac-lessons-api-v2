import { SubjectRepository } from "../../domain/subject.repository";
import { SubjectOutputDTO } from "../dto/subject-output.dto";
import { SubjectMapper } from "../mapper/subject.mapper";

export class GetSubjectByIdUseCase {
    constructor(private subjectRepository: SubjectRepository) {}

    execute(id: string): SubjectOutputDTO {
        const subject = this.subjectRepository.findById(id);

        if (!subject) {
            throw new Error('Subject not found');   
        }

        const output: SubjectOutputDTO = SubjectMapper.toDTO(subject);

        return output;
    }
}