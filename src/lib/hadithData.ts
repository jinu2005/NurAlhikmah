export interface HadithBook {
  id: string;
  nameAr: string;
  nameEn: string;
  author: string;
  authorAr: string;
  hadithCount: string;
  gradient: string;
}

export interface Hadith {
  id: number;
  chapterId: number;
  bookId: number;
  arabic: string;
  english: {
    narrator: string;
    text: string;
  };
}

export const hadithBooks: HadithBook[] = [
  { id: 'bukhari', nameAr: 'صحيح البخاري', nameEn: 'Sahih Al-Bukhari', author: 'Imam Al-Bukhari', authorAr: 'الإمام البخاري', hadithCount: '7,563', gradient: 'from-islamic-blue to-islamic-blue-light' },
  { id: 'muslim', nameAr: 'صحيح مسلم', nameEn: 'Sahih Muslim', author: 'Imam Muslim', authorAr: 'الإمام مسلم', hadithCount: '7,453', gradient: 'from-islamic-green to-emerald-600' },
  { id: 'abudawud', nameAr: 'سنن أبي داود', nameEn: 'Sunan Abu Dawud', author: 'Imam Abu Dawud', authorAr: 'الإمام أبو داود', hadithCount: '5,274', gradient: 'from-gold-dark to-gold' },
  { id: 'tirmidhi', nameAr: 'جامع الترمذي', nameEn: "Jami' at-Tirmidhi", author: 'Imam at-Tirmidhi', authorAr: 'الإمام الترمذي', hadithCount: '3,956', gradient: 'from-purple-700 to-purple-500' },
  { id: 'nasai', nameAr: 'سنن النسائي', nameEn: "Sunan an-Nasa'i", author: "Imam an-Nasa'i", authorAr: 'الإمام النسائي', hadithCount: '5,758', gradient: 'from-rose-700 to-rose-500' },
  { id: 'ibnmajah', nameAr: 'سنن ابن ماجه', nameEn: 'Sunan Ibn Majah', author: 'Imam Ibn Majah', authorAr: 'الإمام ابن ماجه', hadithCount: '4,341', gradient: 'from-amber-700 to-amber-500' },
];

// Cache for fetched hadith data
const hadithCache: Record<string, Hadith[]> = {};

export async function fetchHadithBook(bookId: string): Promise<Hadith[]> {
  if (hadithCache[bookId]) return hadithCache[bookId];
  
  const url = `https://cdn.jsdelivr.net/gh/AhmedBaset/hadith-json@main/db/by_book/the_9_books/${bookId}.json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${bookId} hadiths`);
  const json = await res.json();
  const data: Hadith[] = Array.isArray(json) ? json : (json.hadiths ?? []);
  hadithCache[bookId] = data;
  return data;
}

export function getPagedHadiths(all: Hadith[], page: number, perPage = 20) {
  const start = (page - 1) * perPage;
  return {
    items: all.slice(start, start + perPage),
    totalPages: Math.ceil(all.length / perPage),
    total: all.length,
  };
}

export function searchHadiths(all: Hadith[], query: string): Hadith[] {
  const q = query.toLowerCase();
  return all.filter(h =>
    h.arabic.includes(query) ||
    h.english.text.toLowerCase().includes(q) ||
    h.english.narrator.toLowerCase().includes(q)
  );
}
