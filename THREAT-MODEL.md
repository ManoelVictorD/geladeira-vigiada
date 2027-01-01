# Modelo de ameacas: Geladeira Vigiada

## Ativos

- A confiança de quem usa a ferramenta para decidir sobre o proprio caso.
- As conferências salvas no aparelho da pessoa.
- A integridade das regras, fontes e datas exibidas.

## Superficie

Aplicação web estática (PWA) servida no GitHub Pages, sem backend, sem conta, sem coleta. Código-fonte aberto neste repositorio. Tipo do projeto: IoT.

## Ameacas e controles

| Ameaca | Controle |
|---|---|
| Link forjado mudando veredito | URL aceita só `exemplo=1`; nenhum parametro muda regra ou resultado, com teste estatico |
| XSS por campo de texto ou importação | DOM só com createElement e textContent; sem innerHTML, com teste estatico e de UI hostil |
| Dado salvo vazando | localStorage só neste aparelho, sem rede, sem telemetria; exportação e ação explicita da pessoa |
| Regra vencida exibida como atual | Frescor com validade até 31/03/2027; teste e workflow diário reprovam vencido |
| Fonte inventada ou numero sem prova | Fonte nomeada e data em cada regra; não publicado nunca vira zero |
| Framing e clickjacking | Frame-buster em JS, porque o GitHub Pages não permite header de framing; CSP restritiva via meta |
| Supply chain de dependências | Lockfile versionado, Dependabot, auditoria no CI, actions com SHA pinado e actions.lock |
| Copia indevida do repositorio | Canario A49 plantado abaixo; acesso dispara alerta |
| Console vazando erro ou dado | Gate de console silencioso no fluxo principal |
| Acessibilidade quebrada | Axe sem violacao critica ou seria em 3 viewports, foco visível, alvos de toque de 44px |

## Fora de escopo declarado

- A ferramenta não decide pela instituicao, órgão ou profissional responsável pelo caso.
- Não substitui fonte oficial, parecer jurídico, atendimento de saúde ou orientacao contábil.
- Não coleta rosto, senha, CPF, cartao nem conversa.

## Canario

- **Canary token (A49) plantado em 31/12/2026:** https://pka2dgb000reudgkx6d7gp2h4.canarytokens.com/ - tripwire de detecção. Não acesse: o acesso dispara alerta ao mantenedor, por desenho.

## Catálogo de ameaças A57 a A64 e matriz A65 (correção de 31/12/2026)

Superfície conferida neste produto: simulador web, firmware ESP32 em firmware/geladeira-vigiada.ino e histórico local. A dor que ele
resolve é geladeira que esquenta na viagem sem ninguém saber há quanto tempo, com falta de energia no calor recorde; ameaça que não toca essa superfície entra como
N/A por superfície inexistente, nunca por improbabilidade.

| Item | Leitura neste repo | Prevenção e prova |
|---|---|---|
| A57 cobertura por catálogo | entrada hostil, segredo, dependência, CI, dado com fonte e frescor, interface | matriz viva neste arquivo e em docs/MATRIZ-TESTES.md quando presente; lacuna nomeada reprova a entrega |
| A58 ASVS por risco | sem conta, sem sessão e sem dado pessoal persistido no servidor | validação de entrada no núcleo `src/lib/regras.js`, erro legível sem eco de dado hostil, CSP fechada na vitrine |
| A59 LLM e agente | sem modelo, sem prompt e sem ferramenta de agente neste produto | N/A por superfície inexistente; texto vindo de fora é dado, nunca instrução executável |
| A60 KEV e inventário | dependências e actions fixadas por SHA | Dependabot, auditoria de dependências e alertas conferidos na auditoria recorrente |
| A61 SLSA e proveniência | release com SBOM quando o workflow de release roda | SBOM no CI e actions por SHA com actions.lock onde presente |
| A62 superfícies | simulador web, firmware ESP32 em firmware/geladeira-vigiada.ino e histórico local | trilha própria por superfície nos testes e no gate visual ou de contrato |
| A63 humano | cópia do repo, link falso e uso fora do recorte declarado | canário A49 plantado sem acesso, fonte e validade declaradas, recorte no README |
| A64 resposta exercitada | falha de Pages, dado vencido e regressão de regra | runbook de operação em docs/RUNBOOK.md, drill de rollback e frescor que reprova ao vencer |

Matriz de testes A65: unidade e tabela de decisão no núcleo
`src/lib/regras.js` rodadas por `npm test`, fuzz de entrada hostil,
mutação dirigida dos vereditos, cobertura com limiar onde a stack mede,
lint e tipos, contrato de dados e de demo quando há API ou dado
versionado, gate visual com axe, console silencioso e regressão quando
há interface, segredos em histórico, SAST, SBOM e drill de rollback no
CI. Camada sem superfície neste produto fica N/A nomeada na matriz do
repo, com o motivo escrito, e nunca é pulada em silêncio.
