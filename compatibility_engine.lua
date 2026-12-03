compatibility_engine.lua
-- BEATYFARM • CLEAN SKIN — MOTOR DE COMPATIBILIDADE E FIT EM LUA

local M = {}

local function parse_ph_low(ph_str)
  if not ph_str then return 5.0 end
  local first = string.match(ph_str, "(%d+[,.]?%d*)")
  if not first then return 5.0 end
  first = string.gsub(first, ",", ".")
  return tonumber(first) or 5.0
end

function M.evaluate_pair(id_a, ph_a_str, id_b, ph_b_str, sensitivity)
  if id_a == id_b then
    return {
      status = "Lua Engine • Mesmo ativo",
      level = "atencao",
      message = "Selecionaste o mesmo ativo nos dois campos. Verifica a concentração total e a frequência de uso para evitar sobrecarga."
    }
  end

  local ph_a = parse_ph_low(ph_a_str)
  local ph_b = parse_ph_low(ph_b_str)
  local diff = math.abs(ph_a - ph_b)

  local is_acid_a = (id_a == "acido_salicilico" or id_a == "pha")
  local is_acid_b = (id_b == "acido_salicilico" or id_b == "pha")

  if is_acid_a and is_acid_b then
    return {
      status = "Lua Engine • Alternar dias",
      level = "cautela",
      message = string.format(
        "Dois ácidos esfoliantes (pH base ~%.1f e ~%.1f). O motor Lua recomenda alternar dias para proteger a barreira cutânea, especialmente com sensibilidade '%s'.",
        ph_a, ph_b, tostring(sensitivity or "moderada")
      )
    }
  end

  if sensitivity == "alta" and diff >= 1.5 then
    return {
      status = "Lua Engine • Cautela em pele sensível",
      level = "cautela",
      message = string.format(
        "Diferença relevante de pH inicial (%.1f vs %.1f) para pele de sensibilidade alta. Vale testar em dias alternados ou aplicar com intervalo de absorção.",
        ph_a, ph_b
      )
    }
  end

  local barrier_pair = (
    (id_a == "ceramidas" and (id_b == "acido_hialuronico" or id_b == "pantenol_b5")) or
    (id_b == "ceramidas" and (id_a == "acido_hialuronico" or id_a == "pantenol_b5"))
  )

  if barrier_pair then
    return {
      status = "Lua Engine • Sinergia de barreira",
      level = "sinergia",
      message = string.format(
        "Combinação muito favorável para hidratação e barreira (pH %.1f e %.1f). Boa tolerância para uso diário.",
        ph_a, ph_b
      )
    }
  end

  return {
    status = "Lua Engine • Compatível com observação",
    level = "neutro",
    message = string.format(
      "Avaliação Lua concluída (pH %.1f e %.1f; diferença de %.1f). Introduz um ativo de cada vez, observa a tolerância e mantém protetor solar diário.",
      ph_a, ph_b, diff
    )
  }
end

return M