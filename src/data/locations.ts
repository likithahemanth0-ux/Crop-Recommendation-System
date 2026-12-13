import { BilingualText } from '../types';

export interface DistrictOption {
  value: string;
  label: BilingualText;
  zone: BilingualText;
}

export const KARNATAKA_DISTRICTS: DistrictOption[] = [
  { value: 'Bagalkot', label: { en: 'Bagalkot', kn: 'ಬಾಗಲಕೋಟೆ' }, zone: { en: 'Northern Dry Zone', kn: 'ಉತ್ತರ ಒಣ ವಲಯ' } },
  { value: 'Ballari', label: { en: 'Ballari', kn: 'ಬಳ್ಳಾರಿ' }, zone: { en: 'Northern Dry Zone', kn: 'ಉತ್ತರ ಒಣ ವಲಯ' } },
  { value: 'Belagavi', label: { en: 'Belagavi', kn: 'ಬೆಳಗಾವಿ' }, zone: { en: 'Northern Transition Zone', kn: 'ಉತ್ತರ ಪರಿವರ್ತನಾ ವಲಯ' } },
  { value: 'Bengaluru Rural', label: { en: 'Bengaluru Rural', kn: 'ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ' }, zone: { en: 'Eastern Dry Zone', kn: 'ಪೂರ್ವ ಒಣ ವಲಯ' } },
  { value: 'Bengaluru Urban', label: { en: 'Bengaluru Urban', kn: 'ಬೆಂಗಳೂರು ನಗರ' }, zone: { en: 'Eastern Dry Zone', kn: 'ಪೂರ್ವ ಒಣ ವಲಯ' } },
  { value: 'Bidar', label: { en: 'Bidar', kn: 'ಬೀದರ್' }, zone: { en: 'North Eastern Transition', kn: 'ಈಶಾನ್ಯ ಪರಿವರ್ತನಾ ವಲಯ' } },
  { value: 'Chamarajanagar', label: { en: 'Chamarajanagar', kn: 'ಚಾಮರಾಜನಗರ' }, zone: { en: 'Southern Dry Zone', kn: 'ದಕ್ಷಿಣ ಒಣ ವಲಯ' } },
  { value: 'Chikkaballapur', label: { en: 'Chikkaballapur', kn: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ' }, zone: { en: 'Eastern Dry Zone', kn: 'ಪೂರ್ವ ಒಣ ವಲಯ' } },
  { value: 'Chikkamagaluru', label: { en: 'Chikkamagaluru', kn: 'ಚಿಕ್ಕಮಗಳೂರು' }, zone: { en: 'Hilly Zone', kn: 'ಮಲೆನಾಡು ವಲಯ' } },
  { value: 'Chitradurga', label: { en: 'Chitradurga', kn: 'ಚಿತ್ರದುರ್ಗ' }, zone: { en: 'Central Dry Zone', kn: 'ಮಧ್ಯ ಒಣ ವಲಯ' } },
  { value: 'Dakshina Kannada', label: { en: 'Dakshina Kannada', kn: 'ದಕ್ಷಿಣ ಕನ್ನಡ' }, zone: { en: 'Coastal Zone', kn: 'ಕರಾವಳಿ ವಲಯ' } },
  { value: 'Davanagere', label: { en: 'Davanagere', kn: 'ದಾವಣಗೆರೆ' }, zone: { en: 'Central Dry Zone', kn: 'ಮಧ್ಯ ಒಣ ವಲಯ' } },
  { value: 'Dharwad', label: { en: 'Dharwad', kn: 'ಧಾರವಾಡ' }, zone: { en: 'Northern Transition Zone', kn: 'ಉತ್ತರ ಪರಿವರ್ತನಾ ವಲಯ' } },
  { value: 'Gadag', label: { en: 'Gadag', kn: 'ಗದಗ' }, zone: { en: 'Northern Dry Zone', kn: 'ಉತ್ತರ ಒಣ ವಲಯ' } },
  { value: 'Hassan', label: { en: 'Hassan', kn: 'ಹಾಸನ' }, zone: { en: 'Southern Transition Zone', kn: 'ದಕ್ಷಿಣ ಪರಿವರ್ತನಾ ವಲಯ' } },
  { value: 'Haveri', label: { en: 'Haveri', kn: 'ಹಾವೇರಿ' }, zone: { en: 'Northern Transition Zone', kn: 'ಉತ್ತರ ಪರಿವರ್ತನಾ ವಲಯ' } },
  { value: 'Kalaburagi', label: { en: 'Kalaburagi', kn: 'ಕಲಬುರಗಿ' }, zone: { en: 'North Eastern Dry Zone', kn: 'ಈಶಾನ್ಯ ಒಣ ವಲಯ' } },
  { value: 'Kodagu', label: { en: 'Kodagu', kn: 'ಕೊಡಗು' }, zone: { en: 'Hilly Zone', kn: 'ಮಲೆನಾಡು ವಲಯ' } },
  { value: 'Kolar', label: { en: 'Kolar', kn: 'ಕೋಲಾರ' }, zone: { en: 'Eastern Dry Zone', kn: 'ಪೂರ್ವ ಒಣ ವಲಯ' } },
  { value: 'Koppal', label: { en: 'Koppal', kn: 'ಕೊಪ್ಪಳ' }, zone: { en: 'Northern Dry Zone', kn: 'ಉತ್ತರ ಒಣ ವಲಯ' } },
  { value: 'Mandya', label: { en: 'Mandya', kn: 'ಮಂಡ್ಯ' }, zone: { en: 'Southern Dry Zone', kn: 'ದಕ್ಷಿಣ ಒಣ ವಲಯ' } },
  { value: 'Mysuru', label: { en: 'Mysuru', kn: 'ಮೈಸೂರು' }, zone: { en: 'Southern Transition Zone', kn: 'ದಕ್ಷಿಣ ಪರಿವರ್ತನಾ ವಲಯ' } },
  { value: 'Raichur', label: { en: 'Raichur', kn: 'ರಾಯಚೂರು' }, zone: { en: 'North Eastern Dry Zone', kn: 'ಈಶಾನ್ಯ ಒಣ ವಲಯ' } },
  { value: 'Ramanagara', label: { en: 'Ramanagara', kn: 'ರಾಮನಗರ' }, zone: { en: 'Eastern Dry Zone', kn: 'ಪೂರ್ವ ಒಣ ವಲಯ' } },
  { value: 'Shivamogga', label: { en: 'Shivamogga', kn: 'ಶಿವಮೊಗ್ಗ' }, zone: { en: 'Southern Transition / Hilly', kn: 'ಮಲೆನಾಡು / ಪರಿವರ್ತನಾ ವಲಯ' } },
  { value: 'Tumakuru', label: { en: 'Tumakuru', kn: 'ತುಮಕೂರು' }, zone: { en: 'Central / Eastern Dry Zone', kn: 'ಮಧ್ಯ / ಪೂರ್ವ ಒಣ ವಲಯ' } },
  { value: 'Udupi', label: { en: 'Udupi', kn: 'ಉಡುಪಿ' }, zone: { en: 'Coastal Zone', kn: 'ಕರಾವಳಿ ವಲಯ' } },
  { value: 'Uttara Kannada', label: { en: 'Uttara Kannada', kn: 'ಉತ್ತರ ಕನ್ನಡ' }, zone: { en: 'Coastal / Hilly Zone', kn: 'ಕರಾವಳಿ / ಮಲೆನಾಡು ವಲಯ' } },
  { value: 'Vijayanagara', label: { en: 'Vijayanagara', kn: 'ವಿಜಯನಗರ' }, zone: { en: 'Northern Dry Zone', kn: 'ಉತ್ತರ ಒಣ ವಲಯ' } },
  { value: 'Vijayapura', label: { en: 'Vijayapura', kn: 'ವಿಜಯಪುರ' }, zone: { en: 'Northern Dry Zone', kn: 'ಉತ್ತರ ಒಣ ವಲಯ' } },
  { value: 'Yadgir', label: { en: 'Yadgir', kn: 'ಯಾದಗಿರಿ' }, zone: { en: 'North Eastern Dry Zone', kn: 'ಈಶಾನ್ಯ ಒಣ ವಲಯ' } },
];

export const INDIAN_STATES: { value: string; label: BilingualText }[] = [
  { value: 'Karnataka', label: { en: 'Karnataka', kn: 'ಕರ್ನಾಟಕ' } },
  { value: 'Andhra Pradesh', label: { en: 'Andhra Pradesh', kn: 'ಆಂಧ್ರ ಪ್ರದೇಶ' } },
  { value: 'Maharashtra', label: { en: 'Maharashtra', kn: 'ಮಹಾರಾಷ್ಟ್ರ' } },
  { value: 'Tamil Nadu', label: { en: 'Tamil Nadu', kn: 'ತಮಿಳುನಾಡು' } },
  { value: 'Telangana', label: { en: 'Telangana', kn: 'ತೆಲಂಗಾಣ' } },
  { value: 'Kerala', label: { en: 'Kerala', kn: 'ಕೇರಳ' } },
  { value: 'Other', label: { en: 'Other State', kn: 'ಇತರ ರಾಜ್ಯ' } },
];

export function getDistrictLabel(districtValue: string, lang: 'en' | 'kn'): string {
  const found = KARNATAKA_DISTRICTS.find((d) => d.value === districtValue);
  return found ? found.label[lang] : districtValue;
}

export function getStateLabel(stateValue: string, lang: 'en' | 'kn'): string {
  const found = INDIAN_STATES.find((s) => s.value === stateValue);
  return found ? found.label[lang] : stateValue;
}
