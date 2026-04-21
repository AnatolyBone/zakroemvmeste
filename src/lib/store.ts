import { Application, Story, Sponsor, StoryUpdate } from '../types';

const STORAGE_KEYS = {
  APPLICATIONS: 'dp_applications',
  STORIES: 'dp_stories',
  SPONSORS: 'dp_sponsors',
  ADMIN_AUTH: 'dp_admin_auth',
};

// Default seed data
const defaultStories: Story[] = [
  {
    id: 'story-1',
    slug: 'marina-ivanova-2026',
    name: 'Марина Иванова',
    city: 'Нижний Новгород',
    photoUrl: '',
    totalAmount: 180000,
    collected: 134500,
    cardDetails: '4276 **** **** 7823 (Сбербанк)',
    sbpDetails: '+7 (900) 123-45-67 (Сбербанк)',
    status: 'ACTIVE',
    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    description: 'Марина — мама двоих детей, потеряла работу в 2024 году после сокращения на производстве. Кредит брала на лечение старшего сына. Просрочила платежи, банк начислил штрафы. Сейчас долг составляет 180 000 ₽. Без погашения — угроза исполнительного производства и ареста счёта. История проверена редакцией.',
    updates: [
      {
        id: 'upd-1',
        storyId: 'story-1',
        content: 'За первые 3 дня собрали 45 000 ₽! Марина благодарит каждого, кто помог. Продолжаем!',
        createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 'upd-2',
        storyId: 'story-1',
        content: 'Перешли отметку в 100 000 ₽. Банк готов принять частичное погашение. До цели осталось 45 500 ₽!',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      },
    ],
  },
  {
    id: 'story-2',
    slug: 'aleksei-sorokin-2025',
    name: 'Алексей Сорокин',
    city: 'Казань',
    photoUrl: '',
    totalAmount: 95000,
    collected: 95000,
    cardDetails: '4276 **** **** 3312 (Тинькофф)',
    sbpDetails: '',
    status: 'FINISHED',
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    description: 'Алексей — водитель такси, попал в аварию, машина списана, кредит остался. Благодаря вашей помощи долг закрыт полностью!',
    updates: [
      {
        id: 'upd-3',
        storyId: 'story-2',
        content: 'ЗАКРЫТО! Все 95 000 ₽ собраны. Банк получил платёж. Алексей прислал документы о закрытии долга. Огромное спасибо всем участникам!',
        createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
      },
    ],
  },
  {
    id: 'story-3',
    slug: 'elena-kozlova-2025',
    name: 'Елена Козлова',
    city: 'Саратов',
    photoUrl: '',
    totalAmount: 230000,
    collected: 230000,
    cardDetails: '4276 **** **** 9901 (ВТБ)',
    sbpDetails: '',
    status: 'FINISHED',
    createdAt: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString(),
    description: 'Елена — учительница начальных классов. Долг образовался после болезни и операции. Теперь свободна от долгов и вернулась к работе.',
    updates: [],
  },
];

const defaultApplications: Application[] = [
  {
    id: 'app-1',
    name: 'Дмитрий Павлов',
    age: 34,
    city: 'Воронеж',
    contactTg: '@dmitry_pavlov',
    contactEmail: '',
    contactPhone: '',
    debtType: 'Потребительский кредит',
    debtAmount: 145000,
    bank: 'Сбербанк',
    story: 'Брал кредит на ремонт квартиры. После потери работы не смог платить. Просрочка 8 месяцев, штрафы накапливаются. Ищу помощи у неравнодушных людей.',
    status: 'NEW',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    consentPD: true,
    consentPublish: true,
  },
  {
    id: 'app-2',
    name: 'Ольга Семёнова',
    age: 41,
    city: 'Екатеринбург',
    contactTg: '',
    contactEmail: 'olga.s@mail.ru',
    contactPhone: '+7 912 345-67-89',
    debtType: 'Микрозайм',
    debtAmount: 67000,
    bank: 'МФО «Быстроденьги»',
    story: 'Взяла микрозайм на лечение мамы. Проценты выросли в 3 раза. Не могу выбраться. Одна воспитываю ребёнка. Прошу помочь закрыть этот долг и начать жить нормально.',
    status: 'REVIEW',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    consentPD: true,
    consentPublish: true,
  },
];

const defaultSponsors: Sponsor[] = [
  {
    id: 'sp-1',
    name: 'ФинансСовет',
    logoUrl: '',
    link: 'https://example.com',
    active: true,
  },
];

function initStorage() {
  if (!localStorage.getItem(STORAGE_KEYS.APPLICATIONS)) {
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(defaultApplications));
  }
  if (!localStorage.getItem(STORAGE_KEYS.STORIES)) {
    localStorage.setItem(STORAGE_KEYS.STORIES, JSON.stringify(defaultStories));
  }
  if (!localStorage.getItem(STORAGE_KEYS.SPONSORS)) {
    localStorage.setItem(STORAGE_KEYS.SPONSORS, JSON.stringify(defaultSponsors));
  }
}

initStorage();

// Applications
export function getApplications(): Application[] {
  const raw = localStorage.getItem(STORAGE_KEYS.APPLICATIONS);
  return raw ? JSON.parse(raw) : [];
}

export function saveApplication(app: Application): void {
  const apps = getApplications();
  apps.push(app);
  localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(apps));
}

export function updateApplicationStatus(id: string, status: Application['status']): void {
  const apps = getApplications();
  const idx = apps.findIndex(a => a.id === id);
  if (idx !== -1) {
    apps[idx].status = status;
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(apps));
  }
}

// Stories
export function getStories(): Story[] {
  const raw = localStorage.getItem(STORAGE_KEYS.STORIES);
  return raw ? JSON.parse(raw) : [];
}

export function getStoryBySlug(slug: string): Story | undefined {
  return getStories().find(s => s.slug === slug);
}

export function saveStory(story: Story): void {
  const stories = getStories();
  stories.push(story);
  localStorage.setItem(STORAGE_KEYS.STORIES, JSON.stringify(stories));
}

export function updateStory(id: string, updates: Partial<Story>): void {
  const stories = getStories();
  const idx = stories.findIndex(s => s.id === id);
  if (idx !== -1) {
    stories[idx] = { ...stories[idx], ...updates };
    localStorage.setItem(STORAGE_KEYS.STORIES, JSON.stringify(stories));
  }
}

export function addStoryUpdate(storyId: string, content: string): void {
  const stories = getStories();
  const idx = stories.findIndex(s => s.id === storyId);
  if (idx !== -1) {
    const update: StoryUpdate = {
      id: 'upd-' + Date.now(),
      storyId,
      content,
      createdAt: new Date().toISOString(),
    };
    stories[idx].updates = [...(stories[idx].updates || []), update];
    localStorage.setItem(STORAGE_KEYS.STORIES, JSON.stringify(stories));
  }
}

// Sponsors
export function getSponsors(): Sponsor[] {
  const raw = localStorage.getItem(STORAGE_KEYS.SPONSORS);
  return raw ? JSON.parse(raw) : [];
}

export function saveSponsor(sponsor: Sponsor): void {
  const sponsors = getSponsors();
  sponsors.push(sponsor);
  localStorage.setItem(STORAGE_KEYS.SPONSORS, JSON.stringify(sponsors));
}

export function updateSponsor(id: string, updates: Partial<Sponsor>): void {
  const sponsors = getSponsors();
  const idx = sponsors.findIndex(s => s.id === id);
  if (idx !== -1) {
    sponsors[idx] = { ...sponsors[idx], ...updates };
    localStorage.setItem(STORAGE_KEYS.SPONSORS, JSON.stringify(sponsors));
  }
}

export function deleteSponsor(id: string): void {
  const sponsors = getSponsors().filter(s => s.id !== id);
  localStorage.setItem(STORAGE_KEYS.SPONSORS, JSON.stringify(sponsors));
}

// Admin auth
export function adminLogin(password: string): boolean {
  const adminPass = 'admin123'; // In production: use env variable
  if (password === adminPass) {
    sessionStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, 'true');
    return true;
  }
  return false;
}

export function adminLogout(): void {
  sessionStorage.removeItem(STORAGE_KEYS.ADMIN_AUTH);
}

export function isAdminAuthenticated(): boolean {
  return sessionStorage.getItem(STORAGE_KEYS.ADMIN_AUTH) === 'true';
}

// Rate limiting for form submissions
const RATE_LIMIT_KEY = 'dp_rate_limit';
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour
const RATE_LIMIT_MAX = 3;

export function checkRateLimit(): boolean {
  const raw = localStorage.getItem(RATE_LIMIT_KEY);
  const now = Date.now();
  
  if (!raw) {
    localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify({ count: 1, windowStart: now }));
    return true;
  }
  
  const data = JSON.parse(raw);
  
  if (now - data.windowStart > RATE_LIMIT_WINDOW) {
    localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify({ count: 1, windowStart: now }));
    return true;
  }
  
  if (data.count >= RATE_LIMIT_MAX) {
    return false;
  }
  
  data.count += 1;
  localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(data));
  return true;
}

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
}

export function generateSlug(name: string): string {
  const translitMap: Record<string, string> = {
    'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ё': 'yo',
    'ж': 'zh', 'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm',
    'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u',
    'ф': 'f', 'х': 'kh', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'shch',
    'ъ': '', 'ы': 'y', 'ь': '', 'э': 'e', 'ю': 'yu', 'я': 'ya',
  };
  
  const year = new Date().getFullYear();
  const slug = name
    .toLowerCase()
    .split('')
    .map(c => translitMap[c] ?? c)
    .join('')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  
  return `${slug}-${year}`;
}
