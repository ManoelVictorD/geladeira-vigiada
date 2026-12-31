// extra.js - simulador puro do vigia de geladeira (ESP32).
// Modelo declarado: sem energia, a temperatura interna sobe em
// direcao a ambiente com constante de tempo; com energia, volta a
// faixa. E simulação educativa, não medicao de aparelho real.

export function simularViagem({ dias = 5, horasSemEnergia = 6, temperaturaAmbiente = 34, temperaturaInicial = 4, limite = 5 } = {}) {
  const totalHoras = Math.max(1, Math.min(24 * 30, Math.round(dias * 24)));
  const inicioQueda = Math.floor(totalHoras / 3);
  const serie = [];
  let temperatura = temperaturaInicial;
  let horasFora = 0;
  let maxima = temperatura;
  for (let hora = 0; hora <= totalHoras; hora += 1) {
    const semEnergia = hora >= inicioQueda && hora < inicioQueda + horasSemEnergia;
    serie.push({ hora, temperatura: Number(temperatura.toFixed(2)), semEnergia });
    if (temperatura > limite) horasFora += 1;
    maxima = Math.max(maxima, temperatura);
    const alvo = semEnergia ? temperaturaAmbiente : temperaturaInicial;
    const taxa = semEnergia ? 0.08 : 0.35;
    temperatura += (alvo - temperatura) * taxa;
  }
  return {
    serie,
    horasFora,
    maxima: Number(maxima.toFixed(2)),
    veredito: horasFora > 4 ? 'descarte-provavel' : horasFora > 0 ? 'conferir-conteudo' : 'sem-episodio',
    inicioQueda,
  };
}

export function limiarPorConteudo(conteudo) {
  if (conteudo === 'remedio') return { limite: 8, rotulo: 'remédio refrigerado, faixa geral de 2 a 8 °C, confira a bula' };
  if (conteudo === 'estoque') return { limite: 5, rotulo: 'estoque perecível, até 5 °C' };
  return { limite: 5, rotulo: 'alimento perecível, até 5 °C' };
}
