"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

const options_selfTalk = (
    <>
      <option value="highly self-critical">highly self-critical</option>
              <option value="perfectionist">perfectionist</option>
              <option value="people-pleasing">people-pleasing</option>
              <option value="shame-based">shame-based</option>
              <option value="imposter syndrome">imposter syndrome</option>
              <option value="all of the above">all of the above</option>
    </>
  );
const options_attachment = (
    <>
      <option value="secure">secure</option>
              <option value="anxious">anxious</option>
              <option value="avoidant">avoidant</option>
              <option value="disorganized">disorganized</option>
              <option value="not sure">not sure</option>
    </>
  );
const options_meditationExp = (
    <>
      <option value="none">none</option>
              <option value="some">some</option>
              <option value="regular practice">regular practice</option>
    </>
  );
const options_practiceType = (
    <>
      <option value="journaling">journaling</option>
              <option value="guided meditation">guided meditation</option>
              <option value="both equally">both equally</option>
              <option value="other">other</option>
    </>
  );
export default function Page() {
  const [form, setForm] = useState({
          ["selfTalk"]: "",
          ["situation"]: "",
          ["attachment"]: "",
          ["meditationExp"]: "",
          ["practiceType"]: "",
          ["criticismForm"]: "",
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            "selfTalk": form["selfTalk"],
            "situation": form["situation"],
            "attachment": form["attachment"],
            "meditationExp": form["meditationExp"],
            "practiceType": form["practiceType"],
            "criticismForm": form["criticismForm"],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
            style={{ backgroundColor: "hsl(var(--tw-sky-900))", border: "1px solid hsl(var(--tw-sky-500))" }}
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ color: "hsl(var(--tw-sky-400))" }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mb-2">
            <span className="text-sky-400">AI</span> Self-Compassion & Self-Esteem Builder
          </h1>
          <p className="text-gray-400 text-base">Self-compassion practices based on Kristin Neff framework.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 mb-8">
<div><label className="block text-sm font-medium text-gray-300 mb-2">Current Self-Talk Pattern</label><select value={form["selfTalk"]} onChange={(e)=>setForm({...form,"selfTalk":e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none">{options_selfTalk}</select></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Situation Causing Distress</label><textarea value={form["situation"]} onChange={(e)=>setForm({...form,"situation":e.target.value})} placeholder="Enter situation causing distress..." rows={3} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none resize-none" /></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Attachment Style (if known)</label><select value={form["attachment"]} onChange={(e)=>setForm({...form,"attachment":e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none">{options_attachment}</select></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Meditation Experience</label><select value={form["meditationExp"]} onChange={(e)=>setForm({...form,"meditationExp":e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none">{options_meditationExp}</select></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Preferred Practice Type</label><select value={form["practiceType"]} onChange={(e)=>setForm({...form,"practiceType":e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none">{options_practiceType}</select></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Primary Form of Self-Criticism</label><textarea value={form["criticismForm"]} onChange={(e)=>setForm({...form,"criticismForm":e.target.value})} placeholder="Enter primary form of self-criticism..." rows={3} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none resize-none" /></div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            style={{ backgroundColor: loading ? "hsl(0,0%,12%)" : "hsl(var(--tw-sky-500))" }}
          >
            {loading ? (
              <>
                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Generating...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Generate My Plan
              </>
            )}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-900/30 border border-red-700 text-red-300 text-sm">
            {error}
          </div>
        )}

        {output && (
          <div className="rounded-xl border overflow-hidden" style={{ borderColor: "hsl(0,0%,15%)", backgroundColor: "rgba(20,20,20,0.5)" }}>
            <div className="px-5 py-3 border-b flex items-center gap-2" style={{ borderColor: "hsl(var(--tw-sky-500)/30)" }}>
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "hsl(var(--tw-sky-500))" }} />
              <span className="text-sm font-medium" style={{ color: "hsl(var(--tw-sky-400))" }}>
                Your Generated Plan
              </span>
            </div>
            <div className="p-6 prose prose-invert prose-sm max-w-none whitespace-pre-wrap text-gray-200">
              <ReactMarkdown>{output}</ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
