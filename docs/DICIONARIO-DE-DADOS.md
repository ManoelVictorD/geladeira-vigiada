# Dicionario de dados: Geladeira Vigiada

| Campo | Tipo | Origem | Observacao |
|---|---|---|---|
| conteúdo | select | formulario da pessoa | O que está guardado? |
| temperatura | numero | formulario da pessoa | Temperatura atual dentro da geladeira (°C) |
| horasFora | numero | formulario da pessoa | Horas fora da faixa segura |
| energia | select | formulario da pessoa | Situação da energia |
| sensor | select | formulario da pessoa | Você tem sensor instalado? |
| diasViagem | numero | formulario da pessoa | Dias fora de casa |

| Saida | Tipo | Observacao |
|---|---|---|
| veredito | texto | identificador estável do resultado |
| rótulo | texto | veredito em linguagem comum |
| sinais | lista | nível, título, detalhe, fonte e data por regra |
| listaConferencia | lista | itens para conferir antes de agir |
| textoPronto | texto | mensagem pronta para copiar |
| roteiro | lista | passos em ordem |
| alertas | lista | limites honestos da ferramenta |

Dado salvo fica só no aparelho, em JSON exportavel pela propria pessoa.
