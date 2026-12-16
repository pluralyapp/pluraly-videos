// Ponte para a biblioteca oficial de personagens (agentes/personagens/chars.js).
// Nunca copiar nem redesenhar os rostos: o motor importa direto o arquivo original.
// @ts-ignore - arquivo CommonJS fora do projeto
import * as bruto from '../../../personagens/chars.js';

const lib: any = (bruto as any).default ?? bruto;

export const mae: (o: any) => string = lib.mae;
export const crianca: (o: any) => string = lib.crianca;
export const lumi: (x: number, y: number, r?: number, mood?: string) => string = lib.lumi;
export const celularMini: (x: number, y: number, plural: boolean) => string = lib.celular;
export const LOOKS: any = lib.LOOKS;
export const PAPER_FILTER: string = lib.PAPER_FILTER;
