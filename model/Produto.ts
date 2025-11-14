export abstract class Produto {
    private _nome:string;
    private _codigo:number;
    private _estoque:number;
    private _categoria:string;

    constructor(nome:string, codigo:number, estoque: number, categoria:string){
        this._nome = nome;
        this._codigo = codigo;
        this._estoque = estoque;
        this._categoria = categoria;
    }


    public get nome(){
        return this._nome;
    }

    public set nome(nome:string){
        this._nome = nome;
    }

     public get codigo(){
        return this._codigo;
    }

    public set codigo(codigo:number){
        this._codigo = codigo;
    }

     public get estoque(){
        return this._estoque;
    }

    public set estoque(estoque:number){
        this._estoque = estoque;
    }

     public get categoria(){
        return this._categoria;
    }

    public set categoria(categoria:string){
        this._categoria = categoria;
    }
}