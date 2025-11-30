export class Lesson {
    private _id: string;
    private _classId: string;
    private _title: string;
    private _trimestre: string;

    constructor(id: string, classId: string, title: string, trimestre: string) {
        this._id = id;
        this._classId = classId;
        this._title = title;
        this._trimestre = trimestre;
    }

    get id() { return this._id }
    get classId() { return this._classId }
    get title() { return this._title }
    get trimestre() { return this._trimestre }

    toJSON() { return this }
}