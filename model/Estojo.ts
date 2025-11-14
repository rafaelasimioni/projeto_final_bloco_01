import { Produto } from "./Produto";

export class Estojo extends Produto{

    private _compartimento: number;

     constructor(nome:string, codigo:number, estoque: number, categoria:string,compartimento:number){
        super(nome,codigo,estoque,categoria);
        this._compartimento = compartimento;
    }

    public get compartimento(){
        return this._compartimento;
    }

    public set compartimento(compartimento:number){
        this._compartimento = this.compartimento;
    }
}