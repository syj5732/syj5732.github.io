import { getCollection, type CollectionEntry } from 'astro:content';

export const profile = 'https://github.com/syj5732';
export const email = 'chengshi_57@qq.com';
export const petId = 'projects/pet-adoption';
export const sections = [
  { id: 'projects', name: '项目', en: 'Projects' },
  { id: 'lab', name: '实验室', en: 'Lab' },
  { id: 'research', name: '科研', en: 'Research' },
  { id: 'blog', name: '随笔', en: 'Notes' },
];
export type Entry = CollectionEntry<'entries'>;

export async function catalog() {
  const entries = (await getCollection('entries', e => e.data.published))
    .sort((a,b) => b.data.date.valueOf() - a.data.date.valueOf());
  const groups = sections.map(section => ({
    ...section, entries: entries.filter(e => e.id.startsWith(section.id + '/')),
  })).filter(section => section.entries.length);
  for (const entry of entries) {
    if (!groups.some(g => g.entries.includes(entry))) throw Error('未知栏目 ' + entry.id);
  }
  return { entries, groups };
}
