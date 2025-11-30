export class Subject {
    private _id: string;
    private _name: string;
    private _enName: string;
    private _tag: string;

    constructor(id: string, name: string, enName: string, tag: string) {
        this._id = id;
        this._name = name;
        this._enName = enName;
        this._tag = tag;
    }

    get id() { return this._id }
    get name() { return this._name }
    get enName() { return this._enName }
    get tag() { return this._tag }

    toJSON() { return { id: this.id, name: this.name, enName: this.enName, tag: this.tag } }
}
