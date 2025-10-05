import { StatusPeca, TipoPeca } from "../enums/enums";

export class Peca {
    nome: string;
    tipo: TipoPeca;
    fornecedor: string;
    status: StatusPeca;

    constructor(nome: string, tipo: TipoPeca, fornecedor: string) {
        this.nome = nome;
        this.tipo = tipo;
        this.fornecedor = fornecedor;
        this.status = StatusPeca.EM_PRODUCAO;
    }

    public atualizarStatus(novoStatus: StatusPeca): void {
        console.log(`Status da peça "${this.nome}" alterado de "${this.status}" para "${novoStatus}".`);
        this.status = novoStatus;
    }

}