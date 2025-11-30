import { SubjectRepository } from "../domain/subject.repository";
import { Subject } from "../domain/subject.entity";
import { subjectsData } from "./subjects.data";

export class SubjectRepositoryImpl implements SubjectRepository {
    findAll(): Subject[] {
        const subjects = subjectsData.map((subject) => {
            return new Subject(subject.id, subject.name, subject.enName, subject.tag);
        });
        return subjects;
    }
    findById(id: string): Subject | null {
        const subject = subjectsData.find((subject) => subject.id === id);
        if (!subject) return null;
        return new Subject(subject.id, subject.name, subject.enName, subject.tag);
    }
}