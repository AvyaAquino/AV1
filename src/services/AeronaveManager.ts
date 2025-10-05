import * as fs from 'fs';
import * as path from 'path';
import { Aeronave } from "../models/Aeronave";
import { Peca } from "../models/Peca";
import { Etapa } from "../models/Etapa";
import { Teste } from "../models/Teste";
import { Funcionario } from '../models/Funcionario';

export class AeronaveManager {
    private aeronaves: Aeronave[] = [];
    private readonly filePath: string;

    constructor() {
        this.filePath = path.join(__dirname, '..', '..', 'data', 'aeronaves.json');
        this.carregarAeronaves();
    }

    private carregarAeronaves(): void {
        try {
            const dirPath = path.dirname(this.filePath);
            if (!fs.existsSync(dirPath)) {
                fs.mkdirSync(dirPath, { recursive: true });
            }
            
            if (!fs.existsSync(this.filePath)) {
                this.salvarAeronaves();
                return;
            }

            const data = fs.readFileSync(this.filePath, 'utf-8');
            const aeronavesData: any[] = JSON.parse(data);

            this.aeronaves = aeronavesData.map(aeroData => {
                const aeronave = new Aeronave(aeroData.codigo, aeroData.modelo, aeroData.tipo, aeroData.capacidade, aeroData.alcance);

                aeronave.pecas = aeroData.pecas.map((pecaData: any) => {
                    const peca = new Peca(pecaData.nome, pecaData.tipo, pecaData.fornecedor);
                    peca.status = pecaData.status;
                    return peca;
                });

                aeronave.etapas = aeroData.etapas.map((etapaData: any) => {
                    const etapa = new Etapa(etapaData.nome, etapaData.prazo);
                    etapa.status = etapaData.status;
                    etapa.responsaveis = etapaData.responsaveis.map((funcData: any) =>
                        new Funcionario(funcData.id, funcData.nome, funcData.telefone, funcData.endereco, funcData.usuario, funcData.senha, funcData.nivelPermissao)
                    );
                    return etapa;
                });

                aeronave.testes = aeroData.testes.map((testeData: any) => {
                    const teste = new Teste(testeData.tipo);
                    teste.resultado = testeData.resultado;
                    return teste;
                });

                return aeronave;
            });
            console.log('Aeronaves carregadas com sucesso.');
        } catch (error) {
            console.error('Erro ao carregar aeronaves:', error);
            this.aeronaves = [];
        }
    }
    public salvarAeronaves(): void {
        try {
            const data = JSON.stringify(this.aeronaves, null, 2);
            fs.writeFileSync(this.filePath, data, 'utf-8');
        } catch (error) {
            console.error('Erro ao salvar aeronaves:', error);
        }
    }

    adicionarAeronave(aeronave: Aeronave): void {
        const existe = this.aeronaves.some(a => a.codigo === aeronave.codigo);
        if (existe) {
            console.log(`Aeronave com código ${aeronave.codigo} já existe.`);
            return;
        }
        this.aeronaves.push(aeronave);
        this.salvarAeronaves();
        console.log(`Aeronave ${aeronave.modelo} ${aeronave.codigo} adicionada com sucesso.`);
    }

    buscarAeronavePorCodigo(codigo: string): Aeronave | undefined {
        return this.aeronaves.find(a => a.codigo === codigo);
    }

    listarAeronaves(): Aeronave[] {
        return this.aeronaves;
    }
}