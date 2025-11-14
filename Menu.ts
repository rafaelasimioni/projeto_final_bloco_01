import readlinesync = require("readline-sync");
import { Estojo } from "./src/model/Estojo";
import { ProdutoController } from "./src/controller/ProdutoController";
import { Caneta } from "./src/model/Caneta";

export function main(){

    let produtos: ProdutoController = new ProdutoController();
    let opcao, codigo: number;
    let continua = true

 
    let caneta1: Caneta = new Caneta('Caneca Bic', produtos.gerarId(),5,1,3.50,'Preta',);
    produtos.cadastar(caneta1);
    let caneta2: Caneta = new Caneta('Caneca Bic', produtos.gerarId(),10,1,3.50,'Azul');
    produtos.cadastar(caneta2);
    let caneta3: Caneta = new Caneta('Pentel Energel', produtos.gerarId(),2,1,13.90,'Preta');
    produtos.cadastar(caneta3);
    let caneta4: Caneta = new Caneta('Pentel Energel', produtos.gerarId(),2,1,13.90,'Azul');
    produtos.cadastar(caneta4);
    let estojo1: Estojo = new Estojo('Estojo Minnie', produtos.gerarId(),3,2,29.90,2);
    produtos.cadastar(estojo1);
    let estojo2: Estojo = new Estojo('Estojo Pateta', produtos.gerarId(),10,2,29.90,2);
    produtos.cadastar(estojo2);
    let estojo3: Estojo = new Estojo('Estojo Pikachu', produtos.gerarId(),5,2,25.90,1);
    produtos.cadastar(estojo3);
    let estojo4: Estojo = new Estojo('Estojo Mario', produtos.gerarId(),2,2,25.90,1);
    produtos.cadastar(estojo4);

   
   

    while(continua){   

    console.log('\n******************************************\n',
        '        PAPELARIA GENERATION',
        '\n******************************************\n',
        '1 - LISTA DE PRODUTOS\n',
        '2 - COMPRAR\n',
        '3 - REMOVER DO CARRINHO\n',
        '4 - FINALIZAR COMPRA\n',
        '5 - SAIR\n',
        
    );

    console.log('Entre com a opção desejada: ');
    opcao = readlinesync.questionInt('');

    if (opcao == 5){
        console.log('\nObrigado pela preferência!');
        sobre();
        continua = false;
        continue;
        
    }

    switch(opcao){
        case 1:
            console.log('\n----- LISTA DE PRODUTOS -----\n');
            produtos.listarProdutos();

            keyPress();
            break;


        case 2:
            console.log('\n----- CARRINHO DE COMPRAS -----\n');
            console.log("Digite o código do Produto: ")
            codigo = readlinesync.questionInt("");
            produtos.adicionarAoCarrinho(codigo);

            keyPress();
            break;

        case 3:
            console.log('\n----- REMOVER DO CARRINHO -----\n');
            console.log('Seu carrinho:\n')
            produtos.visualizarCarrinho();
            console.log('Qual produto deseja remover(informar o código): ')
            codigo = readlinesync.questionInt("");
            produtos.removerDoCarrinho(codigo);
            keyPress();
            break;

        case 4:
            console.log('\n----- FINALIZAR COMPRA -----\n');
            produtos.somarCarrinho();
            console.log('\nDesejando mais produtos, volte para o Menu e clique opção 2')
            console.log('Se está satisfeito, volte para menu e clique na opção 5')
        
            keyPress();
            break;

        default:
            console.log('\nOpção inválida!\n');
            keyPress();
            break;
    }

}

}


function sobre(): void{
    console.log('\n-------------------------------------------------------\n');
    console.log('Projeto Desenvolvido por: Rafaela Simioni de Ávila');
    console.log('Generation Brasil - generation@generation.org');
    console.log('\n-------------------------------------------------------');
}


function keyPress(): void {
    console.log("\nPressione enter para continuar...");
    readlinesync.prompt();
}


main()