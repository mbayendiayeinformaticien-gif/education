
export const pageTitles = {
  accueil: 'Accueil', services: 'Tous nos services', cours: 'Cours scolaires', classe: 'Mes matières', lecon: 'Leçon',
  formations: 'Formations professionnelles', formation: 'Formation', annales: 'Annales et examens', annale: 'Sujet corrigé',
  preparation: 'Préparation aux examens', concours: 'Concours au Sénégal', 'concours-detail': 'Préparer un concours',
  campusen: 'Orientation Campusen', universites: 'Universités', universite: 'Enseignement supérieur',
  enseignants: 'Nos enseignants', devenir: 'Devenir enseignant', videos: 'Cours en vidéo', video: 'Leçon vidéo',
  direct: 'Cours en direct', document:'Document', bibliotheque: 'Bibliothèque numérique', particuliers: 'Cours particuliers',
  insertion: 'Insertion professionnelle', horsligne: 'Mes cours hors connexion', tarifs: 'Formules et tarifs',
  apropos: 'À propos', contact: 'Contact', faq: 'Questions fréquentes', legal: 'Mentions légales',
  connexion: 'Se connecter', inscription: 'Créer un compte', espace: 'Mon espace', formateur: 'Espace formateur',
  admin: 'Administration', recherche: 'Recherche',
} as const;

export type PageName = keyof typeof pageTitles;
export type Params = Record<string, unknown>;
export type Destination = { view: PageName; sel: Params };
export type Navigator = { go: (view: PageName, sel?: Params) => void };
export type MenuItem = readonly [string, PageName];
export const privatePages: PageName[] = ['espace', 'admin', 'formateur', 'horsligne', 'connexion', 'inscription', 'classe', 'lecon', 'document', 'annale', 'video'];

const fields: Partial<Record<PageName, string[]>> = {
  espace:['tab'], cours: ['cycle'], classe: ['cycle','classe','serie','subject','path'], lecon:['id'], document:['id'], video:['id'],
  bibliotheque:['subject','type','training'], annales: ['exam'], annale: ['paper'],
  formations: ['domain'], formation: ['training'], 'concours-detail': ['concours'], universite: ['university'],
  recherche: ['q'], preparation: ['exam'],
};

export function isPage(value: unknown): value is PageName {
  return typeof value === 'string' && Object.hasOwn(pageTitles, value);
}

/* Les sélections privées et les objets de travail ne vont pas dans l'URL. */
export function pageUrl(view: PageName, sel: Params = {}): string {
  if (view === 'accueil') return '/';
  const params = new URLSearchParams({ page: view });
  for (const key of fields[view] ?? []) {
    const value = sel[key];
    if (typeof value === 'string' && value) params.set(key, value);
  }
  if (view === 'video' && sel.video) params.set('id', String((sel.video as { id: string }).id));
  return `/?${params}`;
}

export function destination(params: URLSearchParams): Destination {
  const name = params.get('page');
  if (!isPage(name)) return {view: 'accueil', sel: {}};
  const sel: Params = {};
  for (const key of fields[name] ?? []) {
    const value = params.get(key);
    if (value) sel[key] = value.slice(0, 384);
  }
  if (name === 'video' && !sel.id && params.has('video')) sel.id=params.get('video');
  return {view: name, sel};
}
