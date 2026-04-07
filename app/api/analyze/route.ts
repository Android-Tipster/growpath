import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

function buildPrompt(tool: string, inputs: Record<string, string>): string {
  switch (tool) {
    case "vpd":
      return `You are a precise indoor growing advisor. The user has given you: Temperature: ${inputs.temp}°${inputs.unit}, Relative Humidity: ${inputs.humidity}%, Growth Stage: ${inputs.stage}. Calculate the VPD (Vapor Pressure Deficit) in kPa using the correct formula (SVP × (1 - RH/100) where SVP = 0.6108 × e^(17.27×T/(T+237.3))). State the calculated VPD, whether it is optimal for the growth stage (seedling: 0.4-0.8 kPa, veg: 0.8-1.2 kPa, flower: 1.0-1.5 kPa), and give 2-3 specific actionable adjustments if needed. Be concise and practical.`;

    case "nutrient":
      return `You are an expert plant nutrition advisor for indoor growing. The user provides: Growth stage: ${inputs.stage}, Growing medium: ${inputs.medium}, Symptoms: ${inputs.symptoms}. Analyze the symptoms and medium. Identify the most likely nutrient deficiency or toxicity, explain which nutrients to adjust, suggest a practical feeding schedule recommendation for this stage. Be specific about amounts if possible (e.g., 'reduce nitrogen', 'add 2ml/gal Cal-Mag'). Format as: Diagnosis, Likely Cause, Recommended Action, Prevention Tips.`;

    case "light":
      return `You are a lighting expert for indoor plant cultivation. The user provides: Light type: ${inputs.lightType}, Wattage: ${inputs.wattage}W, Space size: ${inputs.spaceSize} m², Daily light hours: ${inputs.lightHours}. Calculate the estimated PPFD (μmol/m²/s) and DLI (Daily Light Integral). For the estimated PPFD, use these rough factors: LED HLG/QBoard quality: 2.0 μmol/J, standard blurple LED: 1.2 μmol/J, HPS/MH: 1.4 μmol/J, T5 fluorescent: 0.8 μmol/J, CMH/LEC: 1.6 μmol/J. Convert wattage to flux then divide by coverage area in m². DLI = PPFD × hours × 3600 / 1,000,000. State ideal DLI ranges (seedling: 6-12, veg: 15-25, flower: 25-40 mol/m²/day). Give positioning advice and schedule recommendation.`;

    case "problem":
      return `You are a plant diagnostics expert for indoor growing. The user describes: Symptoms: ${inputs.symptoms}, Plant type/strain: ${inputs.plantType}, Age/Stage: ${inputs.age}, Environment: ${inputs.environment}. Based on these symptoms, provide: 1) Top 2-3 most likely causes (ranked by probability), 2) How to confirm each diagnosis, 3) Specific treatment for the most likely cause, 4) What to check in the environment. Be practical and specific. If it could be a serious issue like root rot or pest infestation, flag it clearly.`;

    default:
      return `Please analyze the following growing data and provide advice: ${JSON.stringify(inputs)}`;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { tool, inputs, apiKey } = body as {
      tool: string;
      inputs: Record<string, string>;
      apiKey?: string;
    };

    const resolvedKey = apiKey?.trim() || process.env.ANTHROPIC_API_KEY;

    if (!resolvedKey) {
      return NextResponse.json(
        {
          error:
            "No API key available. Please enter your Anthropic API key in the form below, or ask the site owner to configure a server-side key.",
        },
        { status: 400 }
      );
    }

    const client = new Anthropic({ apiKey: resolvedKey });

    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: buildPrompt(tool, inputs),
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      return NextResponse.json(
        { error: "Unexpected response format from AI." },
        { status: 500 }
      );
    }

    return NextResponse.json({ result: content.text });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "An unexpected error occurred.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
