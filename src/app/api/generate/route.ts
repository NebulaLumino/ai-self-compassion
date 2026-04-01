import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const form = await req.json();
    const selfTalk = form["selfTalk"];
    const situation = form["situation"];
    const attachment = form["attachment"];
    const meditationExp = form["meditationExp"];
    const practiceType = form["practiceType"];
    const criticismForm = form["criticismForm"];
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = "You are a self-compassion therapist trained in Kristin Neff framework. Generate: (1) Self-compassion break exercise (3-step), (2) Self-compassion letter from an unconditionally loving friend, (3) Reframing the critical voice, (4) Compassionate acceptance statement, (5) 10-day daily practice guide, (6) Common humanity reminders, (7) Self-kindness vs self-indulgence distinction, (8) Progress tracking. Format as markdown.";

    const userPrompt = [
      selfTalk ? `current self-talk pattern: ${selfTalk}` : "",
      situation ? `situation causing distress: ${situation}` : "",
      attachment ? `attachment style (if known): ${attachment}` : "",
      meditationExp ? `meditation experience: ${meditationExp}` : "",
      practiceType ? `preferred practice type: ${practiceType}` : "",
      criticismForm ? `primary form of self-criticism: ${criticismForm}` : "",
    ].filter(Boolean).join("\n");

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      max_tokens: 1200,
    });

    const output = completion.choices[0]?.message?.content || "No response generated.";

    return NextResponse.json({ output });
  } catch (err: unknown) {
    console.error("Generation error:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
