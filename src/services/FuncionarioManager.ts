import * as fs from 'fs';
import * as path from 'path';
import { Funcionario } from '../models/Funcionario';
import { NivelPermissao } from '../enums/enums';

export class FuncionarioManager {
    private funcionarios: Funcionario[] = [];
    private readonly filePath: string;

    constructor() {
        this.filePath = path.join(__dirname, '..', '..', 'data', 'funcionarios.json');
        this.carregarFuncionarios();
    }

    private carregarFuncionarios(): void {
        try {
            const dirPath = path.dirname(this.filePath);
            if (!fs.existsSync(dirPath)) {
                fs.mkdirSync(dirPath, { recursive: true });
            }

            if (!fs.existsSync(this.filePath)) {
                this.salvarFuncionarios();
                return;
            }

            const data = fs.readFileSync(this.filePath, 'utf-8');
            const funcionariosData: any[] = JSON.parse(data);
            this.funcionarios = funcionariosData.map(f => 
                new Funcionario(f.id, f.nome, f.telefone, f.endereco, f.usuario, f.senha, f.nivelPermissao as NivelPermissao)
            );
            console.log('Funcionários carregados com sucesso.');
        } catch (error) {
            console.error('Erro ao carregar funcionários:', error);
            this.funcionarios = [];
        }
    }

    private salvarFuncionarios(): void {
        try {
            const data = JSON.stringify(this.funcionarios, null, 2);
            fs.writeFileSync(this.filePath, data, 'utf-8');
        } catch (error) {
            console.error('Erro ao salvar funcionários:', error);
        }
    }

    adicionarFuncionario(funcionario: Funcionario): void {
        const existe = this.funcionarios.some(f => f.id === funcionario.id || f.usuario === funcionario.usuario);
        if (existe) {
            console.log(`Funcionário com ID ou usuário já existe.`);
            return;
        }

        this.funcionarios.push(funcionario);
        this.salvarFuncionarios();
        console.log(`Funcionário ${funcionario.nome} adicionado com sucesso.`);
    }

    buscarPorUsuario(usuario: string): Funcionario | undefined {
        return this.funcionarios.find(f => f.usuario === usuario);
    }

    listarFuncionarios(): Funcionario[] {
        return this.funcionarios;
    }
}