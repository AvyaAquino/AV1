import { StatusEtapa } from "../enums/enums";
import { Funcionario } from "./Funcionario";

export class Etapa {
    nome: string;
    prazo: string;
    status: StatusEtapa;
    responsaveis: Funcionario[];

    constructor(nome: string, prazo: string) {
        this.nome = nome;
        this.prazo = prazo;
        this.status = StatusEtapa.PENDENTE;
        this.responsaveis = [];
    }

    iniciarEtapa(): void {
        if (this.status === StatusEtapa.PENDENTE) {
            this.status = StatusEtapa.EM_ANDAMENTO;
            console.log(`Etapa ${this.nome} iniciada.`);
        } else {
            console.log(`Etapa ${this.nome} não pode ser iniciada. Status atual: ${this.status}`);
        }
    }

    finalizarEtapa(): void {
        if (this.status === StatusEtapa.EM_ANDAMENTO) {
            this.status = StatusEtapa.CONCLUIDA;
            console.log(`Etapa ${this.nome} concluída.`);
        } else {
            console.log(`Etapa ${this.nome} não pode ser concluída. Status atual: ${this.status}`);
        }
    }

    associarResponsavel(funcionario: Funcionario): void {
        const responsavelJaAssociado = this.responsaveis.some(f => f.id === funcionario.id);

        if (!responsavelJaAssociado) {
            this.responsaveis.push(funcionario);
            console.log(`Funcionário ${funcionario.nome} associado à etapa ${this.nome}.`);
        } else {
            console.log(`Funcionário ${funcionario.nome} já está associado à esta etapa.`);
        }
    }

    listarResponsaveis(): void {
        console.log(`Responsáveis pela etapa ${this.nome}:`);
        if (this.responsaveis.length === 0) {   
            console.log("Nenhum responsável associado.");
        } else {
            this.responsaveis.forEach(func => {
                console.log(`- Nome: ${func.nome} (ID: ${func.id})`);
            });
        }
    }
}