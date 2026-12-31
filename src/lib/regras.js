// regras.js - regras de negócio puras do Geladeira Vigiada.
// Sem DOM, sem rede, sem relógio escondido: a data de referência entra
// como parâmetro é o mesmo caso sempre produz o mesmo veredito.

import { CAMPOS, OPCOES, REGRAS } from './dados.js';

export function formatarData(iso) {
  if (typeof iso !== 'string') return 'data não informada';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  return `${m[3]}/${m[2]}/${m[1]}`;
}

export function validarEntrada(entrada) {
  const erros = [];
  if (!entrada || typeof entrada !== 'object' || Array.isArray(entrada)) {
    return ['Preencha o formulario para ver o resultado.'];
  }
  for (const campo of CAMPOS) {
    const valor = entrada[campo.id];
    if (campo.tipo === 'select') {
      if (!OPCOES[campo.id].includes(valor)) {
        if (campo.obrigatorio) erros.push(`Responda: ${campo.rotulo}`);
      }
    } else if (campo.tipo === 'numero') {
      const numero = Number(valor);
      if (valor === '' || valor == null || !Number.isFinite(numero) || numero < 0 || numero > 100000000) {
        if (campo.obrigatorio) erros.push(`Informe um número válido: ${campo.rotulo}`);
      }
    } else if (campo.tipo === 'checkbox') {
      if (typeof valor !== 'boolean' && campo.obrigatorio) erros.push(`Responda: ${campo.rotulo}`);
    }
  }
  return erros;
}

function sinal(nivel, titulo, detalhe, regra) {
  const fonte = REGRAS[regra];
  return { nivel, titulo, detalhe, regra, fonte: fonte.fonte, dataFonte: fonte.dataFonte };
}

function finalizar(veredito, rotulo, sinais, extra) {
  const contar = (nivel) => sinais.filter((s) => s.nivel === nivel).length;
  return {
    ok: true,
    veredito,
    rotulo,
    sinais,
    graves: contar('grave'),
    atencoes: contar('atencao'),
    impeditivos: contar('impeditivo'),
    cumpridos: contar('ok'),
    pontuacao: extra.pontuacao ?? null,
    listaConferencia: extra.listaConferencia,
    textoPronto: extra.textoPronto,
    roteiro: extra.roteiro,
    alertas: extra.alertas,
  };
}

export function avaliar(entrada, hojeISO) {
  const erros = validarEntrada(entrada);
  if (erros.length) return { ok: false, erros };
  void hojeISO;

  const sinais = [];
  const temp = Number(entrada.temperatura);
  const horas = Number(entrada.horasFora);
  const limite = entrada.conteudo === 'remedio' ? 8 : 5;
  if (temp > limite) sinais.push(sinal('grave', `Temperatura acima da faixa (${temp} °C)`, `O limite usado aqui é ${limite} °C para o conteúdo escolhido. Acima dele, cada hora conta contra remédio e perecível, é o histórico é o que decide o descarte.`, 'faixa'));
  else sinais.push(sinal('ok', `Temperatura dentro da faixa (${temp} °C)`, `Dentro do limite de ${limite} °C para o conteúdo escolhido. Continue registrando: o risco da viagem é a queda que ninguém vê.`, 'faixa'));
  if (horas > 4 && temp > 5) sinais.push(sinal('grave', 'Tempo fora da faixa passou de 4 horas', 'Perecível acima de 5 °C por mais de 4 horas deve ser descartado. Remédio segue a bula é a orientação do farmacêutico, nunca o achismo.', 'descarte'));
  else if (horas > 0) sinais.push(sinal('atencao', `${horas} hora(s) fora da faixa`, 'Ainda dentro da janela de decisão para perecível, mas o relógio está andando. Volte a faixa, registre o episódio e não abra a porta à toa.', 'descarte'));
  if (entrada.energia === 'sem-energia') sinais.push(sinal('grave', 'Sem energia agora', 'Porta fechada conserva o frio por horas. Não abra para conferir toda hora: cada abertura troca o ar frio pelo ar quente da cozinha.', 'recorde'));
  else if (entrada.energia === 'caiu-voltou') sinais.push(sinal('atencao', 'A energia caiu e voltou', 'É exatamente o episódio que o sensor registra com hora de início e fim. Sem registro, a volta para casa vira adivinhação sobre a comida.', 'recorde'));
  else if (entrada.energia === 'nao-sei') sinais.push(sinal('atencao', 'Viajar sem saber é o problema', 'Com recorde de demanda no calor, queda em viagem de Natal é cenário provável. Sensor com alerta transforma surpresa em decisão com tempo de agir.', 'recorde'));
  if (entrada.sensor === 'nenhum') sinais.push(sinal('atencao', 'Montagem é simples e barata', 'ESP32, sensor de temperatura e detecção de falta de energia formam o vigia. O firmware é o simulador deste repositório mostram o comportamento antes de comprar peça.', 'recorde'));
  const veredito = (temp > limite && horas > 4) ? 'descarte-provavel' : (temp > limite || entrada.energia === 'sem-energia') ? 'risco-agora' : 'sob-controle';
  const rotulo = veredito === 'descarte-provavel' ? 'DESCARTE PROVÁVEL: NÃO PROVE' : veredito === 'risco-agora' ? 'RISCO AGORA: AJA E REGISTRE' : 'SOB CONTROLE, SIGA VIGIANDO';
  return finalizar(veredito, rotulo, sinais, {
    pontuacao: Math.min(100, Math.max(0, Math.round((temp - limite) * 8 + horas * 9))),
    listaConferencia: ['Sensor posicionado no meio da geladeira, longe da porta', 'Limiar definido pelo conteúdo mais sensível', 'Alerta testado no celular antes da viagem', 'Histórico com hora de início e fim de cada episódio', 'Vizinho ou familiar com chave e instrução escrita', 'Remédio com faixa da bula anotada na porta'],
    textoPronto: `A geladeira ficou a ${temp} °C, com ${horas} hora(s) fora da faixa segura. Preciso de orientação sobre o que pode ser mantido é o que deve ser descartado, considerando o conteúdo guardado.`,
    roteiro: ['Rode o simulador abaixo com a duração da sua viagem e veja o histórico que o sensor guardaria.', 'Monte o ESP32 com o firmware do repositório e teste o alerta com a geladeira aberta por 10 minutos.', 'Defina o limiar pelo conteúdo mais sensível e deixe instrução escrita para quem tem a chave.', 'Na volta, leia o histórico antes de consumir qualquer perecível.'],
    alertas: ['Ferramenta de apoio à decisão doméstica. Remédio fora da faixa segue bula e farmacêutico; alimento suspeito se descarta sem provar.', 'O simulador não substitui sensor real: ele mostra o comportamento, quem vigia é o hardware.'],
  });

}
