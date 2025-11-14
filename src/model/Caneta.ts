import { Produto } from "./Produto";

export class Caneta extends Produto{

    private _cor:string;

     constructor(nome:string, codigo:number, estoque: number, categoria:number,preco:number,cor:string){
        super(nome,codigo,estoque,1,preco);
        this._cor = cor;
    }

    public get cor(){
        return this._cor;
    }

    public set cor(cor:string){
        this._cor = cor;
    }

    public visualizar(): void {
        super.visualizar();
        console.log('Cor da caneta: ' + this._cor);
    }

}