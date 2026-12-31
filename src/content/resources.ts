/** A good place to learn outside Twarie. We only link to these: their content is theirs. */
export type Resource = {
  name: string;
  url: string;
  /** What it is best for. Each kind has a text in `app-text`. */
  kind: 'resourceLessons' | 'resourceListening' | 'resourceDictionary';
  /** Languages it explains things in. Leave it out when there are many. */
  explainedIn?: string[];
};

const lingoHut: Resource = {
  name: 'LingoHut',
  url: 'https://www.lingohut.com/',
  kind: 'resourceLessons',
};

/** Found by the language they teach. */
export const resources: Record<string, Resource[]> = {
  en: [
    { name: 'BBC Learning English', url: 'https://www.bbc.co.uk/learningenglish', kind: 'resourceListening', explainedIn: ['en'] },
    { name: 'British Council LearnEnglish', url: 'https://learnenglish.britishcouncil.org/', kind: 'resourceLessons', explainedIn: ['en'] },
    { name: 'VOA Learning English', url: 'https://learningenglish.voanews.com/', kind: 'resourceListening', explainedIn: ['en'] },
    lingoHut,
  ],
  sw: [
    { name: 'Language Transfer', url: 'https://www.languagetransfer.org/swahili', kind: 'resourceListening', explainedIn: ['en'] },
    { name: 'Live Lingua', url: 'https://www.livelingua.com/courses/swahili', kind: 'resourceLessons', explainedIn: ['en'] },
    lingoHut,
  ],
  fr: [
    { name: 'RFI Français facile', url: 'https://francaisfacile.rfi.fr/', kind: 'resourceListening', explainedIn: ['fr'] },
    { name: 'TV5MONDE Apprendre', url: 'https://apprendre.tv5monde.com/', kind: 'resourceLessons', explainedIn: ['fr'] },
    { name: 'Language Transfer', url: 'https://www.languagetransfer.org/french', kind: 'resourceListening', explainedIn: ['en'] },
    lingoHut,
  ],
  zh: [
    { name: 'CLI', url: 'https://studycli.org/', kind: 'resourceLessons', explainedIn: ['en'] },
    { name: 'HelloChinese', url: 'https://www.hellochinese.cc/', kind: 'resourceLessons', explainedIn: ['en'] },
    { name: 'MDBG', url: 'https://www.mdbg.net/chinese/dictionary', kind: 'resourceDictionary', explainedIn: ['en'] },
    lingoHut,
  ],
};
