# AeroCode - Simulador de Gestão de Produção de Aeronaves

> Um sistema de interface de linha de comando (CLI) desenvolvido em TypeScript para simular e gerenciar o complexo processo de produção de aeronaves, desde o cadastro inicial até a entrega final ao cliente.

O projeto foi desenvolvido como uma solução para gerenciar peças, etapas de produção, funcionários e testes, culminando na geração de um relatório de entrega.

## ✨ Funcionalidades

O sistema AeroCode implementa um fluxo completo de gerenciamento com as seguintes funcionalidades:

* **Autenticação por Nível de Acesso**: Sistema de login que diferencia entre **Administrador**, **Engenheiro** e **Operador**, restringindo o acesso às funcionalidades de acordo com o cargo.
* **Gerenciamento de Funcionários** (Apenas Administrador):
    * Cadastro de novos funcionários com ID único, dados de contato e credenciais de acesso.
    * Listagem de todos os funcionários cadastrados.
* **Gerenciamento de Aeronaves**:
    * Cadastro de novas aeronaves com informações como código único, modelo, tipo (comercial ou militar), capacidade e alcance.
    * Visualização de uma lista simplificada de todas as aeronaves.
    * Consulta detalhada do status completo de uma aeronave específica.
* **Gestão do Ciclo de Produção**:
    * Adição de peças ao projeto de uma aeronave.
    * Atualização do status de cada peça (ex: "Em Produção", "Em Transporte", "Pronta para Uso").
    * Definição de um plano de produção com etapas sequenciais.
    * Associação de um ou mais funcionários a uma etapa de produção.
    * Controle de avanço das etapas, garantindo que uma só possa ser iniciada após a conclusão da anterior.
* **Controle de Qualidade e Entrega**:
    * Registro de testes (elétricos, hidráulicos, aerodinâmicos) e seus resultados (aprovado/reprovado).
    * Geração de um relatório final detalhado em um arquivo `.txt` para a entrega da aeronave.
* **Persistência de Dados**:
    * Todos os dados de funcionários e aeronaves são salvos em arquivos `.json` na pasta `/data`, garantindo que nenhuma informação seja perdida ao fechar o sistema.

## 🚀 Tecnologias Utilizadas

* **TypeScript**: Linguagem principal do projeto, garantindo tipagem estática e robustez.
* **Node.js**: Ambiente de execução para o código do lado do servidor.
* **Inquirer.js**: Biblioteca utilizada para criar a interface de linha de comando interativa.

## ⚙️ Como Executar o Projeto

Siga os passos abaixo para configurar e rodar o projeto em sua máquina local.

### Pré-requisitos

* Você precisa ter o [Node.js](https://nodejs.org/) (que inclui o npm) instalado em seu computador.

### Instalação

1.  Clone este repositório ou baixe os arquivos para uma pasta em seu computador.
2.  Abra o terminal nessa pasta e instale as dependências do projeto com o comando:
    ```bash
    npm install
    ```

### Execução

1.  Após a instalação, execute o sistema com o seguinte comando:
    ```bash
    npm start
    ```
2.  O programa será iniciado no seu terminal.

## 🔑 Primeiro Acesso

Na primeira vez que o sistema é executado, nenhum usuário existe no banco de dados. Para permitir o acesso, um usuário **Administrador** padrão é criado automaticamente com as seguintes credenciais:

* **Usuário**: `admin`
* **Senha**: `admin`

Use essas credenciais para fazer seu primeiro login e começar a cadastrar outros funcionários e aeronaves.
