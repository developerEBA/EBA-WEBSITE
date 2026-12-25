import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {stories,storiesByType,storyUrl,journalFrontPage} from '../src/lib/stories.ts';
import {seriesSchema,publicSeries,publishedEpisodes,episodeNavigation} from '../src/lib/story-series.ts';
import {parseReadingProgress} from '../src/lib/reading-progress.ts';
const now=Date.parse('2026-10-26T12:00:00Z');
const episode=(number,status='published',publishedAt='2026-10-01T12:00:00Z')=>({slug:`episode-${number}`,number,title:`Test ${number}`,status,publishedAt,readingMinutes:2,blocks:[{type:'p',segments:[{type:'text',text:'Test fixture only.'}]}]});
const series={slug:'test-only',title:'Test fixture',description:'Not public content.',author:'Test author',status:'published',publishedAt:'2026-10-01T12:00:00Z',seriesStatus:'Ongoing',episodes:[episode(3),episode(2,'draft'),episode(1),episode(4,'scheduled','2027-01-01T12:00:00Z')]};
test('all original posts, body blocks and photographs are preserved',async()=>{const original=JSON.parse(await readFile(new URL('../src/lib/stories/posts.json',import.meta.url),'utf8'));for(const post of original){const actual=stories.find(s=>s.slug===post.slug);assert.deepEqual(actual.blocks,post.blocks);assert.equal(actual.image,post.image);assert.equal(actual.title,post.title);}});
test('story channels have distinct URLs and newest-first ordering',()=>{for(const type of ['article','press-release']){const group=storiesByType(type);assert.ok(group.length>0);assert.ok(group.every(s=>s.contentType===type));assert.deepEqual(group.map(s=>s.date),group.map(s=>s.date).toSorted((a,b)=>b.localeCompare(a)));}for(const s of stories)assert.equal(storyUrl(s),`/stories/${s.contentType==='article'?'articles':'press-releases'}/${s.slug}`);});
test('only published episodes are ordered numerically',()=>assert.deepEqual(publishedEpisodes(series,now).map(e=>e.number),[1,3]));
test('navigation skips drafts and future episodes',()=>{assert.equal(episodeNavigation(series,'episode-1',now).next.slug,'episode-3');assert.equal(episodeNavigation(series,'episode-3',now).previous.slug,'episode-1');assert.equal(episodeNavigation(series,'episode-3',now).next,undefined);assert.equal(episodeNavigation(series,'episode-2',now).current,undefined);});
test('draft parent hides all episodes',()=>assert.deepEqual(publishedEpisodes({...series,status:'draft'},now),[]));
test('duplicate episode numbers and slugs are rejected',()=>assert.equal(seriesSchema.safeParse({...series,episodes:[episode(1),episode(1)]}).success,false));
test('reading progress only resumes a published episode and valid position',()=>{const saved={episodeSlug:'episode-1',position:.4,updatedAt:now};assert.deepEqual(parseReadingProgress(JSON.stringify(saved),['episode-1']),saved);for(const value of [{...saved,episodeSlug:'draft'},{...saved,position:2},{...saved,position:-1}])assert.equal(parseReadingProgress(JSON.stringify(value),['episode-1']),null);assert.equal(parseReadingProgress('invalid',[]),null);});
test('illustrative series are not published',()=>assert.deepEqual(publicSeries(now),[]));

test("external coverage has publisher attribution, source links and short summaries",()=>{const coverage=stories.filter(s=>s.mediaCoverage);assert.ok(coverage.length>=8);assert.equal(new Set(stories.map(s=>s.slug)).size,stories.length);for(const s of coverage){assert.ok(s.publication);assert.match(s.sourceUrl,/^https:\/\//);assert.ok(s.blocks.length>=1);assert.ok(s.excerpt.length<600);}});

test('requested additions have accurate channels, source attribution and local images',async()=>{const additions=JSON.parse(await readFile(new URL('../src/lib/stories/newsroom-additions.json',import.meta.url),'utf8'));assert.ok(additions.length>=27);for(const item of additions){const story=stories.find(s=>s.slug===item.slug);assert.ok(story);assert.equal(story.contentType,'press-release');assert.equal(story.client,item.client);if(item.ebaRole)assert.equal(story.ebaRole,item.ebaRole);assert.ok(story.blocks.every(b=>b.segments.length));if(story.image)await readFile(new URL('../public'+story.image,import.meta.url));}assert.equal(new Set(stories.map(s=>s.id)).size,stories.length);assert.equal(new Set(additions.map(s=>s.sourceUrl)).size,additions.length);});
test('publisher dates and requested press classifications override migrated metadata',()=>{for(const [id,date] of [[5490,'2026-10-05'],[5493,'2026-10-04'],[1833,'2026-07-22'],[1720,'2025-05-06']]){const s=stories.find(s=>s.id===id);assert.equal(s.date,date);assert.equal(s.contentType,'press-release');assert.ok(s.publicationUrl);}assert.equal(stories.find(s=>s.id===12009).date,'2026-11-16');});

test('removed LinkedIn posts are absent from the public journal',()=>{for(const slug of ['omoniyi-dada-listening-before-acting','play-with-stephen-words-carry-weight'])assert.equal(stories.some(story=>story.slug===slug),false);assert.equal(stories.some(story=>story.publication==='LinkedIn'),false);});

test('all 30 requested publication links resolve to a press release',async()=>{const sources=JSON.parse(await readFile(new URL('../src/lib/stories/press-register.json',import.meta.url),'utf8'));assert.equal(sources.length,30);assert.equal(new Set(sources).size,30);for(const source of sources){const matches=stories.filter(s=>(s.publicationUrl||s.sourceUrl)===source);assert.ok(matches.length,source);for(const story of matches){assert.equal(story.contentType,'press-release');assert.ok(story.blocks.length);assert.ok(story.image);await readFile(new URL('../public'+story.image,import.meta.url));}}});
test('new releases retain source dates and do not invent missing EBA roles',()=>{assert.equal(stories.find(s=>s.slug==='every-house-remembers-independent').date,'2026-11-12');assert.equal(stories.find(s=>s.slug==='bovi-closes-world-tour-lagos-punch').date,'2026-10-31');for(const id of [12001,12002,12003])assert.equal(stories.find(s=>s.id===id).ebaRole,undefined);});


test('journal leads with the latest story across channels and retires only the expired promotion',()=>{
  const {lead,releases,articles}=journalFrontPage();
  const retired='loud-urban-choir-sing-with-loud-2-0-vanguard';
  const eligible=stories.filter(story=>story.slug!==retired);
  assert.equal(lead.id,eligible[0].id);
  assert.deepEqual(releases.map(s=>s.id),eligible.filter(s=>s.id!==lead.id&&s.contentType==='press-release').slice(0,4).map(s=>s.id));
  assert.deepEqual(articles.map(s=>s.id),eligible.filter(s=>s.id!==lead.id&&s.contentType==='article').slice(0,3).map(s=>s.id));
  assert.ok(storiesByType('press-release').some(s=>s.slug===retired));
});
