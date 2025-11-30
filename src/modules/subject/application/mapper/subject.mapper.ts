import { Subject } from "../../domain/subject.entity";
import { SubjectOutputDTO } from "../dto/subject-output.dto";

export class SubjectMapper {
  static toDTO(subject: Subject): SubjectOutputDTO {
    return {
      id: subject.id,
      name: subject.name,
      enName: subject.enName,
      tag: subject.tag,
    };
  }
}