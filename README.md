# Tasks Mobile (React Native + Expo)

Aplicativo mobile para gerenciamento de tarefas (CRUD), desenvolvido com **React Native** e **Expo**, consumindo a API REST do projeto [tasks-api](../backend).

## 📁 Estrutura do projeto

```
mobile/
├── App.js                     # Componente principal e configuração de navegação
├── app.json                   # Configurações do Expo
├── babel.config.js
├── package.json
└── src/
    ├── screens/
    │   ├── TaskListScreen.js  # Tela de listagem (Read e Delete)
    │   └── TaskFormScreen.js  # Tela de criação/edição (Create e Update)
    └── services/
        └── api.js             # Configuração do Axios (conexão com a API)
```

## ✅ Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (versão 16 ou superior)
- npm
- App **Expo Go** instalado no celular (disponível na Play Store / App Store)
  OU emulador Android/iOS configurado

## ⚙️ Configuração importante (antes de rodar)

O app precisa se conectar à API backend. Edite o arquivo:

```
src/services/api.js
```

Altere a constante `BASE_URL` para o **IP local da sua máquina** (não use `localhost`, pois o celular/emulador não reconhece):

```js
const BASE_URL = 'http://192.168.0.10:3000'; // troque pelo seu IP local
```

### Como descobrir seu IP local
- **Windows**: abra o `cmd` e digite `ipconfig` (veja "Endereço IPv4")
- **Linux/Mac**: abra o terminal e digite `ifconfig` ou `ip a`

> Certifique-se de que o celular e o computador estejam na **mesma rede Wi-Fi**.

## 🚀 Como instalar e executar

1. Clone o repositório:
```bash
git clone <URL_DO_REPOSITORIO_MOBILE>
cd mobile
```

2. Instale as dependências:
```bash
npm install
```

3. Certifique-se de que o **backend está rodando** (veja o README do backend).

4. Inicie o projeto Expo:
```bash
npx expo start
```

5. Escaneie o QR Code exibido no terminal/navegador com o app **Expo Go** no seu celular.

   Ou pressione:
   - `a` para abrir no emulador Android
   - `i` para abrir no simulador iOS (apenas macOS)
   - `w` para abrir no navegador (web)

## 📱 Funcionalidades

- **Listar tarefas** (tela inicial, com pull-to-refresh)
- **Criar nova tarefa** (botão "+")
- **Editar tarefa** (toque no card ou botão "Editar")
- **Excluir tarefa** (botão "Excluir", com confirmação)
- Campos: título (obrigatório), descrição (opcional) e status de conclusão

## 🛠️ Tecnologias utilizadas

- React Native
- Expo
- React Navigation (Native Stack)
- Axios
