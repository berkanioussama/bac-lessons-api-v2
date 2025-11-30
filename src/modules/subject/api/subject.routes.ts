import { Hono } from "hono";
import { SubjectController } from "./subject.controller";
import { GetAllSubjectsUseCase } from "../application/queries/get-all-subjects.usecase";
import { GetSubjectByIdUseCase } from "../application/queries/get-subject-by-id.usecase";
import { SubjectRepositoryImpl } from "../infrastucture/subject-repository.impl";

const subjectRepositoryImpl = new SubjectRepositoryImpl();
const getAllSubjectsUseCase = new GetAllSubjectsUseCase(subjectRepositoryImpl);
const getSubjectByIdUseCase = new GetSubjectByIdUseCase(subjectRepositoryImpl);

const subjectController = new SubjectController(
    getAllSubjectsUseCase,
    getSubjectByIdUseCase
);

export const subjectRoutes = new Hono();

subjectRoutes.get("/", (c) => subjectController.getAllSubjects(c))
subjectRoutes.get("/:id", (c) => subjectController.getSubjectById(c))

export default subjectRoutes;