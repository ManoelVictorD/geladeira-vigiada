import { describe, expect, it } from 'vitest';
import { limiarPorConteudo, simularViagem } from '../src/lib/extra.js';

describe('simulador do vigia', () => {
  it('queda longa em cozinha quente gera descarte provável', () => {
    const r = simularViagem({ dias: 5, horasSemEnergia: 12, temperaturaAmbiente: 36, limite: 5 });
    expect(r.horasFora).toBeGreaterThan(4);
    expect(r.veredito).toBe('descarte-provavel');
    expect(r.maxima).toBeGreaterThan(10);
    expect(r.serie.length).toBe(121);
  });
  it('sem queda, sem episodio', () => {
    const r = simularViagem({ dias: 3, horasSemEnergia: 0, temperaturaAmbiente: 30, limite: 5 });
    expect(r.horasFora).toBe(0);
    expect(r.veredito).toBe('sem-episodio');
  });
  it('limiar por conteúdo', () => {
    expect(limiarPorConteudo('remedio').limite).toBe(8);
    expect(limiarPorConteudo('estoque').limite).toBe(5);
    expect(limiarPorConteudo('comida').limite).toBe(5);
  });
});
