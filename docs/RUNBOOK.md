# Runbook de operação: Geladeira Vigiada

Produto de viagem: o que importa é saber há quanto tempo a geladeira
está fora da faixa e se a energia caiu, sem depender de nuvem.

## Subida
Simulador pelo workflow de Pages; firmware em
`firmware/geladeira-vigiada.ino` gravado no ESP32 com sensor DS18B20 no
GPIO 4 e detecção de rede no GPIO 34. Antes de subir rode `npm test` e
`npm run gate-visual`. Limiar por conteúdo: confira o tipo guardado
antes de viajar, porque remédio e comida não têm a mesma faixa e o
limiar errado gera alarme falso ou silêncio perigoso.

## Saúde e episódio
Uptime horário na vitrine e no security.txt. No aparelho, episódio
começa quando a temperatura passa do limiar e termina quando volta;
o histórico guarda início, fim e duração, e é ele que responde se o
conteúdo ainda presta. Watchdog de 90 segundos reinicia nó travado
sem apagar o episódio em curso na leitura seguinte. Falta de energia
com temperatura subindo é o cenário do caso fonte de demanda recorde;
alerta local e no celular precisam sair mesmo sem rede doméstica.

## Diagnóstico
Temperatura travada num valor só: sensor solto ou leitura repetida;
confira o serial antes de culpar a regra em `src/lib/regras.js`.
Episódio que nunca fecha: limiar abaixo da temperatura normal da
geladeira carregada. Histórico vazio depois da viagem: armazenamento
local apagado ou aparelho sem energia o tempo todo, e a resposta
honesta é não sei, nunca inventar duração. Frescor vencido reprova em
`npm run check:frescor`.

## Rollback
Simulador ruim: reverta o commit e republique; firmware ruim: regrave
a versão anterior e prove um episódio curto com a porta aberta antes
de viajar. Nunca deixe a geladeira vigiada por firmware não provado
durante a viagem: se o rollback não foi testado, o vigia é o vizinho
com chave, registrado fora do repo.

## Escalação
Quem recebe o alerta é quem tem a chave e pode abrir a geladeira;
defina antes da viagem. Segurança pelo relato privado; queda da
vitrine pela issue de uptime. Mantenedor registra episódio, causa e
correção na issue até o histórico voltar a fechar sozinho.
