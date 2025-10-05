import inquirer from 'inquirer';
import { FuncionarioManager } from './services/FuncionarioManager';
import { AeronaveManager } from './services/AeronaveManager';
import { Funcionario } from './models/Funcionario';
import { NivelPermissao, TipoAeronave, TipoPeca, TipoTeste, ResultadoTeste, StatusPeca } from './enums/enums'; 
import { Aeronave } from './models/Aeronave';
import { Peca } from './models/Peca';
import { Etapa } from './models/Etapa';
import { Teste } from './models/Teste';
import { Relatorio } from './models/Relatorio';

class AerocodeCLI {
    private funcionarioManager: FuncionarioManager;
    private aeronaveManager: AeronaveManager;
    private usuarioLogado: Funcionario | null = null;

    constructor() {
        this.funcionarioManager = new FuncionarioManager();
        this.aeronaveManager = new AeronaveManager();
    }
    
    public async iniciar(): Promise<void> {
        console.log('=========================================');
        console.log('   Bem-vindo ao Sistema AeroCode   ');
        console.log('=========================================');
        
        this.criarAdminPadrao();
        await this.realizarLogin();

        if (this.usuarioLogado) {
            console.log(`\nLogin bem-sucedido! Bem-vindo(a), ${this.usuarioLogado.nome}.`);
            await this.exibirMenuPrincipal();
        } else {
            console.log('\nFalha no login. O sistema será encerrado.');
        }
    }

    private criarAdminPadrao(): void {
        if (this.funcionarioManager.listarFuncionarios().length === 0) {
            const admin = new Funcionario('admin01', 'Administrador Padrão', '000', 'N/A', 'admin', 'admin', NivelPermissao.ADMINISTRADOR);
            this.funcionarioManager.adicionarFuncionario(admin);
            console.log('\nNenhum usuário encontrado. Um administrador padrão foi criado:');
            console.log('Usuário: admin | Senha: admin\n');
        }
    }

    private async realizarLogin(): Promise<void> {
        const respostas = await inquirer.prompt([{ type: 'input', name: 'usuario', message: 'Usuário:' }, { type: 'password', name: 'senha', message: 'Senha:', mask: '*' }]);
        const funcionario = this.funcionarioManager.buscarPorUsuario(respostas.usuario);
        if (funcionario && funcionario.autenticar(respostas.usuario, respostas.senha)) { this.usuarioLogado = funcionario; }
    }

    private async exibirMenuPrincipal(): Promise<void> {
        if (!this.usuarioLogado) return;
        let sair = false;
        while (!sair) {
            switch (this.usuarioLogado.nivelPermissao) {
                case NivelPermissao.ADMINISTRADOR: sair = await this.menuAdmin(); break;
                case NivelPermissao.ENGENHEIRO: sair = await this.menuEngenheiro(); break;
                case NivelPermissao.OPERADOR: sair = await this.menuOperador(); break;
            }
        }
        console.log("Logout realizado. Obrigado por usar o AeroCode!");
    }

    private async menuAdmin(): Promise<boolean> {
        const { opcao } = await inquirer.prompt({ type: 'list', name: 'opcao', message: 'Menu Administrador', choices: ['Gerenciar Funcionários', 'Gerenciar Aeronaves', 'Fazer Logout'] });
        switch (opcao) {
            case 'Gerenciar Funcionários': await this.menuGerenciarFuncionarios(); return false;
            case 'Gerenciar Aeronaves': await this.menuGerenciarAeronaves(); return false;
            case 'Fazer Logout': return true;
        }
        return false;
    }
    private async menuEngenheiro(): Promise<boolean> {
        const { opcao } = await inquirer.prompt({
            type: 'list', name: 'opcao', message: 'Menu Engenheiro',
            choices: ['Gerenciar Aeronaves', 'Fazer Logout']
        });
        switch (opcao) {
            case 'Gerenciar Aeronaves': await this.menuGerenciarAeronaves(); return false;
            case 'Fazer Logout': return true;
        }
        return false;
    }

    private async menuOperador(): Promise<boolean> {
        const { opcao } = await inquirer.prompt({
            type: 'list', name: 'opcao', message: 'Menu Operador',
            choices: [
                'Listar Todas as Aeronaves',
                'Consultar Detalhes de uma Aeronave',
                'Avançar Etapa de Produção',
                'Fazer Logout'
            ]
        });
        switch (opcao) {
            case 'Listar Todas as Aeronaves': await this.listarAeronaves(); return false;
            case 'Consultar Detalhes de uma Aeronave': await this.consultarDetalhesAeronave(); return false;
            case 'Avançar Etapa de Produção': await this.selecionarAeronaveParaAvancarEtapa(); return false;
            case 'Fazer Logout': return true;
        }
        return false;
    }

    private async menuGerenciarFuncionarios(): Promise<void> {
        let voltar = false;
        while (!voltar) {
            const { opcao } = await inquirer.prompt({
                type: 'list', name: 'opcao', message: 'Gerenciar Funcionários',
                choices: ['Adicionar Novo Funcionário', 'Listar Todos os Funcionários', 'Voltar ao Menu Principal']
            });
            switch (opcao) {
                case 'Adicionar Novo Funcionário': await this.adicionarFuncionario(); break;
                case 'Listar Todos os Funcionários': await this.listarFuncionarios(); break;
                case 'Voltar ao Menu Principal': voltar = true; break;
            }
        }
    }

    private async adicionarFuncionario(): Promise<void> {
        console.log("\n--- Adicionar Novo Funcionário ---");
        const respostas = await inquirer.prompt([
            { type: 'input', name: 'id', message: 'ID (único):' }, { type: 'input', name: 'nome', message: 'Nome Completo:' },
            { type: 'input', name: 'telefone', message: 'Telefone:' }, { type: 'input', name: 'endereco', message: 'Endereço:' },
            { type: 'input', name: 'usuario', message: 'Nome de Usuário (para login):' }, { type: 'password', name: 'senha', message: 'Senha:', mask: '*' },
            { type: 'list', name: 'nivelPermissao', message: 'Nível de Permissão:', choices: Object.values(NivelPermissao) }
        ]);
        const novoFuncionario = new Funcionario(respostas.id, respostas.nome, respostas.telefone, respostas.endereco, respostas.usuario, respostas.senha, respostas.nivelPermissao);
        this.funcionarioManager.adicionarFuncionario(novoFuncionario);
        await this.pressioneEnterParaContinuar();
    }

    private async listarFuncionarios(): Promise<void> {
        console.log("\n--- Lista de Funcionários Cadastrados ---");
        const funcionarios = this.funcionarioManager.listarFuncionarios();
        if (funcionarios.length === 0) { console.log("Nenhum funcionário cadastrado."); }
        else { funcionarios.forEach(f => { console.log(`ID: ${f.id} | Nome: ${f.nome} | Usuário: ${f.usuario} | Nível: ${f.nivelPermissao}`); }); }
        await this.pressioneEnterParaContinuar();
    }

    private async menuGerenciarAeronaves(): Promise<void> {
        let voltar = false;
        while (!voltar) {
            const { opcao } = await inquirer.prompt({
                type: 'list', name: 'opcao', message: 'Gerenciar Aeronaves',
                choices: ['Adicionar Nova Aeronave', 'Listar Todas as Aeronaves', 'Consultar Detalhes de uma Aeronave', 'Gerenciar Produção de uma Aeronave', 'Voltar ao Menu Principal']
            });
            switch (opcao) {
                case 'Adicionar Nova Aeronave': await this.adicionarAeronave(); break;
                case 'Listar Todas as Aeronaves': await this.listarAeronaves(); break;
                case 'Consultar Detalhes de uma Aeronave': await this.consultarDetalhesAeronave(); break;
                case 'Gerenciar Produção de uma Aeronave': await this.selecionarAeronaveParaGerenciar(); break;
                case 'Voltar ao Menu Principal': voltar = true; break;
            }
        }
    }

    private async adicionarAeronave(): Promise<void> {
        console.log("\n--- Adicionar Nova Aeronave ---");
        const respostas = await inquirer.prompt([
            { type: 'input', name: 'codigo', message: 'Código (único):' }, { type: 'input', name: 'modelo', message: 'Modelo:' },
            { type: 'list', name: 'tipo', message: 'Tipo:', choices: Object.values(TipoAeronave) },
            { type: 'input', name: 'capacidade', message: 'Capacidade de passageiros:', validate: (input) => !isNaN(parseInt(input)) || 'Por favor, insira um número válido.' },
            { type: 'input', name: 'alcance', message: 'Alcance (km):', validate: (input) => !isNaN(parseInt(input)) || 'Por favor, insira um número válido.' }
        ]);
        const novaAeronave = new Aeronave(respostas.codigo, respostas.modelo, respostas.tipo, parseInt(respostas.capacidade), parseInt(respostas.alcance));
        this.aeronaveManager.adicionarAeronave(novaAeronave);
        await this.pressioneEnterParaContinuar();
    }

    private async listarAeronaves(): Promise<void> {
        console.log("\n--- Lista de Aeronaves Cadastradas ---");
        const aeronaves = this.aeronaveManager.listarAeronaves();
        if (aeronaves.length === 0) { console.log("Nenhuma aeronave cadastrada."); }
        else { aeronaves.forEach(a => { console.log(`Código: ${a.codigo} | Modelo: ${a.modelo} | Tipo: ${a.tipo}`); }); }
        await this.pressioneEnterParaContinuar();
    }

    private async consultarDetalhesAeronave(): Promise<void> {
        const { codigo } = await inquirer.prompt([{ type: 'input', name: 'codigo', message: 'Digite o código da aeronave para consultar:' }]);
        const aeronave = this.aeronaveManager.buscarAeronavePorCodigo(codigo);
        if (aeronave) { aeronave.detalhes(); }
        else { console.log(`\nAeronave com código "${codigo}" não encontrada.`); }
        await this.pressioneEnterParaContinuar();
    }
    
    private async selecionarAeronaveParaGerenciar(): Promise<void> {
        const { codigo } = await inquirer.prompt([{ type: 'input', name: 'codigo', message: 'Digite o código da aeronave que deseja gerenciar:' }]);
        const aeronave = this.aeronaveManager.buscarAeronavePorCodigo(codigo);
        if (aeronave) { await this.menuDeProducao(aeronave); }
        else { console.log(`\nAeronave com código "${codigo}" não encontrada.`); await this.pressioneEnterParaContinuar(); }
    }

    private async selecionarAeronaveParaAvancarEtapa(): Promise<void> {
        const { codigo } = await inquirer.prompt([{ type: 'input', name: 'codigo', message: 'Digite o código da aeronave para avançar a etapa:' }]);
        const aeronave = this.aeronaveManager.buscarAeronavePorCodigo(codigo);
        if (aeronave) {
            await this.avancarEtapaProducaoAeronave(aeronave);
        } else {
            console.log(`\nAeronave com código "${codigo}" não encontrada.`);
            await this.pressioneEnterParaContinuar();
        }
    }

    private async menuDeProducao(aeronave: Aeronave): Promise<void> {
        let voltar = false;
        while (!voltar) {
            console.log(`\n--- Gerenciando Produção da Aeronave: ${aeronave.modelo} (${aeronave.codigo}) ---`);
            aeronave.detalhes();
            const { opcao } = await inquirer.prompt({
                type: 'list', name: 'opcao', message: 'Selecione uma ação:',
                choices: ['Adicionar Peça', 'Atualizar Status de uma Peça', 'Adicionar Etapa de Produção', 'Associar Funcionário a uma Etapa', 'Avançar Etapa de Produção', 'Registrar Teste', 'Gerar Relatório Final', 'Voltar']
            });
            switch (opcao) {
                case 'Adicionar Peça': await this.adicionarPecaAeronave(aeronave); break;
                case 'Atualizar Status de uma Peça': await this.atualizarStatusPeca(aeronave); break;
                case 'Adicionar Etapa de Produção': await this.adicionarEtapaAeronave(aeronave); break;
                case 'Associar Funcionário a uma Etapa': await this.associarFuncionarioEtapa(aeronave); break;
                case 'Avançar Etapa de Produção': await this.avancarEtapaProducaoAeronave(aeronave); break;
                case 'Registrar Teste': await this.registrarTesteAeronave(aeronave); break;
                case 'Gerar Relatório Final': await this.gerarRelatorioFinal(aeronave); break;
                case 'Voltar': voltar = true; break;
            }
        }
    }

    private async adicionarPecaAeronave(aeronave: Aeronave): Promise<void> {
        console.log("\n--- Adicionar Peça à Aeronave ---");
        const respostas = await inquirer.prompt([
            { type: 'input', name: 'nome', message: 'Nome da peça:' },
            { type: 'list', name: 'tipo', message: 'Tipo da peça:', choices: Object.values(TipoPeca) },
            { type: 'input', name: 'fornecedor', message: 'Fornecedor:' }
        ]);
        const novaPeca = new Peca(respostas.nome, respostas.tipo, respostas.fornecedor);
        aeronave.adicionarPeca(novaPeca);
        this.aeronaveManager.salvarAeronaves();
        await this.pressioneEnterParaContinuar();
    }
    private async atualizarStatusPeca(aeronave: Aeronave): Promise<void> {
        if (aeronave.pecas.length === 0) {
            console.log("\nEsta aeronave não possui peças cadastradas.");
            await this.pressioneEnterParaContinuar();
            return;
        }

        const { pecaEscolhida } = await inquirer.prompt({
            type: 'list',
            name: 'pecaEscolhida',
            message: 'Selecione a peça para atualizar o status:',
            choices: aeronave.pecas.map(p => `${p.nome} (Status atual: ${p.status})`)
        });

        const nomePeca = pecaEscolhida.split(' (Status atual: ')[0];
        const peca = aeronave.pecas.find(p => p.nome === nomePeca);

        if (peca) {
            const { novoStatus } = await inquirer.prompt({
                type: 'list',
                name: 'novoStatus',
                message: `Selecione o novo status para a peça "${peca.nome}":`,
                choices: Object.values(StatusPeca)
            });

            peca.atualizarStatus(novoStatus);
            this.aeronaveManager.salvarAeronaves();
        } else {
            console.log("Erro: Peça não encontrada.");
        }
        await this.pressioneEnterParaContinuar();
    }
    private async adicionarEtapaAeronave(aeronave: Aeronave): Promise<void> {
        console.log("\n--- Adicionar Etapa de Produção ---");
        const respostas = await inquirer.prompt([
            { type: 'input', name: 'nome', message: 'Nome da etapa (ex: Montagem da Fuselagem):' },
            { type: 'input', name: 'prazo', message: 'Prazo para conclusão:' }
        ]);
        const novaEtapa = new Etapa(respostas.nome, respostas.prazo);
        aeronave.adicionarEtapa(novaEtapa);
        this.aeronaveManager.salvarAeronaves();
        await this.pressioneEnterParaContinuar();
    }

    private async associarFuncionarioEtapa(aeronave: Aeronave): Promise<void> {
        if (aeronave.etapas.length === 0) { console.log("\nNenhuma etapa de produção cadastrada para esta aeronave."); await this.pressioneEnterParaContinuar(); return; }
        if (this.funcionarioManager.listarFuncionarios().length === 0) { console.log("\nNenhum funcionário cadastrado no sistema."); await this.pressioneEnterParaContinuar(); return; }

        const { etapaEscolhida } = await inquirer.prompt({ type: 'list', name: 'etapaEscolhida', message: 'Selecione a etapa:', choices: aeronave.etapas.map(e => e.nome) });
        const etapa = aeronave.etapas.find(e => e.nome === etapaEscolhida);

        const { funcionarioEscolhido } = await inquirer.prompt({ type: 'list', name: 'funcionarioEscolhido', message: 'Selecione o funcionário para associar:', choices: this.funcionarioManager.listarFuncionarios().map(f => `${f.nome} (ID: ${f.id})`) });
        const idFuncionario = funcionarioEscolhido.split(' (ID: ')[1].replace(')', '');
        const funcionario = this.funcionarioManager.listarFuncionarios().find(f => f.id === idFuncionario);

        if (etapa && funcionario) {
            etapa.associarResponsavel(funcionario); 
            this.aeronaveManager.salvarAeronaves();
        } else { console.log("Erro ao encontrar etapa ou funcionário."); }
        await this.pressioneEnterParaContinuar();
    }

    private async avancarEtapaProducaoAeronave(aeronave: Aeronave): Promise<void> {
        if (aeronave.etapas.length === 0) { console.log("\nNenhuma etapa de produção cadastrada para esta aeronave."); await this.pressioneEnterParaContinuar(); return; }
        const { etapaEscolhida } = await inquirer.prompt({ type: 'list', name: 'etapaEscolhida', message: 'Selecione a etapa que deseja iniciar ou finalizar:', choices: aeronave.etapas.map(e => `${e.nome} - Status: ${e.status}`) });
        const nomeEtapa = etapaEscolhida.split(' - Status: ')[0];
        aeronave.avancarEtapaProducao(nomeEtapa);
        this.aeronaveManager.salvarAeronaves();
        await this.pressioneEnterParaContinuar();
    }

    private async registrarTesteAeronave(aeronave: Aeronave): Promise<void> {
        console.log("\n--- Registrar Novo Teste ---");
        const respostas = await inquirer.prompt([
            { type: 'list', name: 'tipo', message: 'Selecione o tipo de teste:', choices: Object.values(TipoTeste) },
            { type: 'list', name: 'resultado', message: 'Qual foi o resultado?', choices: Object.values(ResultadoTeste) }
        ]);
        const novoTeste = new Teste(respostas.tipo);
        novoTeste.executar(respostas.resultado);
        aeronave.adicionarTeste(novoTeste);
        this.aeronaveManager.salvarAeronaves();
        console.log("Teste registrado com sucesso!");
        await this.pressioneEnterParaContinuar();
    }

    private async gerarRelatorioFinal(aeronave: Aeronave): Promise<void> {
        console.log("\n--- Gerar Relatório Final de Entrega ---");
        const respostas = await inquirer.prompt([
            { type: 'input', name: 'cliente', message: 'Nome do Cliente:' },
            { type: 'input', name: 'data', message: 'Data de Entrega (ex: DD/MM/AAAA):' } 
        ]);
        const relatorio = new Relatorio();
        const conteudo = relatorio.gerarRelatorio(aeronave, respostas.cliente, respostas.data);
        const nomeArquivo = `relatorio-${aeronave.codigo}.txt`;
        relatorio.salvarEmArquivo(conteudo, nomeArquivo);
        await this.pressioneEnterParaContinuar();
    }

    private async pressioneEnterParaContinuar(): Promise<void> {
        await inquirer.prompt({ type: 'input', name: 'key', message: '\nPressione ENTER para continuar...' });
    }
}

const cli = new AerocodeCLI();
cli.iniciar();
