# Especialistas: Geladeira Vigiada

Passadas de especialistas aplicadas no nascimento, com evidência executavel:

- ESP-01 a ESP-07: selo de contagem, persistencia, sync periodico, camadas de cascata, foco e movimento reduzido, testados em `tests/esp01-07-2026-12-24.test.js` adaptado ao produto.
- ESP-16: teclado em uso, ordem de tabulacao e foco visível, `scripts/teclado-check.mjs`.
- ESP-17: lint real e format check reprovando de verdade.
- Qualidade A132: inventário de endpoints e contrato de dados em `tests/a132-qualidade.test.js`.
- Design A160: design-lint com ratchet de tokens.
- Segurança: CSP, sem innerHTML, entrada saneada, canario A49, secret scan e SAST no CI.
- Acessibilidade: axe em 3 viewports, alvos de 44px, contraste conferido.
- Dados: fonte e data por regra, frescor com validade, não publicado nunca zero.

## Arsenal aplicado (referência, decisão, evidência)

Ordem de Manoel em 31/12/2026: arsenal é para aplicar, não para colecionar.
Referências de ~/workspace/referencias-github-arsenal.md e da fila A108 da
varredura de 31/12/2026, com a decisão que cada uma sustentou neste produto.

- **home-assistant/core (arsenal, IoT)**
  - Decisão: Controle local e privacidade primeiro: sensor decide na borda, alerta sem nuvem obrigatória.
  - Evidência: firmware/ ESP32 e simulador em src/lib/extra.js.
- **nanopb/nanopb (A108, embarcado)**
  - Decisão: Mensagem pequena e tipada entre sensor e painel, sem payload inchado.
  - Evidência: firmware/ com leitura compacta e limiar por conteúdo em src/lib/regras.js.
- **prometheus/prometheus (arsenal, observabilidade)**
  - Decisão: Histórico como série temporal consultável, não número solto.
  - Evidência: src/lib/extra.js com histórico de temperatura e falta de energia.
