# SplatDeck

[English](README.md) · **Português (Brasil)**

O SplatDeck abre capturas em Gaussian splatting no navegador, move uma câmera por dentro delas e põe luz, névoa, linhas, expansão e glitch nos pontos delas. Dá para tocar pelo painel, por um toque na imagem ou por MIDI, e a imagem sai como foto PNG ou vídeo WebM.

- **[Abrir o app](https://ntworm.github.io/splatdeck/app/?lang=pt)**: sem instalar nada e sem conta.
- **[Página do produto](https://ntworm.github.io/splatdeck/?lang=pt)**: quatro usos e os efeitos, cada um rodando no app dentro da página.

![O app com névoa e um feixe de luz numa captura](images/effects-pt.webp)

## Para que serve

- **Gravar uma animação de uma captura.** Monte um movimento de câmera (uma órbita, uma linha ou um percurso por pontos), ligue os efeitos e grave.
- **Um ambiente 3D para percorrer.** Arraste para olhar em volta, ou deixe a câmera com um dos sete estilos que se movem sozinhos.
- **Uma exposição que o público toca.** Um toque na imagem começa um pulso de luz, uma expansão ou um glitch no ponto que foi tocado.
- **Visual de banda.** Uma faixa MIDI do Ableton Live toca o app por uma porta virtual, sem plugin.

## Requisitos

- Microsoft Edge ou Google Chrome num computador com placa de vídeo. O app foi medido no Windows 11 com uma RTX 5070.
- No celular, a página e o app se ajustam à tela pequena. Foram testados numa tela de celular emulada, ainda não em vários celulares de verdade.
- O MIDI e a gravação quadro a quadro dependem do Web MIDI e do WebCodecs, que o Edge e o Chrome têm.

## Abrir a sua captura

1. [Abra o app](https://ntworm.github.io/splatdeck/app/?lang=pt) e aperte **Abrir a sua captura**, aperte `O`, ou arraste o arquivo para a página. Ele abre `.ply`, `.spz`, `.splat`, `.ksplat` e `.sog`.
2. O app mede a captura e tira dos próprios pontos as três zonas em volta de um ponto (centro, entorno e fundo), a órbita e o tamanho dos efeitos. Um toque na imagem muda o ponto e dois faders dão o tamanho das zonas.
3. Ligue um efeito na aba **Efeitos**.
4. Salve o Set com `Ctrl + S`. Ele guarda as capturas, a câmera e cada controle neste navegador. Exporte pelo menu Arquivo para ter uma cópia em arquivo.

A captura fica no seu computador: o app não tem servidor e não envia o arquivo.

## A interface

| Parte | O que faz |
| :--- | :--- |
| **Cena** | Abre uma captura, junta outra, e move, gira e escala cada uma. |
| **Câmera** | Movimentos de câmera que você monta, com duração em compassos ou segundos, e sete estilos: na mão, drone, grua, nervosa, órbita, retrato e voo. |
| **Efeitos** | As três zonas, grid, névoa, linhas de transformação, expansão do mundo, glitch e filtro de câmera. |
| **Luz** | A luz da captura, a luz nos pontos dela e quatro focos que se movem na batida. |
| **Controle** | A porta MIDI, o mapa dos controles e o que cada CC faz. |
| **Cenas e timeline** (`L`) | Até 32 cenas num Set, com passagem em segundos ou batidas, e uma timeline com até 16 controles automatizados. |

![Cenas e timeline embaixo da imagem](images/timeline-pt.webp)

## Foto e vídeo

- **Foto:** `Shift + F` salva a imagem em PNG.
- **Vídeo em tempo real:** `Shift + V` começa e para. O vídeo segue o que a máquina consegue desenhar.
- **Vídeo pela timeline:** aperte `L`, escolha 1920 × 1080, 2560 × 1440 ou 3840 × 2160, e aperte **Gravar a timeline**. Cada quadro é desenhado e escrito um por um, a 60 quadros por segundo: uma máquina lenta demora mais, mas não perde quadro.
- **Áudio nesse vídeo:** aperte **Áudio do vídeo** ao lado do tamanho e escolha um arquivo antes de gravar. Ele começa junto com a timeline e é cortado no fim dela. Se o arquivo for mais curto, o resto fica em silêncio. O app não toca o arquivo, e a gravação no tamanho da tela ou com `Shift + V` sai sem som.

Os vídeos são arquivos WebM. O vídeo inteiro fica na memória até o fim: perto de 300 MB por minuto em 4K.

## MIDI e Ableton Live

1. Crie uma porta MIDI virtual: [loopMIDI](https://www.tobias-erichsen.de/software/loopmidi.html) no Windows, IAC Driver no macOS.
2. No app, abra **Controle**, aperte **Conectar MIDI** e escolha a porta.
3. No Live, mande uma faixa MIDI para essa porta. Ligue o **Sync** da porta para mandar o MIDI clock: os movimentos de câmera e os focos passam a contar os compassos e as batidas da música.

Para um controlador, aperte `M`, clique num controle da tela e mexa num botão.

## Atalhos

| Tecla | Ação |
| :--- | :--- |
| `O` | Abrir uma captura |
| `Ctrl + S` | Salvar o Set |
| `Ctrl + Z`, `Ctrl + Shift + Z` | Desfazer, refazer |
| `Shift + F` | Foto |
| `Shift + V` | Gravar um vídeo, e parar |
| `L` | Cenas e timeline |
| `M` | Mapear MIDI |
| `T` | Bater o tempo |
| `P` | Mostrar ou recolher o painel |
| `F` | Tela cheia |
| `1` `2` `3` | Cenas de exemplo |
| `?` | A lista de atalhos |

## O que há neste repositório

A página do produto e o app compilado, como o GitHub Pages serve. O código-fonte não é publicado, e os arquivos de `app/` são a saída da compilação. Para contar um problema, abra uma [issue](https://github.com/ntworm/splatdeck/issues) com o navegador, a placa de vídeo e o que você fez.

## Licença

[PolyForm Noncommercial 1.0.0](LICENSE), em inglês. Uso pessoal, estudo e outros usos não comerciais são livres, e também o uso por escolas, entidades beneficentes e instituições públicas, como diz a licença.

**Uso comercial precisa da autorização por escrito de Gabriel Worm**: show ou exposição paga, trabalho para cliente, ou uso dentro de um produto ou serviço pago. Peça por [ntworm.github.io](https://ntworm.github.io).

As capturas de exemplo e o código de terceiros têm termos próprios: veja [NOTICE](NOTICE) e [app/THIRD-PARTY.txt](app/THIRD-PARTY.txt). O Pátio é [SA3D_R&D_XP47](https://superspl.at/view?id=cdcec084), de Stéphane Agullo, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

© 2026 Gabriel Worm. Ableton e Live são marcas da Ableton AG. O SplatDeck é um projeto independente, sem vínculo, endosso ou patrocínio da Ableton AG.
