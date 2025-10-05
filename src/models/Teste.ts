import { TipoTeste, ResultadoTeste } from "../enums/enums";

export class Teste {
    tipo: TipoTeste;
    resultado: ResultadoTeste | null;

    constructor(tipo: TipoTeste) {
        this.tipo = tipo;
        this.resultado = null;
    }
    
    executar(resultado: ResultadoTeste) {
        this.resultado = resultado;
        console.log(`Teste ${this.tipo} executado com resultado: ${this.resultado}`);
    }
}