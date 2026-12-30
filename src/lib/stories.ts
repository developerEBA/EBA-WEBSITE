import mediaCoverage from "@/lib/stories/media-coverage.json";
import importedPosts from "@/lib/stories/posts.json";
import editorialUpdates from "@/lib/stories/editorial-updates.json";
import newsroomAdditions from "@/lib/stories/newsroom-additions.json";
import originalArticles from "@/lib/stories/original-articles.json";
import { contentTypeFromCategory, type JournalContentType } from "@/lib/story-format";
export type StorySegment = { type: string; text: string; href?: string };
export type StoryBlock = { type: string; segments: StorySegment[] };
export type StoryBase = { id: number; slug: string; title: string; seoTitle?: string; date: string; category: string; excerpt: string; image: string | null; imageAlt: string; imageFit?: string; imagePosition?: string; readingMinutes: number; sourceUrl: string; publication?: string; publicationUrl?: string; client?: string; country?: string; ebaRole?: string; originalAuthor?: string | null; mediaCoverage?: boolean; blocks: StoryBlock[] };
export type ArticleStory = StoryBase & { contentType: "article"; author?: string };
export type PressReleaseStory = StoryBase & { contentType: "press-release"; organisation?: string; mediaContact?: string };
export type Story = ArticleStory | PressReleaseStory;
export type StorySummary = Omit<StoryBase, "blocks"> & { contentType: JournalContentType };
export const stories: Story[] = [...importedPosts, ...mediaCoverage, ...newsroomAdditions, ...originalArticles].map(original => {
  const story = { ...original, ...editorialUpdates.find(update => update.id === original.id) };
  const contentType = contentTypeFromCategory(story.category);
  if (!contentType) throw new Error(`Unreviewed story category: ${story.category}`);
  return contentType === "article" ? { ...story, contentType } : { ...story, contentType };
}).toSorted((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
export const storySummaries: StorySummary[] = stories.map(({ blocks: _blocks, ...story }) => {
  void _blocks;
  return story;
});
export function storiesByType(type: JournalContentType) { return storySummaries.filter(story => story.contentType === type).toSorted((a, b) => b.date.localeCompare(a.date) || b.id - a.id); }
// Keep the expired Sing With Loud announcement in the archive, not on the front page.
export function journalFrontPage() {
  const eligible = storySummaries.filter(story => story.slug !== "loud-urban-choir-sing-with-loud-2-0-vanguard");
  const lead = eligible[0];
  const remaining = eligible.filter(story => story.id !== lead?.id);
  return {
    lead,
    releases: remaining.filter(story => story.contentType === "press-release").slice(0, 4),
    articles: remaining.filter(story => story.contentType === "article").slice(0, 3),
  };
}
export { storyDate, storyHeadingId, storyUrl } from "@/lib/story-format";

