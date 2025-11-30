import { SubjectRepository } from "../../domain/subject.repository";
import { SubjectOutputDTO } from "../dto/subject-output.dto";
import { SubjectMapper } from "../mapper/subject.mapper";

export class GetAllSubjectsUseCase {
  constructor(private subjectRepository: SubjectRepository) {}

  execute(): SubjectOutputDTO[] {
    const subjects = this.subjectRepository.findAll();

    const output: SubjectOutputDTO[] = subjects.map((subject) => SubjectMapper.toDTO(subject));

    return output;
  }
}