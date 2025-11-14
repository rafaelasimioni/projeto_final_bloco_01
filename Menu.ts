import readlinesync = require("readline-sync");
import { Estojo } from "./model/Estojo";

export function main(){

    let opcao: number;
    let continua = true

 

    while(continua){   

    console.log('\n******************************************\n',
        '        PAPELARIA GENERATION',
        '\n******************************************\n',
        '1 - LISTA DE PRODUTOS\n',
        '2 - COMPRAR\n',
        '3 - DEVOLUÇAO\n',
        '4 - INFORMAÇÕES DE PRODUTO\n',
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
            keyPress();
            break;


        case 2:
            console.log('\n----- CARRINHO DE COMPRAS -----\n');

            console.log('\nDesjesa renover algo do carrinho?: ')
            keyPress();
            break;

        case 3:
            console.log('\n----- DEVOLUÇÃO -----\n');
            keyPress();
            break;

        case 4:
            console.log('\n----- SAIBA MAIS -----\n');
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