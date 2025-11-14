import { Produto } from "../model/Produto";

export interface ProdutoRepository{
  
    listarProdutos():void;
    aidcionarAoCarrinho(codigo:number):void;
    deletarDoCarrinho(codigo:number): void;
    procurarPorCodigo(codigo:number):void;
    
}