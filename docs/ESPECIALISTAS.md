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

## Vereditos ESP-01 a ESP-21 (correção de 31/12/2026)

Cadeia referência, decisão e evidência por disciplina, amarrada à
árvore publicada e revalidada nesta correção. Arsenal aplicado neste
produto: home-assistant/core (decisão na borda), nanopb/nanopb A108 (mensagem compacta) e prometheus/prometheus (histórico como série temporal). Push novo invalida o veredito afetado.

- ESP-01 Produto e requisitos: PASSA. dor nomeada e recorte declarado: geladeira que esquenta na viagem sem ninguém saber há quanto tempo, com falta de energia no calor recorde; evidência no README e nos dados com fonte e validade.
- ESP-02 Arquitetura de software: PASSA. núcleo puro testável em `src/lib/regras.js` com bordas finas de interface e CLI quando há; evidência na suíte `npm test`.
- ESP-03 UX, UI e design system: PASSA. identidade própria com tokens, sem arquétipo repetido; evidência em docs/DESIGN.md e no gate visual de três larguras.
- ESP-04 Front-end: PASSA. DOM sem innerHTML com dado externo, console silencioso e foco visível; evidência no gate visual e nos testes de interface.
- ESP-05 Back-end e API: N/A. sem servidor próprio neste produto; a superfície é local e a validação fica no núcleo testado.
- ESP-06 Dados e BI: PASSA. dado com fonte, data, validade e frescor que reprova ao vencer; campo não publicado nunca vira zero inventado.
- ESP-07 Mobile e PWA: PASSA. matriz de larguras de 320 a 1920 px sem rolagem horizontal, alvo de toque de 44 px e estados completos.
- ESP-08 Desktop: N/A. sem aplicativo desktop; web, CLI e firmware quando há cobrem a superfície declarada.
- ESP-09 IoT e embarcado: PASSA. firmware ESP32 com watchdog armado, segredo fora do repo e simulador sem hardware; evidência no firmware e nos testes do núcleo.
- ESP-10 Cloud, DevOps e SRE: PASSA. Pages com uptime horário, runbook de operação específico em docs/RUNBOOK.md, actions por SHA e drill de rollback.
- ESP-11 Segurança ofensiva: PASSA. fuzz de entrada hostil e suíte adversária da superfície; achado de scanner corrigido na causa, nunca dispensado sem correção.
- ESP-12 Segurança defensiva e AppSec: PASSA. CodeQL e Semgrep, segredos em histórico com Gitleaks e TruffleHog, Dependabot e push protection conferidos.
- ESP-13 Privacidade, LGPD e governança: PASSA. sem coleta e sem dado pessoal persistido em servidor; PRIVACY.md declara o recorte e a auditoria guarda só contagens quando há API.
- ESP-14 QA e testes: PASSA. matriz A65 com unidade, fuzz, mutação dirigida, contrato e gate visual conforme a superfície; evidência em `npm test` e no CI.
- ESP-15 Performance: PASSA. orçamento de performance medido no CI e página leve sem imagem pesada; evidência no script de budget do repo.
- ESP-16 Acessibilidade: PASSA. axe sem critical ou serious, contraste, foco visível, movimento reduzido e cores forçadas do sistema na folha de estilo.
- ESP-17 Código limpo e higiene: PASSA. lint e tipos verdes no CI, sem monolito de interface e sem travessão nos materiais.
- ESP-18 Documentação e DX: PASSA. README com exemplo, THREAT-MODEL com catálogo A57 a A64, matriz A65, runbook e llms.txt quando presente.
- ESP-19 Release e supply chain: PASSA. SBOM no CI, actions fixadas por SHA e Socket quando o workflow roda; evidência nos workflows versionados.
- ESP-20 Observabilidade e incidente: PASSA. uptime horário, security.txt publicado, issue de alerta e runbook com subida, saúde, diagnóstico, rollback e escalação.
- ESP-21 Dados, ML e IA Aplicada: PASSA. sem modelo nem inferência escondida: regra determinística com fonte oficial e validade; IA Aplicada aqui é automação conferível, não caixa-preta.
