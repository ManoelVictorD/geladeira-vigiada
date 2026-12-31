// dados.js - fatos, fontes, campos e validade do Geladeira Vigiada.
// Cada regra carrega fonte e data. O campo validoAte é a marca de
// frescor: o teste de frescor FALHA quando a data passa, obrigando
// reconferir as fontes. Número que a fonte não pública não e
// inventado: aparece como não publicado ou não entra.

export const FRESCOR = {
  atualizadoEm: '2026-12-31',
  validoAte: '2027-03-31',
};

export const PRODUTO = {
  repo: 'geladeira-vigiada',
  nome: "Geladeira Vigiada",
  tipo: "IoT",
};

export const REGRAS = {
  "recorde": {
    "fonte": "ONS via ClimaInfo, 16/12/2026: carga do Sistema Interligado Nacional de 112,2 GW às 14h de 14/12/2026, terceiro recorde em menos de um mês, puxada por ar-condicionado",
    "dataFonte": "2026-12-16"
  },
  "faixa": {
    "fonte": "Orientação sanitária de conservação refrigerada: geladeira doméstica deve manter alimentos perecíveis até 5 °C e remédio refrigerado segue a faixa da bula, em geral de 2 °C a 8 °C; fora da faixa, o tempo conta contra o conteúdo",
    "dataFonte": "2026-12-16"
  },
  "descarte": {
    "fonte": "Orientação de segurança alimentar: perecível que ficou acima de 5 °C por mais de 4 horas deve ser descartado; na dúvida, não prove para testar, porque toxina de bactéria não tem gosto de aviso",
    "dataFonte": "2026-12-16"
  }
};

export const CAMPOS = [
  {
    "id": "conteudo",
    "rotulo": "O que está guardado?",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "temperatura",
    "rotulo": "Temperatura atual dentro da geladeira (°C)",
    "tipo": "numero",
    "obrigatorio": true
  },
  {
    "id": "horasFora",
    "rotulo": "Horas fora da faixa segura",
    "tipo": "numero",
    "obrigatorio": true
  },
  {
    "id": "energia",
    "rotulo": "Situação da energia",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "sensor",
    "rotulo": "Você tem sensor instalado?",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "diasViagem",
    "rotulo": "Dias fora de casa",
    "tipo": "numero",
    "obrigatorio": true
  }
];

export const OPCOES = {
  "conteudo": [
    "remedio",
    "comida",
    "estoque",
    "misto"
  ],
  "energia": [
    "normal",
    "caiu-voltou",
    "sem-energia",
    "nao-sei"
  ],
  "sensor": [
    "esp32",
    "termometro",
    "nenhum",
    "simulador"
  ]
};

export const ROTULOS_OPCAO = {
  "conteudo": {
    "remedio": "Remédio refrigerado",
    "comida": "Comida da ceia e perecíveis",
    "estoque": "Estoque de pequeno comércio",
    "misto": "Remédio e comida"
  },
  "energia": {
    "normal": "Energia normal",
    "caiu-voltou": "Caiu e voltou",
    "sem-energia": "Sem energia agora",
    "nao-sei": "Não sei, estou viajando"
  },
  "sensor": {
    "esp32": "ESP32 com sensor e alerta",
    "termometro": "Só termômetro comum",
    "nenhum": "Nenhum, quero montar",
    "simulador": "Quero só simular"
  }
};

export const EXEMPLO = {
  "conteudo": "misto",
  "temperatura": 11,
  "horasFora": 6,
  "energia": "caiu-voltou",
  "sensor": "nenhum",
  "diasViagem": 5
};
