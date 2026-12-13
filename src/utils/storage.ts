import {
  FarmerProfile,
  Language,
  RecommendationRecord,
  StoredAccount,
} from '../types';

const STORAGE_KEYS = {
  accounts: 'scrs_accounts_v1',
  sessionUserId: 'scrs_session_uid_v1',
  history: 'scrs_history_v1',
  language: 'scrs_language_v1',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function getStoredLanguage(): Language {
  const val = safeRead<string>(STORAGE_KEYS.language, 'en');
  return val === 'kn' ? 'kn' : 'en';
}

export function saveStoredLanguage(lang: Language): void {
  safeWrite(STORAGE_KEYS.language, lang);
}

function generateSalt(): string {
  const bytes = new Uint8Array(16);
  if (window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function hashPassword(password: string, salt: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(`${salt}:${password}`);
  if (window.crypto?.subtle?.digest) {
    const digest = await window.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback deterministic hash only if Web Crypto is unavailable
  let h = 2166136261;
  const text = `${salt}:${password}`;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
}

function getAllAccounts(): StoredAccount[] {
  return safeRead<StoredAccount[]>(STORAGE_KEYS.accounts, []);
}

function saveAllAccounts(accounts: StoredAccount[]): void {
  safeWrite(STORAGE_KEYS.accounts, accounts);
}

export async function registerFarmer(params: {
  name: string;
  email: string;
  password: string;
  district: string;
  state: string;
  language: Language;
}): Promise<{ ok: true; profile: FarmerProfile } | { ok: false; error: 'email_exists' | 'invalid' }> {
  const normalizedEmail = params.email.trim().toLowerCase();
  if (!params.name.trim() || !normalizedEmail || params.password.length < 6) {
    return { ok: false, error: 'invalid' };
  }

  const accounts = getAllAccounts();
  if (accounts.some((a) => a.profile.email.toLowerCase() === normalizedEmail)) {
    return { ok: false, error: 'email_exists' };
  }

  const salt = generateSalt();
  const passwordHash = await hashPassword(params.password, salt);
  const now = new Date().toISOString();
  const profile: FarmerProfile = {
    id: `farmer_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    name: params.name.trim(),
    email: normalizedEmail,
    district: params.district,
    state: params.state,
    language: params.language,
    createdAt: now,
    updatedAt: now,
  };

  accounts.push({ profile, passwordSalt: salt, passwordHash });
  saveAllAccounts(accounts);
  safeWrite(STORAGE_KEYS.sessionUserId, profile.id);
  saveStoredLanguage(profile.language);

  return { ok: true, profile };
}

export async function loginFarmer(
  email: string,
  password: string,
): Promise<{ ok: true; profile: FarmerProfile } | { ok: false; error: 'invalid_credentials' }> {
  const normalizedEmail = email.trim().toLowerCase();
  const accounts = getAllAccounts();
  const account = accounts.find((a) => a.profile.email.toLowerCase() === normalizedEmail);
  if (!account) {
    return { ok: false, error: 'invalid_credentials' };
  }

  const candidateHash = await hashPassword(password, account.passwordSalt);
  if (candidateHash !== account.passwordHash) {
    return { ok: false, error: 'invalid_credentials' };
  }

  safeWrite(STORAGE_KEYS.sessionUserId, account.profile.id);
  saveStoredLanguage(account.profile.language);
  return { ok: true, profile: account.profile };
}

export function getActiveFarmer(): FarmerProfile | null {
  const uid = safeRead<string | null>(STORAGE_KEYS.sessionUserId, null);
  if (!uid) return null;
  const accounts = getAllAccounts();
  const account = accounts.find((a) => a.profile.id === uid);
  return account ? account.profile : null;
}

export function logoutFarmer(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEYS.sessionUserId);
  } catch {
    // Ignore errors
  }
}

export function updateFarmerProfile(
  farmerId: string,
  patch: Partial<Pick<FarmerProfile, 'name' | 'district' | 'state' | 'language'>>,
): FarmerProfile | null {
  const accounts = getAllAccounts();
  const idx = accounts.findIndex((a) => a.profile.id === farmerId);
  if (idx === -1) return null;

  const updated: FarmerProfile = {
    ...accounts[idx].profile,
    ...patch,
    updatedAt: new Date().toISOString(),
  };

  accounts[idx] = { ...accounts[idx], profile: updated };
  saveAllAccounts(accounts);
  if (patch.language) {
    saveStoredLanguage(patch.language);
  }
  return updated;
}

function getAllHistory(): RecommendationRecord[] {
  return safeRead<RecommendationRecord[]>(STORAGE_KEYS.history, []);
}

export function getFarmerHistory(farmerId: string): RecommendationRecord[] {
  return getAllHistory()
    .filter((rec) => rec.farmerId === farmerId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function saveRecommendationRecord(record: RecommendationRecord): void {
  const all = getAllHistory();
  all.unshift(record);
  safeWrite(STORAGE_KEYS.history, all);
}

export function deleteRecommendationRecord(farmerId: string, recordId: string): void {
  const filtered = getAllHistory().filter(
    (rec) => !(rec.id === recordId && rec.farmerId === farmerId),
  );
  safeWrite(STORAGE_KEYS.history, filtered);
}

export function formatShortDate(iso: string, lang: Language): string {
  try {
    const date = new Date(iso);
    return date.toLocaleDateString(lang === 'kn' ? 'kn-IN' : 'en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return iso.slice(0, 10);
  }
}
