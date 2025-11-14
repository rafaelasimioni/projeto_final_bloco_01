export abstract class Produto {
    private _nome:string;
    private _codigo:number;
    private _estoque:number;
    private _categoria:number;
    private _preco: number;

    constructor(nome:string, codigo:number, estoque: number, categoria:number,preco:number){
        this._nome = nome;
        this._codigo = codigo;
        this._estoque = estoque;
        this._categoria = categoria;
        this._preco = preco;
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

    public set categoria(categoria:number){
        this._categoria = categoria;
    }


    public get preco(){
        return this._preco;
    }

    public set preco(preco:number){
        this._preco = preco;
    }




    public visualizar(): void{
        let categoria: string = "";

        switch(this._categoria){
            case 1:
                categoria = 'Caneta';
                break;

            case 2:
                categoria = 'Estojo';
                break;
            }

            console.log('\n-----------------------------------------------\n');
            console.log('Nome: ' + this._nome);
            console.log('Código: ' + this._codigo);
            console.log('Em estoque: ' + this._estoque + ' unidade(s)');
            console.log('Categoria: ' + this._categoria);
    }
}