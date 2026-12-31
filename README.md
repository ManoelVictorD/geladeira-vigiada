# Geladeira Vigiada

IoT doméstico com ESP32, sensor de temperatura e detecção de falta de energia: limiar por tipo de conteúdo, alerta local e no celular, histórico da viagem e simulador completo sem hardware. Caso fonte: demanda elétrica recorde de 112,2 GW em 14/12/2026 com o calor, segundo o ONS.

**Usar agora:** https://manoelvictord.github.io/geladeira-vigiada/

## A dor

A energia cai ou a geladeira falha no calor recorde é a perda só aparece na volta, sem saber há quanto tempo esquentou.

A carga do Sistema Interligado Nacional chegou a 112,2 GW às 14h de 14/12/2026, terceiro recorde em menos de um mês, puxada por ar-condicionado no início da tarde (ONS via ClimaInfo, 16/12/2026).

## Como funciona

1. Conte o caso no formulario. Tudo roda neste aparelho, sem cadastro e sem enviar dado para servidor.
2. O resultado sai regra por regra, cada uma com fonte nomeada e data de conferência.
3. Você recebe lista de conferência, texto pronto para usar e roteiro passo a passo.
4. Salve conferências neste aparelho, exporte e importe em JSON, imprima ou copie o resumo.
5. A secao Explorar aprofunda o tema do tipo IoT com a lógica pura testada deste repositorio.

Nunca pede senha, CPF ou cartao. Ferramenta educativa, sem vínculo com órgão público ou empresa citada. A decisão final e sempre de quem responde pelo caso, com a fonte oficial conferida.

## Fontes e validade

Regras conferidas em 31/12/2026, válidas até 31/03/2027. O teste de frescor reprova depois dessa data até as fontes serem reconferidas. Número que a fonte não pública aparece como não publicado, nunca como zero inventado.

- ONS via ClimaInfo, 16/12/2026: carga do Sistema Interligado Nacional de 112,2 GW às 14h de 14/12/2026, terceiro recorde em menos de um mês, puxada por ar-condicionado (conferido em 2026-12-16).
- Orientação sanitária de conservação refrigerada: geladeira doméstica deve manter alimentos perecíveis até 5 °C e remédio refrigerado segue a faixa da bula, em geral de 2 °C a 8 °C; fora da faixa, o tempo conta contra o conteúdo (conferido em 2026-12-16).
- Orientação de segurança alimentar: perecível que ficou acima de 5 °C por mais de 4 horas deve ser descartado; na dúvida, não prove para testar, porque toxina de bactéria não tem gosto de aviso (conferido em 2026-12-16).

## Rodar localmente

```bash
npm ci --ignore-scripts
npm run dev
npm test
npm run test:coverage
npm run build
```

Gates do nascimento: lint, design-lint, knip, links, typecheck, testes com coverage, fuzz, gate visual com console silencioso, axe, regressão visual em 3 viewports e orçamento de performance. Workflows de CI, Pages, frescor, secret scan, Scorecard, ZAP e canario rodam no GitHub Actions.

## Estrutura

- `src/lib/dados.js`: fatos, fontes, campos e validade.
- `src/lib/regras.js`: regras de negocio puras e deterministicas.
- `src/lib/extra.js`: lógica pura da secao Explorar.
- `src/ui.js` e `src/extra-ui.js`: DOM só com createElement e textContent, sem innerHTML.
- `src/lib/store.js`: conferências salvas só no aparelho.
- `tests/`: regras, store, validators, UI, estática, frescor, extra, especialistas e qualidade.
- `docs/`: produto, design, arquitetura, matriz de testes, ameacas e operação.

## Segurança e privacidade

- Sem rede com dado do usuário, sem telemetria, sem conta.
- CSP restritiva, frame-buster, service worker só do shell.
- Entrada hostil vira texto ou erro legível, nunca marcacao nem excecao.
- **Canary token (A49) plantado em 31/12/2026:** https://pka2dgb000reudgkx6d7gp2h4.canarytokens.com/ - tripwire de detecção de cópia indevida do repositorio. Não acesse: o acesso dispara alerta ao mantenedor, por desenho.

## Licença

MIT. Veja `LICENSE`.
