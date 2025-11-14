import { Produto } from "../model/Produto";

export interface ProdutoRepository{
  
    listarProdutos():void;
    adicionarAoCarrinho(codigo:number):void;
    removerDoCarrinho(codigo:number): void;
    
    
}