import type { Resultado, Banco } from "../types";

export function calcularInteresCompuesto( banco: Banco, capitalInicial: number,  periodos: number,): Resultado {
    const tasaPorPeriodo = (banco.tnaPorcentaje / 100) / periodos;
    const capitalFinal = capitalInicial * (1 + tasaPorPeriodo) ** periodos;
    const interesGanado = capitalFinal - capitalInicial;

    return {
        banco,
        capitalInicial,
        interesGanado,
        capitalFinal,
    };
}

export function calcularRanking( bancos: Banco[], capitalInicial: number,  periodos: number,): Resultado[]
 {
    return bancos
        .map(banco => calcularInteresCompuesto(banco, capitalInicial, periodos))
        .sort((a, b) => b.interesGanado - a.interesGanado);
}
