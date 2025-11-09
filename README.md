# CRUD de Clientes

Sistema completo de Cadastro, Leitura, Atualização e Exclusão (CRUD) de clientes desenvolvido com React, TypeScript e json-server.

## 🚀 Funcionalidades

- ✅ **Create (Criar)**: Formulário para adicionar novos clientes
- ✅ **Read (Ler)**: Tabela listando todos os clientes cadastrados
- ✅ **Update (Atualizar)**: Modal para editar dados de clientes existentes
- ✅ **Delete (Excluir)**: Exclusão de clientes com confirmação

## 📋 Campos do Cliente

- **id**: Gerado automaticamente
- **nomeCompleto**: Nome e Sobrenome (obrigatório)
- **cpf**: CPF do cliente (obrigatório)
- **dataNascimento**: Data de nascimento (obrigatório)
- **email**: Email com validação de formato (obrigatório)
- **telefone**: Telefone de contato (obrigatório)
- **logradouro**: Rua, Avenida, etc. (obrigatório)
- **numero**: Número do endereço (obrigatório)
- **complemento**: Complemento do endereço (opcional)
- **bairro**: Bairro (obrigatório)
- **cidade**: Cidade (obrigatório)
- **estado**: Sigla do estado (ex: SP, RJ) - 2 caracteres (obrigatório)

## 🛠️ Instalação

1. Instale as dependências:
```bash
npm install
```

## 🚀 Como Executar

### Terminal 1 - Iniciar o json-server:
```bash
npm run server
```
O servidor será iniciado em `http://localhost:3001`

### Terminal 2 - Iniciar a aplicação React:
```bash
npm run dev
```
A aplicação será iniciada em `http://localhost:5173` (ou outra porta disponível)

## 📝 Estrutura do Projeto

```
├── src/
│   ├── components/
│   │   ├── ClienteCRUD.tsx      # Componente principal do CRUD
│   │   └── ClienteCRUD.css      # Estilos do componente
│   ├── services/
│   │   └── api.ts               # Serviço de comunicação com API
│   ├── types/
│   │   └── Cliente.ts           # Tipos TypeScript
│   ├── App.tsx                  # Componente principal
│   ├── App.css                  # Estilos globais
│   ├── main.tsx                 # Ponto de entrada
│   └── index.css                # Estilos base
├── db.json                      # Banco de dados do json-server
├── package.json
└── vite.config.ts
```

## 🎨 Características

- Interface moderna e responsiva
- Validação de formulários em tempo real
- Mensagens de erro claras
- Confirmação antes de excluir
- Modal para edição de clientes
- Tabela responsiva com todas as informações

## 📦 Tecnologias Utilizadas

- React 18
- TypeScript
- Vite
- Axios
- json-server
- CSS3

## ⚠️ Observações

- Certifique-se de que o json-server está rodando antes de usar a aplicação
- O json-server cria automaticamente IDs para novos registros
- Os dados são persistidos no arquivo `db.json`

