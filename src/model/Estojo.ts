import { Produto } from "./Produto";

export class Estojo extends Produto{

    private _compartimento: number;

     constructor(nome:string, codigo:number, estoque: number, categoria:number,preco:number,compartimento:number){
        super(nome,codigo,estoque,2,preco);
        this._compartimento = compartimento;
    }

    public get compartimento(){
        return this._compartimento;
    }

    public set compartimento(compartimento:number){
        this._compartimento = this.compartimento;
    }

    public visualizar(): void {
        super.visualizar();
        console.log('Compartimento do estojo: ' + this._compartimento);
        
    }
}