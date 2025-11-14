import { Produto } from "./Produto";

export class Caneta extends Produto{

    private _cor:string;

     constructor(nome:string, codigo:number, estoque: number, categoria:string,cor:string){
        super(nome,codigo,estoque,categoria);
        this._cor = cor;
    }

    public get cor(){
        return this._cor;
    }

    public set cor(cor:string){
        this._cor = cor;
    }


}