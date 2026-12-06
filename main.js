const { app, BrowserWindow, screen } = require('electron');
const path = require('node:path');

const TAMANHO_JANELA = 240;

function abrirPet() {
  const janela = new BrowserWindow({
    width: TAMANHO_JANELA,
    height: TAMANHO_JANELA,
    frame: false,
    transparent: true,
    resizable: false,
    alwaysOnTop: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  janela.loadFile('index.html').then(() => {
    agendarMovimento(janela, 200);
  });
}

function agendarMovimento(janela, espera) {
  const timer = setTimeout(() => {
    janela.removeListener('closed', cancelar);
    moverPet(janela);
  }, espera);

  function cancelar() {
    clearTimeout(timer);
  }

  janela.once('closed', cancelar);
}

function limitar(valor, minimo, maximo) {
  return Math.max(minimo, Math.min(valor, maximo));
}

function criarTravessia(atual, vizinho, janela) {
  const origem = atual.workArea;
  const destino = vizinho.workArea;

  // X para telas lado a lado, Y para telas uma acima da outra.
  for (const eixo of ['x', 'y']) {
    const lateral = eixo === 'x';
    const outroEixo = lateral ? 'y' : 'x';
    const tamanho = lateral ? 'width' : 'height';
    const outroTamanho = lateral ? 'height' : 'width';

    const fimAtual = atual.bounds[eixo] + atual.bounds[tamanho];
    const fimVizinho = vizinho.bounds[eixo] + vizinho.bounds[tamanho];

    const sentido = fimAtual === vizinho.bounds[eixo] ? 1
      : fimVizinho === atual.bounds[eixo] ? -1
      : 0;

    if (sentido === 0) continue;

    // Encontra uma faixa onde a janela do pet cabe nos dois monitores.
    const inicio = Math.max(origem[outroEixo], destino[outroEixo]);
    const fim = Math.min(
      origem[outroEixo] + origem[outroTamanho],
      destino[outroEixo] + destino[outroTamanho]
    ) - janela[outroTamanho];

    if (inicio > fim) continue;

    const alinhamento = limitar(janela[outroEixo], inicio, fim);
    const saida = sentido > 0
      ? origem[eixo] + origem[tamanho] - janela[tamanho]
      : origem[eixo];
    const entrada = sentido > 0
      ? destino[eixo]
      : destino[eixo] + destino[tamanho] - janela[tamanho];

    return [
      { [eixo]: saida, [outroEixo]: alinhamento },
      { [eixo]: entrada, [outroEixo]: alinhamento }
    ];
  }

  return null;
}

function moverPet(janela) {
  const limites = janela.getBounds();
  const { x, y, width, height } = limites;
  const monitorAtual = screen.getDisplayMatching(limites);
  const { workArea } = monitorAtual;

  const esquerda = workArea.x;
  const direita = workArea.x + workArea.width - width;
  const cima = workArea.y;
  const baixo = workArea.y + workArea.height - height;

  let rota = [];

  // A cada passeio, há 20% de chance de tentar trocar de tela.
  if (Math.random() < 0.20) {
    const travessias = screen.getAllDisplays()
      .filter((monitor) => monitor.id !== monitorAtual.id)
      .map((monitor) => criarTravessia(monitorAtual, monitor, limites))
      .filter(Boolean);

    if (travessias.length > 0) {
      const indice = Math.floor(Math.random() * travessias.length);
      rota = travessias[indice];
    }
  }

  if (rota.length === 0) {
    const direcoes = [
      [-1, 0], [1, 0], [0, -1], [0, 1],
      [-1, -1], [-1, 1], [1, -1], [1, 1]
    ];

    const distancia = 80 + Math.floor(Math.random() * 121);
    const destinos = direcoes
      .map(([dx, dy]) => ({
        x: limitar(x + dx * distancia, esquerda, direita),
        y: limitar(y + dy * distancia, cima, baixo)
      }))
      .filter((ponto) => ponto.x !== x || ponto.y !== y);

    if (destinos.length === 0) {
      agendarMovimento(janela, 5000);
      return;
    }

    const indice = Math.floor(Math.random() * destinos.length);
    rota.push(destinos[indice]);
  }

  let posicaoX = x;
  let posicaoY = y;
  let ultimaDirecaoX = 0;

  janela.webContents.send('pet:animacao', 'andando');

  const movimento = setInterval(() => {
    const destino = rota[0];
    const faltaX = destino.x - posicaoX;
    const faltaY = destino.y - posicaoY;
    const direcaoX = Math.sign(faltaX);

    if (direcaoX !== 0 && direcaoX !== ultimaDirecaoX) {
      janela.webContents.send('pet:direcao', direcaoX);
      ultimaDirecaoX = direcaoX;
    }

    posicaoX += direcaoX * Math.min(4, Math.abs(faltaX));
    posicaoY += Math.sign(faltaY) * Math.min(4, Math.abs(faltaY));

    janela.setBounds({
      x: posicaoX,
      y: posicaoY,
      width: TAMANHO_JANELA,
      height: TAMANHO_JANELA
    });

    if (posicaoX === destino.x && posicaoY === destino.y) {
      rota.shift();

      if (rota.length === 0) {
        clearInterval(movimento);
        janela.removeListener('closed', cancelarMovimento);
        janela.webContents.send('pet:animacao', 'parada');
        agendarMovimento(janela, 5000);
      }
    }
  }, 30);

  function cancelarMovimento() {
    clearInterval(movimento);
  }

  janela.once('closed', cancelarMovimento);
}

app.whenReady().then(() => {
  const monitores = screen.getAllDisplays();

  console.log('Quantidade de Monitores:', monitores.length);

  for (const monitor of monitores) {
    console.log('Monitor', monitor.id);
    console.log('Área total:', monitor.bounds);
    console.log('Área útil:', monitor.workArea);
  }

  abrirPet();
});
