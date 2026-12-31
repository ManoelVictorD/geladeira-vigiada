# Design: Geladeira Vigiada

## Identidade propria

painel de cozinha industrial em azul gelo, mostrador de termômetro, fita de histórico e selo de viagem. Paleta propria, nunca a paleta de consultoria do mantenedor e nunca o molde do projeto-modelo: papel #eef4f6, tinta #16232b, primaria #0e5a6d, secundaria #8a3324, destaque #c47b12, alerta #a41623.

## Decisoes

- Tipografia de display serifada nos titulos e sans auto-hospedada no texto, sem fonte externa.
- Tokens de cor, espaco, raio e tipo em `src/styles.css`, com design-lint reprovando valor cru novo.
- Alvos de toque de pelo menos 44px, foco visível, movimento reduzido respeitado, skip link.
- Responsivo total: grade fluida, tabela com rolagem propria, nenhum overflow horizontal nos viewports do gate.
- Resultado como cartao de veredito com selo, medidor quando ha pontuação, sinais com nível e fonte.
- Sem imagem decorativa generica, sem gradiente de molde, sem texto cortado ou sobreposto: conferido em captura desktop, tablet e celular.

## Referencias e anti-referencias

Referencia de ofício: documento de trabalho real do contexto do produto (painel de cozinha industrial em azul gelo, mostrador de termômetro, fita de histórico e selo de viagem). Anti-referência: dashboard generico de molde, cartao flutuante sem hierarquia e paleta reaproveitada de outro projeto do portfolio.
