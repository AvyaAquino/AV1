import { StatusEtapa, TipoAeronave } from "../enums/enums";
import { Peca } from "./Peca";
import { Etapa } from "./Etapa";
import { Teste } from "./Teste";

export class Aeronave {
    codigo: string;
    modelo: string;
    tipo: TipoAeronave;
    capacidade: number;
    alcance: number;

    pecas: Peca[];
    etapas: Etapa[];
    testes: Teste[];

    constructor(codigo: string, modelo: string, tipo: TipoAeronave, capacidade: number, alcance: number) {
        this.codigo = codigo;
        this.modelo = modelo;
        this.tipo = tipo;
        this.capacidade = capacidade;
        this.alcance = alcance;

        this.pecas = [];
        this.etapas = [];
        this.testes = [];
    }

    adicionarPeca(peca: Peca): void {
        this.pecas.push(peca);
        console.log(`Peça ${peca.nome} adicionada à aeronave ${this.codigo}`);
    }
    adicionarEtapa(etapa: Etapa): void {
        this.etapas.push(etapa);
        console.log(`Etapa ${etapa.nome} adicionada à aeronave ${this.codigo}`);
    }
    adicionarTeste(teste: Teste): void {
        this.testes.push(teste);
        console.log(`Teste ${teste.tipo} adicionado à aeronave ${this.codigo}`);
    }

    avancarEtapaProducao(nomeEtapa: string): void {
        const indexEtapa = this.etapas.findIndex(e => e.nome === nomeEtapa);

        if (indexEtapa === -1) {
            console.log(`Etapa ${nomeEtapa} não encontrada na aeronave ${this.codigo}`);
            return;
        }

        const etapaAtual = this.etapas[indexEtapa];

        if (etapaAtual.status === StatusEtapa.PENDENTE) {
            if (indexEtapa === 0) {
                etapaAtual.iniciarEtapa();
            } else {
                const etapaAnterior = this.etapas[indexEtapa - 1];
                if (etapaAnterior.status === StatusEtapa.CONCLUIDA) {
                    etapaAtual.iniciarEtapa();
                } else {
                    console.log(`A etapa anterior ${etapaAnterior.nome} ainda não foi concluída.`);
                }
            }
        } else if (etapaAtual.status === StatusEtapa.EM_ANDAMENTO) {
            etapaAtual.finalizarEtapa();
        } else {
            console.log(`A etapa ${etapaAtual.nome} já está concluída.`);
        }
    }

    detalhes(): void {
        console.log(`\n--- Detalhes da Aeronave: ${this.modelo} (Código: ${this.codigo}) ---`);
        console.log(`| Tipo: ${this.tipo}`);
        console.log(`| Capacidade: ${this.capacidade} passageiros`);
        console.log(`| Alcance: ${this.alcance} km`);

        console.log("\n--- Peças Associadas ---");
        this.pecas.length > 0
            ? this.pecas.forEach(p => console.log(`| - ${p.nome} (${p.fornecedor}) - Status: ${p.status}`))
            : console.log("| Nenhuma peça associada.");

        console.log("\n--- Plano de Produção (Etapas) ---");
        if (this.etapas.length > 0) {
            this.etapas.forEach(e => {
                console.log(`| -> Etapa: ${e.nome} (Prazo: ${e.prazo}) - Status: ${e.status}`);
            });
        } else {
            console.log("| Nenhuma etapa definida.");
        }

        console.log("\n--- Testes Realizados ---");
        this.testes.length > 0
            ? this.testes.forEach(t => console.log(`| - Tipo: ${t.tipo} - Resultado: ${t.resultado}`))
            : console.log("| Nenhum teste realizado.");
        console.log("---------------------------------------------------\n");
    }
}