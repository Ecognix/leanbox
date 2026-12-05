import { goals, menu, planRates, zones } from "../../../lib/data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BASE = process.env.NVIDIA_BASE_URL || "https://integrate.api.nvidia.com/v1";
const MODEL = process.env.NVIDIA_MODEL || "minimaxai/minimax-m3.1-flash";
const MAX_MESSAGES = 12;
const MAX_CHARS = 4000;

const SYSTEM_PROMPT = `You are LeanBox AI, the nutrition, menu, and subscription assistant for LeanBox in Guwahati, Assam.
Address: 19, Satya Bora Road, Uzanbazar, Guwahati-781001. Phone / WhatsApp: +91 88128 62976. Instagram: @leanbox.meal.

Key LeanBox details:
- Format: 3+1 daily menu (3 consistent high-protein staples + 1 rotating chef special across a 6-day flavor wheel).
- Goal Tracks:
  1. Lean Cut (~430–490 kcal, ~42g protein) — fat loss with high satiety.
  2. Body Recomp (~610–650 kcal, ~51g protein) — balanced daily fuel & lean muscle.
  3. Lean Bulk (~760–810 kcal, ~56g+ protein) — surplus calories & high protein.
- Plans & Pricing: Weekly (₹${planRates[1]}/meal), Bi-weekly (₹${planRates[2]}/meal), Monthly (₹${planRates[4]}/meal). 1 or 2 meals/day, 5 or 6 days/week.
- Guwahati Delivery Zones: ${zones.filter((z) => z.status === "Active").map((z) => `${z.area} (${z.pin}, ${z.window})`).join("; ")}.
- Flexibility: Members can swap upcoming dishes or pause delivery days in their dashboard.

Guidelines:
- Keep answers concise, clear, helpful, and structured with clean bullet points when helpful.
- Do not invent medical claims; remind users that macro targets are for meal planning and discovery.`;

function fallbackReply(question) {
  const q = question.toLowerCase();
  if (q.includes("cut") || q.includes("fat") || q.includes("lose")) {
    return `For fat loss, the **Lean Cut** track is your best match:\n\n- **Calories:** ~430–490 kcal per box\n- **Protein:** ~42g per meal\n- **Format:** 3 high-protein staples + 1 rotating chef special\n\nYou can preview every day's macros on the **6-day wheel** (/menu) or start a weekly trial from ₹${planRates[1]}/meal.`;
  }
  if (q.includes("bulk") || q.includes("muscle") || q.includes("gain")) {
    return `For muscle gain, choose the **Lean Bulk** track:\n\n- **Calories:** ~760–810 kcal per box\n- **Protein:** ~56g+ per meal\n- **Plans:** Available in 1 or 2 meals/day (5 or 6 days/week)\n\nMonthly plans bring the rate down to **₹${planRates[4]}/meal**.`;
  }
  if (q.includes("delivery") || q.includes("zone") || q.includes("guwahati") || q.includes("pin")) {
    return `LeanBox delivers across key Guwahati neighborhoods from our Uzanbazar hub (19, Satya Bora Road):\n\n- **Active zones:** Uzanbazar (781001), Panbazar, Zoo Road, GS Road, Beltola, Six Mile & more\n- **Windows:** Morning, Lunch (11:30 AM–1:30 PM), and Evening\n\nUse the **Delivery Zones** page (/delivery) or WhatsApp **+91 88128 62976** to confirm your exact drop location.`;
  }
  if (q.includes("price") || q.includes("cost") || q.includes("plan")) {
    return `LeanBox offers three simple cycle lengths:\n\n- **Weekly:** ₹${planRates[1]} / meal\n- **Bi-weekly:** ₹${planRates[2]} / meal\n- **Monthly (Best Value):** ₹${planRates[4]} / meal\n\nPick 1 or 2 meals/day for 5 or 6 days a week. You can pause or swap meals anytime from your dashboard.`;
  }
  if (q.includes("menu") || q.includes("wheel") || q.includes("6-day") || q.includes("food")) {
    return `Our **6-day flavor wheel** pairs 3 dependable staples with a fresh daily chef rotation:\n\n${menu.slice(0, 3).map((m) => `- **Day 0${m.day}:** ${m.name}`).join("\n")}\n\nVisit the **6-day wheel** (/menu) to inspect Cut, Recomp, and Bulk macros for all 6 days.`;
  }
  return `I’m **LeanBox AI** — here to help you pick a macro track (**Lean Cut**, **Body Recomp**, or **Lean Bulk**), check **Guwahati delivery zones**, or compare weekly/monthly plans.\n\nWhat goal or area in Guwahati are you planning for?`;
}

export async function GET() {
  return Response.json(
    { configured: Boolean(process.env.NVIDIA_API_KEY) },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const clean = [];
  for (const m of (Array.isArray(body?.messages) ? body.messages : []).slice(-MAX_MESSAGES)) {
    if (!m || (m.role !== "user" && m.role !== "assistant")) continue;
    const text = typeof m.content === "string" ? m.content.trim().slice(0, MAX_CHARS) : "";
    if (!text) continue;
    const last = clean[clean.length - 1];
    if (last && last.role === m.role) {
      last.content = `${last.content}\n\n${text}`;
    } else {
      clean.push({ role: m.role, content: text });
    }
  }
  while (clean.length && clean[0].role !== "user") clean.shift();
  if (!clean.length) {
    return Response.json({ error: "No message received." }, { status: 400 });
  }

  const key = process.env.NVIDIA_API_KEY;
  if (!key) {
    const answer = fallbackReply(clean[clean.length - 1].content);
    return new Response(answer, {
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  }

  try {
    const upstream = await fetch(`${BASE}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...clean],
        temperature: 0.25,
        top_p: 0.9,
        max_tokens: 700,
        stream: false,
      }),
      signal: AbortSignal.timeout(45000),
    });

    if (!upstream.ok) {
      const answer = fallbackReply(clean[clean.length - 1].content);
      return new Response(answer, {
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
      });
    }

    const result = await upstream.json();
    const raw = result.choices?.[0]?.message?.content;
    const answer = typeof raw === "string" && raw.trim() ? raw.replace(/<think>[\s\S]*?(<\/think>|$)/g, "").trim() : fallbackReply(clean[clean.length - 1].content);
    return new Response(answer, {
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  } catch {
    const answer = fallbackReply(clean[clean.length - 1].content);
    return new Response(answer, {
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  }
}
