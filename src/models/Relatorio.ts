import * as fs from 'fs';
import { Aeronave } from "./Aeronave";

export class Relatorio {
    gerarRelatorio(aeronave: Aeronave, nomeCliente: string, dataEntrega: string): string {
        let conteudo = `=================================================\n`;
        conteudo += `  RELATÓRIO FINAL DE ENTREGA - AERONAVE ${aeronave.codigo}\n`;
        conteudo += `=================================================\n\n`;
        
        conteudo += `A. DADOS DA ENTREGA\n`;
        conteudo += `   - Cliente: ${nomeCliente}\n`;
        conteudo += `   - Data: ${dataEntrega}\n\n`;

        conteudo += `B. ESPECIFICAÇÕES DA AERONAVE\n`;
        conteudo += `   - Modelo: ${aeronave.modelo}\n`;
        conteudo += `   - Tipo: ${aeronave.tipo}\n`;
        conteudo += `   - Capacidade: ${aeronave.capacidade} passageiros\n`;
        conteudo += `   - Alcance: ${aeronave.alcance} km\n\n`;

        conteudo += `C. PEÇAS UTILIZADAS\n`;
        if (aeronave.pecas.length > 0) {
            aeronave.pecas.forEach(p => {
                conteudo += `   - ${p.nome} (Fornecedor: ${p.fornecedor}) - Status: ${p.status}\n`;
            });
        } else {
            conteudo += `   - Nenhuma peça registrada.\n`;
        }
        conteudo += `\n`;

        conteudo += `D. ETAPAS DE PRODUÇÃO REALIZADAS\n`;
        if (aeronave.etapas.length > 0) {
            aeronave.etapas.forEach(e => {
                conteudo += `   - ${e.nome} (Prazo: ${e.prazo}) - Status: ${e.status}\n`;
            });
        } else {
            conteudo += `   - Nenhuma etapa registrada.\n`;
        }
        conteudo += `\n`;

        conteudo += `E. RESULTADOS DOS TESTES\n`;
        if (aeronave.testes.length > 0) {
            aeronave.testes.forEach(t => {
                conteudo += `   - Teste de ${t.tipo}: ${t.resultado || 'Pendente'}\n`;
            });
        } else {
            conteudo += `   - Nenhum teste registrado.\n`;
        }
        conteudo += `\n`;

        conteudo += `-------------------------------------------------\n`;
        conteudo += `  Aeronave inspecionada e pronta para entrega.\n`;
        conteudo += `-------------------------------------------------\n`;

        return conteudo;
    }

     salvarEmArquivo(conteudo: string, nomeArquivo: string): void {
        try {
            fs.writeFileSync(nomeArquivo, conteudo, 'utf-8');
            console.log(`\nRelatório salvo com sucesso no arquivo "${nomeArquivo}"!`);
        } catch (error) {
            console.error(`\nErro ao salvar o relatório em arquivo: `, error);
        }
    }
}