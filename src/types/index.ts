
 export interface Banco{ 
    id: number;
    nombre: string;
    tnaPorcentaje: number;

 }

export interface Resultado {
    banco: Banco;
    capitalInicial: number;
    interesGanado: number;
    capitalFinal: number;
}

 