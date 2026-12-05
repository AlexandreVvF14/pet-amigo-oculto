# Pet Amigo Oculto

Uma aventureira em pixel art que passeia pelo desktop do Windows. Ela caminha em várias direções, atravessa entre monitores vizinhos e volta a respirar quando para.

## O que você precisa instalar

Em um Windows recém-formatado, instale o **Node.js 24 LTS**, que já vem com o npm. Baixe também o ZIP do projeto. O comando `npm.cmd ci` baixa o Electron e as demais dependências na primeira configuração.

Você pode usar o **PowerShell que já vem com o Windows**. VS Code, Git e GitHub Desktop são dispensáveis para rodar o pet. Use um navegador e conexão com a internet para os downloads iniciais.

## Primeira vez no notebook

### 1. Instale o Node.js

1. Abra a [página oficial de downloads do Node.js](https://nodejs.org/en/download).
2. Escolha a série **24 LTS**, o sistema **Windows** e o instalador **Windows Installer (.msi)**.
3. Se precisar conferir a arquitetura em **Configurações → Sistema → Sobre → Tipo de sistema**, escolha **x64** para processadores Intel ou AMD de 64 bits e **ARM64** para um Windows em processador ARM.
4. Abra o arquivo `.msi` baixado. Avance com **Next**, aceite a licença e mantenha as opções padrão, incluindo npm e a inclusão do Node no PATH.
5. Avance até **Install** e, ao final, clique em **Finish**. Se havia um PowerShell aberto, feche-o.
6. Abra o menu **Iniciar**, procure por **PowerShell** e abra uma janela nova. Digite cada comando e pressione Enter.

   ```powershell
   node --version
   npm.cmd --version
   ```

7. Se os dois comandos mostrarem números de versão, o Node e o npm já estão disponíveis. Você pode fechar essa janela.

### 2. Baixe e extraia o projeto

1. Entre no GitHub com a conta que tem acesso ao [repositório privado Pet Amigo Oculto](https://github.com/AlexandreVvF14/pet-amigo-oculto).
2. Na página do projeto, confira se a branch selecionada é **main**.
3. Clique no botão verde **Code** e depois em **Download ZIP**.
4. Abra a pasta **Downloads** no Explorador de Arquivos. Clique com o botão direito no ZIP e escolha **Extrair Tudo**.
5. Escolha onde guardar o projeto e clique em **Extrair**. Abra a pasta extraída. Se houver uma segunda pasta `pet-amigo-oculto-main` ali dentro, abra-a também.
6. Confira se você está na pasta que contém `package.json`, `package-lock.json`, `main.js`, `index.html` e os dois GIFs `Aventureira_Parada.gif` e `Aventureira_Andando.gif`.

Se o notebook estiver usando outra conta sem acesso ao repositório, baixe o ZIP em um computador autorizado e transfira o ZIP ao notebook. Depois comece pelo passo de extração.

### 3. Abra o PowerShell na pasta certa

1. Com a pasta que contém `package.json` aberta no Explorador de Arquivos, pressione **Ctrl+L** para selecionar a barra de endereço.
2. Digite `powershell` e pressione **Enter**. Vai abrir um terminal já na pasta do pet.
3. Digite o comando abaixo e pressione Enter.

   ```powershell
   Get-ChildItem package.json
   ```

4. Se aparecer uma linha com `package.json`, pode seguir. Se o PowerShell informar que o arquivo não foi encontrado, volte ao Explorador e abra a pasta interna que contém esse arquivo.

### 4. Baixe as dependências

1. No mesmo PowerShell, execute:

   ```powershell
   npm.cmd ci
   ```

2. Aguarde o comando terminar e o terminal voltar a mostrar `PS ...>`. Na primeira vez, isso pode levar alguns minutos porque o npm baixa o Electron. A pasta `node_modules` aparece no projeto depois da instalação.
3. Faça essa etapa uma vez para cada cópia nova do projeto ou quando as dependências da versão que você baixou mudarem.

### 5. Abra o pet

1. No mesmo PowerShell, execute:

   ```powershell
   npm.cmd start
   ```

2. Procure a aventureira na área de trabalho. Ela alterna entre a caminhada e a animação de respiração nas pausas.
3. Deixe o PowerShell aberto enquanto estiver usando o pet. Para fechar, clique no terminal e pressione **Ctrl+C**.

## Nos próximos usos

Abra a mesma pasta no Explorador, digite `powershell` na barra de endereço e rode só `npm.cmd start`. Com as dependências instaladas, o pet funciona offline.

## Se algo der errado

| O que apareceu | Como resolver |
| --- | --- |
| O GitHub mostrou **404** | Entre com uma conta com acesso ao repositório privado ou transfira o ZIP de um computador autorizado. |
| `node` ou `npm.cmd` não foi reconhecido | Feche o PowerShell e abra outra janela após instalar o Node. Confira `node --version` e `npm.cmd --version`. |
| O PowerShell bloqueou `npm.ps1` | Use `npm.cmd ci` e `npm.cmd start` exatamente como no guia. |
| Apareceu `ENOENT` citando `package.json` | Volte à etapa 3 e abra o terminal na pasta em que o arquivo existe. |
| Apareceu que `electron` não foi reconhecido | Rode `npm.cmd ci` na pasta do projeto e espere concluir antes de tentar `npm.cmd start`. |
| O download das dependências falhou | Confira a conexão com a internet e rode `npm.cmd ci` novamente. Se persistir, anote a primeira mensagem de erro do terminal. |
