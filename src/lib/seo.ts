/**
 * Search and share text for the product pages (<title>, meta description, og:*).
 * Site-only: the visible copy still comes from the public manifest. Search results cut off long
 * text, so aim for about 60 characters per title and 155 per description.
 */
import type { HubProduct } from "./products";

const META: Record<string, { title?: string; description?: string }> = {
  "the-woodshed": {
    title: "Reharm Lab: Jazz Reharmonization Practice App · Itai Lior",
    description:
      "Interactive jazz practice in your browser: turn a dial to reharmonize a tune, get coached on your voicings over MIDI, and track progress in all 12 keys.",
  },
  "reharm-daily": {
    title: "Reharm Daily: Free Daily Jazz Harmony Puzzles · Itai Lior",
    description:
      "Six free music puzzles every day: reharmonize a melody, repair a groove, walk a bass line and more. A few minutes, one streak, no account.",
  },
  "harmony-atlas": {
    title: "Harmony Atlas: Playable Chords & Scales · Itai Lior",
    description:
      "Free music theory reference you can play: 288 chords, 336 scales, progressions in all 12 keys, piano diagrams and a MIDI chord finder. No account.",
  },
  donewell: {
    title: "DoneWell: Claude Code Plugin That Checks First · Itai Lior",
    description:
      "Free, open-source Claude Code plugin: a short brief before any edit, proof before it says \"done\", and a handoff when a long session runs out of room.",
  },
  heatreel: {
    description:
      "Free Chrome extension that turns YouTube's replay heatmap into a highlight reel, with a mini-player, keyboard shortcuts and timestamp comments.",
  },
  psychoscanner: {
    title: "PsychoScanner: Grade Psychometric Tests Fast · Itai Lior",
    description:
      "Photograph your Israeli psychometric (פסיכומטרי) practice answer sheet and get a 0–150 scaled score in seconds. 19 official NITE exams, Android beta.",
  },
  "bet-on-dave": {
    title: "Bet on Dave: Ragdoll Stunt Party Game for PC · Itai Lior",
  },
  idea5: {
    description:
      "A daily 5-minute idea ritual that works offline: a quiet timer, Markdown notes, voice notes, streaks and searchable history. Stays on your device.",
  },
  explorer2: {
    title: "Explorer2: Windows File Explorer with Split View · Itai Lior",
    description:
      "Windows 11 File Explorer replacement with tabs, split view and Total Commander keys, built on the native shell so menus, previews and sharing still work.",
  },
};

export function productMeta(p: HubProduct): { title: string; description: string } {
  const meta = META[p.id];
  return {
    title: meta?.title ?? `${p.name} — ${p.tagline} · Itai Lior`,
    description: meta?.description ?? p.consumerDescription,
  };
}
