import { ProdutoRepository } from "../repository/ProdutoRepository";
import { Produto } from "../model/Produto";
import { EstoqueInsuficienteException } from "../exceptions/EstoqueInsuficienteException";

export class ProdutoController implements ProdutoRepository{
   

    private listaProdutos: Array<Produto> = new Array<Produto>();
    private carrinho: Produto[] = [];
    id:number = 0;

    listarProdutos(): void {
        for (let produto of this.listaProdutos){
            produto.visualizar();
        }
    }

    adicionarAoCarrinho(codigo: number): void {
    try {
        const produto = this.listaProdutos.find(p => p.codigo === codigo);

        if (!produto) {
            console.log("Produto não encontrado.");
            return;
        }

        if (produto.estoque <= 0) {
            throw new EstoqueInsuficienteException('Produto sem estoque!');
        }

        produto.estoque--;
        this.carrinho.push(produto);
        console.log("Produto adicionado ao carrinho!");
        
    } catch (e) {
        if (e instanceof EstoqueInsuficienteException) {
            console.log(e.message);
        } 
    }
}

        
    

    removerDoCarrinho(codigo: number): void {

        if (this.carrinho.length === 0){
        
            console.log('Carrinho sem produtos.');
            return;
        }
        
        const index = this.carrinho.findIndex(p => p.codigo === codigo);

        this.voltarParaEstoque(index);
        this.carrinho.splice(index,1);          
    
}

    gerarId():number{
        return ++this.id;
    }

    cadastar(produto:Produto):void{
        this.listaProdutos.push(produto);
    }

    visualizarCarrinho():void{
        console.log(this.carrinho);
    }
    
    somarCarrinho():number{
        let total = 0;
        for(let produto of this.carrinho){
            total += produto.preco;
            console.log(produto.nome +': ' + produto.preco)
            

        }
        console.log(`Total: R$ ${total.toFixed(2)}`)
        return total;
    }


    voltarParaEstoque(codigo: number): void {
    const produto = this.listaProdutos.find(p => p.codigo === codigo);

    if (!produto) return;

    produto.estoque++; 
    console.log(`Produto ${produto.nome} devolvido ao estoque!`);
}

}