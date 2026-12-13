import { UI_TEXT } from '../data/translations';
import { Language } from '../types';

interface FirebaseGuideViewProps {
  language: Language;
}

const FIRESTORE_RULES_SNIPPET = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isSignedIn() {
      return request.auth != null;
    }

    function isOwner(farmerId) {
      return isSignedIn() && request.auth.uid == farmerId;
    }

    // Farmer profiles: strictly private per farmer
    match /farmers/{farmerId} {
      allow read, create, update: if isOwner(farmerId);
      allow delete: if false;
    }

    // Crop reference database: read-only for signed-in & public users
    match /crops/{cropId} {
      allow read: if true;
      allow write: if false; // Manage via Firebase Console or Admin SDK
    }

    // Recommendation records & history: each farmer accesses only their own
    match /recommendations/{recId} {
      allow read, delete: if isSignedIn()
        && resource.data.farmerId == request.auth.uid;
      allow create: if isSignedIn()
        && request.resource.data.farmerId == request.auth.uid;
      allow update: if false;
    }

    match /farmers/{farmerId}/history/{historyId} {
      allow read, create, delete: if isOwner(farmerId);
      allow update: if false;
    }
  }
}`;

export function FirebaseGuideView({ language }: FirebaseGuideViewProps) {
  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#143D25] sm:text-3xl">
          {UI_TEXT.guide.title[language]}
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-[#4B5D52]">
          {UI_TEXT.guide.subtitle[language]}
        </p>
      </div>

      <section className="rounded-xl border border-[#DDE2DA] bg-white p-6 space-y-4">
        <h2 className="text-base font-semibold text-[#143D25]">
          {language === 'en' ? '1. Create a Firebase Project' : '1. ಫೈರ್‌ಬೇಸ್ ಪ್ರಾಜೆಕ್ಟ್ ರಚಿಸಿ'}
        </h2>
        <ol className="list-decimal pl-5 text-sm leading-relaxed text-[#3B4F43] space-y-2">
          <li>
            {language === 'en'
              ? 'Open the Firebase Console and create a new project named Smart Crop Recommendation.'
              : 'Firebase Console ತೆರೆದು "Smart Crop Recommendation" ಎಂಬ ಹೊಸ ಪ್ರಾಜೆಕ್ಟ್ ರಚಿಸಿ.'}
          </li>
          <li>
            {language === 'en'
              ? 'Enable Authentication → Sign-in method → Email/Password (and optionally Google).'
              : 'Authentication ವಿಭಾಗದಲ್ಲಿ Email/Password ಸೈನ್-ಇನ್ ವಿಧಾನವನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ.'}
          </li>
          <li>
            {language === 'en'
              ? 'Create a Cloud Firestore database in production mode in a nearby region (such as asia-south1 Mumbai).'
              : 'Cloud Firestore ಡೇಟಾಬೇಸ್ ಅನ್ನು production mode ನಲ್ಲಿ ರಚಿಸಿ (ಉದಾ: asia-south1).'}
          </li>
          <li>
            {language === 'en'
              ? 'Register a Web App inside Project Settings and install the SDK with: npm install firebase.'
              : 'Project Settings ನಲ್ಲಿ ವೆಬ್ ಅಪ್ಲಿಕೇಶನ್ ಸೇರಿಸಿ, npm install firebase ರನ್ ಮಾಡಿ.'}
          </li>
        </ol>
      </section>

      <section className="rounded-xl border border-[#DDE2DA] bg-white p-6 space-y-4">
        <h2 className="text-base font-semibold text-[#143D25]">
          {language === 'en' ? '2. Recommended Firestore Collections' : '2. ಶಿಫಾರಸು ಮಾಡಲಾದ Firestore ಕಲೆಕ್ಷನ್‌ಗಳು'}
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#DDE2DA] bg-[#FAF8F3] text-[#4B5D52]">
              <tr>
                <th className="py-2.5 px-3 font-semibold">Collection Path</th>
                <th className="py-2.5 px-3 font-semibold">Key Fields</th>
                <th className="py-2.5 px-3 font-semibold">Access Policy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEFE9] text-[#2F4136]">
              <tr>
                <td className="py-2.5 px-3 font-mono">farmers/{'{farmerId}'}</td>
                <td className="py-2.5 px-3">name, email, district, state, language, createdAt</td>
                <td className="py-2.5 px-3">Owner read/write only</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-mono">crops/{'{cropId}'}</td>
                <td className="py-2.5 px-3">name (en/kn), scientificName, primarySoils, phMin/Max, tempMin/Max, rainfallMin/Max, waterRequirement, seasons</td>
                <td className="py-2.5 px-3">Public read, admin write</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-mono">recommendations/{'{recId}'}</td>
                <td className="py-2.5 px-3">farmerId, input, results, warnings, createdAt</td>
                <td className="py-2.5 px-3">Owner read/create/delete only</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-mono">farmers/{'{farmerId}'}/history/{'{id}'}</td>
                <td className="py-2.5 px-3">recommendationId, topCrop, score, season, createdAt</td>
                <td className="py-2.5 px-3">Owner read/create/delete only</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-xl border border-[#DDE2DA] bg-white p-6 space-y-3">
        <h2 className="text-base font-semibold text-[#143D25]">
          {language === 'en' ? '3. Firestore Security Rules' : '3. Firestore ಭದ್ರತಾ ನಿಯಮಗಳು (Security Rules)'}
        </h2>
        <pre className="overflow-x-auto rounded-lg border border-[#D4DCD1] bg-[#F5F7F4] p-4 font-mono text-xs leading-relaxed text-[#17281E]">
          {FIRESTORE_RULES_SNIPPET}
        </pre>
      </section>

      <section className="rounded-xl border border-[#E4DDD0] bg-[#FDFCF9] p-5 text-xs leading-relaxed text-[#4B5D52]">
        <strong className="text-[#17281E]">
          {language === 'en' ? 'Current Runtime Mode: ' : 'ಪ್ರಸ್ತುತ ಮೋಡ್: '}
        </strong>
        {language === 'en'
          ? 'Because cloud Firebase setup was declined during initialization, this application safely persists farmer profiles (with SHA-256 salted password hashes) and recommendation history in browser localStorage. Every farmer account sees strictly its own records.'
          : 'ಫೈರ್‌ಬೇಸ್ ಸೆಟಪ್ ಬಿಟ್ಟುಬಿಟ್ಟಿರುವುದರಿಂದ ಈ ಅಪ್ಲಿಕೇಶನ್ ರೈತರ ಖಾತೆಗಳು ಮತ್ತು ಶಿಫಾರಸು ಇತಿಹಾಸವನ್ನು ಬ್ರೌಸರ್ localStorage ನಲ್ಲಿ ಪ್ರತ್ಯೇಕವಾಗಿ ಉಳಿಸುತ್ತದೆ.'}
      </section>
    </div>
  );
}
