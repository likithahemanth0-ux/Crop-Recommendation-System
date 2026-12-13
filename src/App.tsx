/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  BookOpen,
  History,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Sprout,
  User,
  X,
} from 'lucide-react';
import { AuthView } from './components/AuthView';
import { CropDatabaseView } from './components/CropDatabaseView';
import { DashboardView } from './components/DashboardView';
import { FirebaseGuideView } from './components/FirebaseGuideView';
import { HistoryView } from './components/HistoryView';
import { HomeView } from './components/HomeView';
import { LanguageToggle } from './components/LanguageToggle';
import { ProfileView } from './components/ProfileView';
import { RecommenderView } from './components/RecommenderView';
import { ReportView } from './components/ReportView';
import { getDistrictLabel } from './data/locations';
import { UI_TEXT } from './data/translations';
import {
  AppView,
  FarmerProfile,
  Language,
  RecommendationRecord,
} from './types';
import {
  deleteRecommendationRecord,
  getActiveFarmer,
  getFarmerHistory,
  getStoredLanguage,
  logoutFarmer,
  saveRecommendationRecord,
  saveStoredLanguage,
  updateFarmerProfile,
} from './utils/storage';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => getStoredLanguage());
  const [farmer, setFarmer] = useState<FarmerProfile | null>(() => getActiveFarmer());
  const [view, setView] = useState<AppView>(() => (getActiveFarmer() ? 'dashboard' : 'home'));
  const [history, setHistory] = useState<RecommendationRecord[]>([]);
  const [activeReport, setActiveReport] = useState<RecommendationRecord | null>(null);
  const [reportReturnView, setReportReturnView] = useState<AppView>('history');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sync HTML lang attribute for Kannada font shaping & accessibility
  useEffect(() => {
    document.documentElement.lang = language === 'kn' ? 'kn' : 'en';
  }, [language]);

  // Load isolated recommendation history for active farmer
  useEffect(() => {
    if (farmer) {
      setHistory(getFarmerHistory(farmer.id));
    } else {
      setHistory([]);
    }
  }, [farmer]);

  function handleLanguageChange(nextLang: Language) {
    setLanguage(nextLang);
    saveStoredLanguage(nextLang);
    if (farmer) {
      const updated = updateFarmerProfile(farmer.id, { language: nextLang });
      if (updated) {
        setFarmer(updated);
      }
    }
  }

  function handleNavigate(nextView: AppView) {
    setMobileMenuOpen(false);
    // Protect private farmer views
    if ((nextView === 'dashboard' || nextView === 'history' || nextView === 'profile') && !farmer) {
      setView('login');
      return;
    }
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function handleAuthenticated(profile: FarmerProfile) {
    setFarmer(profile);
    setLanguage(profile.language);
    saveStoredLanguage(profile.language);
    setHistory(getFarmerHistory(profile.id));
    setView('dashboard');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function handleLogout() {
    logoutFarmer();
    setFarmer(null);
    setHistory([]);
    setActiveReport(null);
    setMobileMenuOpen(false);
    setView('home');
  }

  function handleSaveRecord(record: RecommendationRecord) {
    if (!farmer) return;
    saveRecommendationRecord(record);
    setHistory(getFarmerHistory(farmer.id));
  }

  function handleDeleteRecord(recordId: string) {
    if (!farmer) return;
    deleteRecommendationRecord(farmer.id, recordId);
    setHistory(getFarmerHistory(farmer.id));
    if (activeReport?.id === recordId) {
      setActiveReport(null);
    }
  }

  function handleOpenReport(record: RecommendationRecord, returnTo?: AppView) {
    setReportReturnView(returnTo ?? view);
    setActiveReport(record);
    setView('report');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function handleUpdateProfile(
    patch: Partial<Pick<FarmerProfile, 'name' | 'district' | 'state' | 'language'>>,
  ) {
    if (!farmer) return;
    const updated = updateFarmerProfile(farmer.id, patch);
    if (updated) {
      setFarmer(updated);
      if (patch.language) {
        setLanguage(patch.language);
      }
    }
  }

  // Standalone full-bleed views
  if (view === 'home') {
    return (
      <HomeView
        language={language}
        onLanguageChange={handleLanguageChange}
        onNavigate={handleNavigate}
        farmer={farmer}
      />
    );
  }

  if (view === 'login' || view === 'register') {
    return (
      <AuthView
        mode={view}
        language={language}
        onLanguageChange={handleLanguageChange}
        onNavigate={handleNavigate}
        onAuthenticated={handleAuthenticated}
      />
    );
  }

  // Workspace shell with Sidebar Navigation
  const navItems: {
    id: AppView;
    label: string;
    icon: typeof Home;
    requiresAuth?: boolean;
  }[] = [
    { id: 'home', label: UI_TEXT.nav.home[language], icon: Home },
    ...(farmer
      ? [{ id: 'dashboard' as AppView, label: UI_TEXT.nav.dashboard[language], icon: LayoutDashboard, requiresAuth: true }]
      : []),
    { id: 'recommend', label: UI_TEXT.nav.recommend[language], icon: Sprout },
    { id: 'crops', label: UI_TEXT.nav.crops[language], icon: BookOpen },
    ...(farmer
      ? [
          { id: 'history' as AppView, label: UI_TEXT.nav.history[language], icon: History, requiresAuth: true },
          { id: 'profile' as AppView, label: UI_TEXT.nav.profile[language], icon: User, requiresAuth: true },
        ]
      : []),
    { id: 'firebase-guide', label: UI_TEXT.nav.firebaseGuide[language], icon: Settings },
  ];

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="border-b border-[#DDE2DA] px-5 py-4">
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="text-left cursor-pointer"
          >
            <div className="text-base font-bold tracking-tight text-[#143D25]">
              {UI_TEXT.brandTitle[language]}
            </div>
            <div className="mt-0.5 text-[11px] text-[#5C6F62]">
              {language === 'en' ? 'ಸ್ಮಾರ್ಟ್ ಬೆಳೆ ಶಿಫಾರಸು' : 'Smart Crop Advisory'}
            </div>
          </button>
        </div>

        <nav className="mt-3 px-3 space-y-1" aria-label="Sidebar navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              view === item.id || (view === 'report' && item.id === reportReturnView);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#E5F1E8] text-[#143D25] font-semibold'
                    : 'text-[#3D5044] hover:bg-[#F3F6F2] hover:text-[#143D25]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-[#DDE2DA] p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-[#5C6F62]">
            {language === 'en' ? 'Language' : 'ಭಾಷೆ'}
          </span>
          <LanguageToggle language={language} onChange={handleLanguageChange} compact />
        </div>

        {farmer ? (
          <div className="space-y-2 border-t border-[#ECEFE9] pt-3">
            <div className="px-1">
              <div className="truncate text-xs font-semibold text-[#17281E]">
                {farmer.name}
              </div>
              <div className="truncate text-[11px] text-[#5C6F62]">
                {getDistrictLabel(farmer.district, language)}
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center justify-center gap-2 rounded-md border border-[#CFD7CE] px-3 py-2 text-xs font-semibold text-[#3D5044] hover:bg-[#FDF3F2] hover:border-[#E2C2BE] hover:text-[#8F281E] transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              {UI_TEXT.nav.logout[language]}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2 border-t border-[#ECEFE9] pt-3">
            <button
              type="button"
              onClick={() => handleNavigate('login')}
              className="rounded-md border border-[#CFD7CE] px-2.5 py-2 text-xs font-semibold text-[#17281E] hover:bg-[#F2F5F0] cursor-pointer"
            >
              {UI_TEXT.nav.login[language]}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('register')}
              className="rounded-md bg-[#16522F] px-2.5 py-2 text-xs font-semibold text-white hover:bg-[#143D25] cursor-pointer"
            >
              {UI_TEXT.nav.register[language]}
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#FAF8F3] text-[#17281E]">
      {/* Desktop Sidebar */}
      <aside className="no-print hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-64 lg:flex-col border-r border-[#DDE2DA] bg-white">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-black/45"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 flex w-72 max-w-[82vw] flex-col bg-white shadow-xl">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="absolute right-3 top-3.5 rounded-md p-1.5 text-[#4B5D52] hover:bg-[#F2F5F0] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col lg:pl-64 print-container">
        {/* Mobile Top Bar */}
        <header className="no-print sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-[#DDE2DA] bg-white px-4 py-3 lg:hidden">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-md p-1.5 text-[#17281E] hover:bg-[#F2F5F0] cursor-pointer shrink-0"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="truncate text-sm font-bold text-[#143D25]">
              {UI_TEXT.brandTitle[language]}
            </span>
          </div>
          <LanguageToggle language={language} onChange={handleLanguageChange} compact />
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-10 print-container">
          {view === 'dashboard' && farmer && (
            <DashboardView
              farmer={farmer}
              history={history}
              language={language}
              onNavigate={handleNavigate}
              onOpenReport={(rec) => handleOpenReport(rec, 'dashboard')}
            />
          )}

          {view === 'recommend' && (
            <RecommenderView
              farmer={farmer}
              language={language}
              onSaveRecord={handleSaveRecord}
              onOpenReport={(rec) => handleOpenReport(rec, 'recommend')}
              onRequestLogin={() => handleNavigate('login')}
            />
          )}

          {view === 'crops' && <CropDatabaseView language={language} />}

          {view === 'history' && farmer && (
            <HistoryView
              history={history}
              language={language}
              onOpenReport={(rec) => handleOpenReport(rec, 'history')}
              onDelete={handleDeleteRecord}
              onStartNew={() => handleNavigate('recommend')}
            />
          )}

          {view === 'report' && activeReport && (
            <ReportView
              record={activeReport}
              language={language}
              onBack={() => handleNavigate(reportReturnView)}
            />
          )}

          {view === 'profile' && farmer && (
            <ProfileView
              farmer={farmer}
              language={language}
              onUpdate={handleUpdateProfile}
            />
          )}

          {view === 'firebase-guide' && <FirebaseGuideView language={language} />}
        </main>
      </div>
    </div>
  );
}
