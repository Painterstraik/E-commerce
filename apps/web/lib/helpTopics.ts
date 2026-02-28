import { guideLibrary } from "@/lib/guides";

export type HelpTopic = {
  id: string;
  slug: string;
  title: string;
  shortLabel: string;
  answerMarkdown: string;
  tags: string[];
};

function buildAnswerMarkdown(title: string, desc: string, steps: string[]) {
  const lines = [`${title}`, "", desc, "", "Schritte:"];
  steps.slice(0, 6).forEach((step, index) => {
    lines.push(`${index + 1}. ${step}`);
  });
  return lines.join("\n");
}

function normalizeTag(value: string) {
  return value.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").trim();
}

export const helpTopics: HelpTopic[] = guideLibrary.map((guide) => ({
  id: guide.slug,
  slug: guide.slug,
  title: guide.title,
  shortLabel: guide.title.length > 34 ? `${guide.title.slice(0, 31)}...` : guide.title,
  answerMarkdown: buildAnswerMarkdown(guide.title, guide.desc, guide.steps),
  tags: [
    guide.topic,
    guide.level,
    guide.readTime,
    ...guide.title.split(" "),
    ...guide.desc.split(" "),
    ...guide.steps.flatMap((step) => step.split(" "))
  ]
    .map(normalizeTag)
    .filter(Boolean)
}));

