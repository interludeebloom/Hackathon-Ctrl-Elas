# Animações — Acessa Elas

Referência observada: https://vivecomunidade.com.br (medida em navegador automatizado, em tela de computador, em 05/12/2026).

## 1. O que a referência faz

| Onde | O que se move | Quando | Duração e sensação |
|---|---|---|---|
| Tela de abertura | Anel de texto gira e a letra "E" é desenhada | Ao carregar | Desenho em 1,5s, giro em 9s; suave |
| Topo | Última palavra da frase é digitada e apagada, com cursor piscando | Contínuo | Cursor a cada 0,9s; chama atenção |
| Fundo do topo e dos depoimentos | Manchas de cor flutuam devagar | Contínuo | Ciclos de 13 a 15s; muito suave |
| Menu | A barra muda de aparência e o selo troca de versão | Ao rolar | 0,3s; suave |
| Títulos de seção | Sobem 36px e aparecem com fade | Ao rolar | 0,7s, desaceleração forte no fim; suave |
| "Como funciona" | Letras do título balançam, cartazes inclinados entram dos lados e há confete | Ao rolar | Letras em 0,5s com efeito elástico; festivo |
| Título "Próximos eventos" | Letras sobem 28px, uma após a outra | Ao rolar | 0,6s, intervalo de cerca de 0,035s; rápido |
| Fotos da galeria | Crescem de 92% para 100% e aparecem | Ao rolar | Suave |
| Cartões de depoimento e Instagram | Entram pela direita (32 a 64px) com fade | Ao rolar | 0,7s; suave |
| Estrelas dos depoimentos | Surgem aumentando, com pequeno salto | Ao rolar | Rápido, elástico |
| Botões | Sobem 1 a 2px | Ao passar o mouse | 0,2s; rápido |
| Cartões de evento e foto | Sobem 3 a 4px e a sombra cresce; a foto amplia 5% | Ao passar o mouse | 0,35s; suave |
| Cartões de depoimento | Sobem 10px, inclinam e ampliam | Ao passar o mouse | Elástico |
| Link "Dúvidas frequentes" | Seta anda 4px e o ícone balança | Ao passar o mouse | 0,4s; brincalhão |
| Assistente no canto | Balão de dica surge; botão amplia 6% | Após carregar e ao passar o mouse | 0,4s, elástico |

## 2. O que fazemos no Acessa Elas

- Ao carregar a página inicial, os textos e botões do topo sobem 20px e aparecem com fade, um após o outro, em 0,5s.
- Ao rolar, os títulos de seção sobem 24px e aparecem com fade, em 0,6s.
- Ao rolar, os cards e itens de lista sobem 20px e aparecem com fade, um após o outro (intervalo de 0,08s), em 0,4s.
- Ao rolar, o cabeçalho ganha uma sombra, em 0,3s.
- Ao abrir uma página interna, o título entra de baixo para cima e uma faixa rosa se desenha da esquerda para a direita embaixo da barra de título, em 1s.
- Em "Como funciona", uma linha rosa se desenha conforme a rolagem, ligando os quatro passos de forma suave. Cada número se preenche quando a linha chega nele. Com movimento reduzido ou animações bloqueadas, ela aparece inteira.
- Ao trocar de página, o título aparece com o mesmo movimento do topo.
- Ao passar o mouse, os botões sobem 1px em 0,2s.
- Ao passar o mouse, os cards de empresas, vagas e madrinhas sobem 4px e ganham sombra, em 0,25s.
- Ao passar o mouse, a seta dos botões de "Como funciona" anda 4px em 0,2s.
- Ao passar o mouse, os atalhos de acessibilidade ampliam 6% em 0,2s.

## 3. O que ficou de fora, e por quê

- **Cursor e texto digitado:** piscam e se movem sem parar.
- **Manchas flutuantes e gradientes:** movimento contínuo e decorativo, que o briefing pede para evitar.
- **Confete, letras balançando, inclinações e efeito elástico:** distraem e destoam do tom profissional.
- **Tela de abertura:** atrasa o acesso ao conteúdo.

## 4. Regras fixas

- Usar só as cores e fontes do BRIEFING.md.
- Respeitar `prefers-reduced-motion` e o botão "Bloquear animações" da barra de acessibilidade.
- Nada piscando.
