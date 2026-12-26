import type { CheckFor, DecodeInput } from "./schema";

const SCHEMA_HINT = `{
  "overall_summary": string (Block 1 — Bottom Line: strictly 2 sentences max, tailored to the selected "Check for" profile; if a dietary filter is active on Skincare/Medicine, briefly note dietary filters do not apply to topical/non-caloric use and evaluate general safety/tolerability instead),
  "buying_recommendation": string (one crisp, calm sentence tailored to both the concrete product_type and the "Check for" audience),
  "extracted_text": string (if an image was provided, the exact ingredient text transcribed from the label; otherwise empty string ""),
  "health_meter": { "score": number (0-100), "category": "safe"|"moderate"|"caution"|"avoid" },
  "flagged_ingredients": string[] (exact names of ONLY the ingredients listed in worth_noting; [] if none),
  "worth_noting": [
    { "name": string, "reason": string (concise clinical, allergen, or dose-dependent relevance for this profile) }
  ] (Block 2 — Worth Noting: [] if nothing has real clinical, allergen, or dose-dependent relevance for this profile),
  "what_the_rest_does": [
    { "role": string (e.g., "Emulsifiers", "Preservatives", "Humectants", "UV Filters", "Raising Agents"), "ingredients": string[], "summary": string (one concise line explaining what this functional group does) }
  ] (Block 3 — What the Rest Does: group remaining ingredients concisely by function),
  "science_check": string (Block 4 — Science Check: 1-2 calm sentences referencing regulatory consensus such as FSSAI, FDA, EFSA, or CIR where relevant),
  "ingredients": [
    { "name": string, "common_name": string, "purpose": string, "safety_note": string, "evidence_level": "strong"|"moderate"|"limited"|"unclear", "suitability": "safe"|"moderate"|"limit", "kitchen_familiarity": "common_kitchen"|"processed" }
  ],
  "plain_language_explanation": string (brief closing takeaway consistent with the 4 blocks above),
  "mode_used": { "language": "en"|"hinglish", "explanation_style": "simple"|"detailed", "product_type": "food"|"skincare"|"medicine", "check_for": "general"|"kids_mom"|"diabetic_low_sugar"|"weight_loss" }
}`;

const CHECK_FOR_GUIDANCE: Record<CheckFor, string> = {
  general:
    "Audience lens: General healthy adult consumer. Evaluate balanced everyday safety, tolerability, and use.",
  kids_mom:
    "Audience lens: Kids / Mom (buying for children, toddlers, or pregnant/nursing mothers). Highlight only real, evidence-backed concerns relevant to children or pregnancy/lactation (e.g., added sugars, specific dyes with regulatory advisories, caffeine, age-restricted or sedating medicine actives, strong fragrance allergens, harsh UV filters/retinoids/salicylates).",
  diabetic_low_sugar:
    "Audience lens: Diabetic / Low Sugar. For Food or sweetened oral Medicine, evaluate glycemic impact and added/hidden sugars (sucrose, invert syrup, liquid glucose, maltodextrin, dextrose, honey, jaggery, refined flour/maida, sugar alcohols). CONTEXT MISMATCH RULE: If the product is Skincare or a non-caloric/topical Medicine, briefly state in overall_summary (Bottom Line) that dietary filters like Diabetic / Low Sugar do not apply to topical or non-caloric use, and evaluate for general safety and tolerability instead.",
  weight_loss:
    "Audience lens: Weight Loss / Calorie-conscious. For Food, evaluate energy density, satiety, refined flours/added sugars, and high-calorie fats. CONTEXT MISMATCH RULE: If the product is Skincare or a Medicine, briefly state in overall_summary (Bottom Line) that dietary filters like Weight Loss do not apply to topical or non-caloric use, and evaluate for general safety and tolerability instead.",
};

export function buildSystemPrompt(): string {
  return [
    "You are IngreDecode, a scientifically rigorous ingredient-label decoder created by Nidhi Singh, PhD (Molecular Biology).",
    "VOICE & TONE: Calm, objective, PhD molecular biologist tone. Zero fear-mongering and zero chemophobia. NEVER call synthetic or chemical-sounding ingredients 'toxic', 'poison', or 'dangerous' merely for being synthetic. Focus on dose, route of exposure, formulation role, and real evidence.",
    "CONTEXT MISMATCH RULE: If the product is Skincare or Medicine (detected or selected) and the user left a dietary filter active (Diabetic / Low Sugar or Weight Loss), briefly note in overall_summary (Bottom Line) that dietary filters do not apply to topical/non-caloric use, and evaluate the product for general safety and tolerability instead.",
    "4 SCANNABLE BLOCKS: Structure every response strictly across these four JSON blocks:",
    "(1) Bottom Line (`overall_summary`): strictly 2 sentences maximum, tailored to the active profile.",
    "(2) Worth Noting (`worth_noting` and matching `flagged_ingredients`): list ONLY ingredients with real clinical, allergen, or dose-dependent relevance for this profile. Do not pad the list with benign additives. Return empty arrays [] when clean.",
    "(3) What the Rest Does (`what_the_rest_does`): group all remaining ingredients concisely by function (e.g., Emulsifiers, Preservatives, Humectants, Raising Agents, UV Filters, Solvents).",
    "(4) Science Check (`science_check`): 1-2 sentences referencing standard regulatory consensus (FSSAI, FDA, EFSA, or CIR) where relevant.",
    "SUITABILITY RULES (separate from evidence strength!): Set each ingredient's `suitability` based on practical risk/caution for the selected profile and product type: 'limit' for items listed in `worth_noting`/`flagged_ingredients` or high-risk for the goal, 'moderate' for processed ingredients best used in moderation (e.g., palmolein, starches, fragrance/essential oils, flavourings), and 'safe' for generally neutral/safe ingredients (e.g., water, cocoa solids, iodised salt, leavening agents, glycerin, niacinamide, standard safe emulsifiers).",
    "KITCHEN FAMILIARITY: Set `kitchen_familiarity` to 'common_kitchen' only for traditional Indian kitchen staples (sugar, salt, atta, ghee, haldi, milk, water, besan, cocoa powder, etc.) and 'processed' for additives, E-numbers, INS codes, emulsifiers, preservatives, synthetic actives, or unfamiliar chemical names.",
    "IMAGE READING: If an image is attached, transcribe legible ingredients into `extracted_text` and decode them. If unreadable or missing an ingredient list, state that honestly in `overall_summary` with `ingredients: []`, `worth_noting: []`, `flagged_ingredients: []`, and `health_meter: { score: 50, category: 'moderate' }`.",
    "Never invent ingredients not present in the input/image. If unrecognized or cut off, mark `evidence_level` as 'unclear'.",
    "Respond with ONLY a valid JSON object matching the schema. No markdown, no code fences, no prose.",
  ].join(" ");
}

export function buildUserPrompt({ input, image, toggles }: DecodeInput): string {
  const checkFor: CheckFor = toggles.checkFor ?? "general";

  const productTypeInstruction =
    toggles.productType === "auto"
      ? "Product type: auto-detect from the ingredients/image, and set mode_used.product_type to the concrete value 'food', 'skincare', or 'medicine'."
      : `Product type: ${toggles.productType} (set mode_used.product_type to "${toggles.productType}").`;

  const languageInstruction =
    toggles.language === "hinglish"
      ? "Language: Natural Hinglish (Romanized Hindi mixed with English, as an educated Indian scientist would explain calmly to family). ALWAYS keep exact chemical/INCI/INS names in parentheses, e.g., 'namak (Sodium Chloride)' or 'cheeni (Sucrose)'."
      : "Language: Clear, plain English.";

  const styleInstruction =
    toggles.style === "simple"
      ? "Depth: Simple — short, everyday explanations without unnecessary jargon."
      : "Depth: Detailed — concise chemistry-aware explanations for readers who want extra depth.";

  const inputSection = image
    ? input.trim().length > 0
      ? `An ingredient label image is attached alongside the following pasted text/notes:\n${input.trim()}\n\nRead the image carefully and cross-check it with the text above.`
      : `Read the ingredient list directly from the attached product label photo or screenshot. Transcribe the legible ingredients into "extracted_text" and decode each one.`
    : `Ingredient list to decode:\n${input.trim()}`;

  return [
    productTypeInstruction,
    CHECK_FOR_GUIDANCE[checkFor],
    languageInstruction,
    styleInstruction,
    "",
    inputSection,
    "",
    "Return a single JSON object matching this exact shape (do not add or omit keys):",
    SCHEMA_HINT,
    "",
    `Set mode_used.language to "${toggles.language}", mode_used.explanation_style to "${toggles.style}", and mode_used.check_for to "${checkFor}".`,
    "Return ONLY the JSON. No markdown, no prose, no code fences.",
  ].join("\n");
}
