import { Subject } from "./subject.entity";

export interface SubjectRepository {
    findAll(): Subject[]
    findById(id: string): Subject | null
    
}
