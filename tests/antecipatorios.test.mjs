import { describe, expect, it } from 'vitest';
import { avaliar } from '../src/lib/regras.js';
import { EXEMPLO } from '../src/lib/dados.js';

// Metamorfico: mais horas fora da faixa nunca melhora o veredito.
describe('antecipatorios geladeira', () => {
  it('metamorfico: horas fora maiores nao reduzem sinais graves', () => {
    let anterior = -1;
    for (const horasFora of [0, 1, 3, 6, 12, 24]) {
      const r = avaliar({ ...EXEMPLO, horasFora }, '2026-12-31');
      expect(r.ok).toBe(true);
      expect(r.graves + r.impeditivos).toBeGreaterThanOrEqual(anterior);
      anterior = r.graves + r.impeditivos;
    }
  });
  it('golden: veredito do exemplo congelado', () => {
    const r = avaliar(EXEMPLO, '2026-12-31');
    expect(r.veredito).toBe('descarte-provavel');
    expect(r.sinais.length).toBeGreaterThan(2);
  });
  it('combinatorial: energia e sensor em todas as combinacoes', () => {
    for (const energia of ['caiu-voltou', 'sem-energia', 'normal']) {
      for (const sensor of ['nenhum', 'esp32']) {
        const r = avaliar({ ...EXEMPLO, energia, sensor }, '2026-12-31');
        expect(typeof r.ok).toBe('boolean');
        if (r.ok) expect(r.rotulo.length).toBeGreaterThan(3);
      }
    }
  });
});
