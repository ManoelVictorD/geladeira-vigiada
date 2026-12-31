// extra-ui.js - simulador da viagem sem hardware (sem innerHTML).
import { el } from './ui.js';
import { limiarPorConteudo, simularViagem } from './lib/extra.js';

export function montarExtra(doc, container, callbacks = {}) {
  void callbacks;
  const titulo = el(doc, 'h3', 'subtitulo', 'Simulador da viagem: e se a energia cair no meio?');
  const texto = el(doc, 'p', null,
    'Modelo declarado e educativo: sem energia, a temperatura sobe em direcao a do ambiente; com energia, volta a faixa. Ajuste a queda e veja o histórico que o sensor guardaria, com hora de início, máxima e horas fora da faixa.');
  const controles = el(doc, 'div', 'filtros');
  const campoHoras = el(doc, 'div', 'campo');
  const rotuloHoras = el(doc, 'label', null, 'Horas sem energia');
  rotuloHoras.htmlFor = 'sim-horas';
  const horas = doc.createElement('input');
  horas.id = 'sim-horas'; horas.type = 'number'; horas.min = '0'; horas.max = '72'; horas.value = '6';
  campoHoras.append(rotuloHoras, horas);
  const campoAmbiente = el(doc, 'div', 'campo');
  const rotuloAmbiente = el(doc, 'label', null, 'Temperatura da cozinha (°C)');
  rotuloAmbiente.htmlFor = 'sim-ambiente';
  const ambiente = doc.createElement('input');
  ambiente.id = 'sim-ambiente'; ambiente.type = 'number'; ambiente.min = '15'; ambiente.max = '45'; ambiente.value = '34';
  campoAmbiente.append(rotuloAmbiente, ambiente);
  const campoConteudo = el(doc, 'div', 'campo');
  const rotuloConteudo = el(doc, 'label', null, 'Conteúdo guardado');
  rotuloConteudo.htmlFor = 'sim-conteudo';
  const conteudo = doc.createElement('select');
  conteudo.id = 'sim-conteudo';
  for (const [valor, rotulo] of [['comida', 'Comida perecível'], ['remedio', 'Remédio refrigerado'], ['estoque', 'Estoque de comércio']]) {
    const opcao = doc.createElement('option');
    opcao.value = valor; opcao.textContent = rotulo;
    conteudo.append(opcao);
  }
  campoConteudo.append(rotuloConteudo, conteudo);
  controles.append(campoHoras, campoAmbiente, campoConteudo);
  const botao = el(doc, 'button', 'botao botao-primario', 'Simular a viagem');
  botao.type = 'button';
  const saida = el(doc, 'div', 'detalhe');
  const rodar = () => {
    const limiar = limiarPorConteudo(conteudo.value);
    const resultado = simularViagem({
      dias: 5,
      horasSemEnergia: Number(horas.value) || 0,
      temperaturaAmbiente: Number(ambiente.value) || 34,
      limite: limiar.limite,
    });
    const grafico = el(doc, 'div', 'grafico');
    const passo = Math.max(1, Math.floor(resultado.serie.length / 24));
    for (let i = 0; i < resultado.serie.length; i += passo) {
      const ponto = resultado.serie[i];
      const linha = el(doc, 'div', 'barra-linha');
      linha.append(el(doc, 'span', 'barra-rotulo', `Hora ${ponto.hora}${ponto.semEnergia ? ' (sem energia)' : ''}`));
      const trilho = el(doc, 'span', 'barra-trilho');
      const barra = el(doc, 'span', 'barra-valor');
      barra.style.width = `${Math.min(100, Math.max(2, ponto.temperatura * 2.5))}%`;
      trilho.append(barra);
      linha.append(trilho, el(doc, 'span', 'barra-numero', `${ponto.temperatura.toFixed(1)} °C`));
      grafico.append(linha);
    }
    saida.replaceChildren(
      el(doc, 'p', null, `Limiar: ${limiar.rotulo}. Máxima simulada: ${resultado.maxima} °C. Horas fora da faixa: ${resultado.horasFora}. Veredito do modelo: ${resultado.veredito}.`),
      grafico,
    );
  };
  botao.addEventListener('click', rodar);
  rodar();
  container.replaceChildren(titulo, texto, controles, botao, saida);
}
