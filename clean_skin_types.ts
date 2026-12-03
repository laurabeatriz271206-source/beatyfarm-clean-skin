clean_skin_types.ts
// BEATYFARM • CLEAN SKIN — DEFINIÇÕES EM TYPESCRIPT

export type TipoPele = "oleosa" | "seca" | "mista" | "normal";
export type SensibilidadePele = "alta" | "moderada" | "baixa";
export type ObjetivoPele = "oleosidade_acne" | "barreira" | "uniformizacao";
export type ExposicaoPele = "sol" | "clima" | "moderada";
export type TexturaPreferida = "leve" | "media" | "encorpada";
export type RitmoRotina = "pratica" | "intermediaria" | "completa";
export type NivelExperiencia = "iniciante" | "intermediario" | "avancado";

export interface SkinQuizAnswers {
  tipoPele: TipoPele;
  sensibilidade: SensibilidadePele;
  objetivoPele: ObjetivoPele;
  exposicao: ExposicaoPele;
  textura: TexturaPreferida;
  tempo: RitmoRotina;
  experiencia: NivelExperiencia;
}

export interface CosmeticActive {
  id: string;
  name: string;
  category: ObjetivoPele;
  phMin: number;
  phMax: number;
  preferredTexture: TexturaPreferida;
}

export function evaluatePhCompatibilityTs(
  a: CosmeticActive,
  b: CosmeticActive,
  sensitivity: SensibilidadePele
): { compatible: boolean; phGap: number; note: string } {
  const phGap = Number(Math.abs(a.phMin - b.phMin).toFixed(1));
  if (a.id === b.id) {
    return {
      compatible: false,
      phGap: 0,
      note: `Mesmo ativo (${a.name}) selecionado duas vezes.`
    };
  }
  if (sensitivity === "alta" && phGap >= 1.5) {
    return {
      compatible: false,
      phGap,
      note: `Diferença de pH (${phGap}) pode exigir cautela em pele com sensibilidade alta.`
    };
  }
  return {
    compatible: true,
    phGap,
    note: `Diferença de pH base de ${phGap} entre ${a.name} e ${b.name}.`
  };
}