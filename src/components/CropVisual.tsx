import { useState } from 'react';
import { CropRecord } from '../types';

interface CropVisualProps {
  crop: CropRecord;
  className?: string;
}

const THEME_CONFIG: Record<
  CropRecord['svgTheme'],
  { bg: string; stroke: string; accent: string; secondary: string }
> = {
  jowar: { bg: '#EFEBE1', stroke: '#3F5D3A', accent: '#B87A38', secondary: '#8A5A28' },
  bajra: { bg: '#EDE9DF', stroke: '#385C3A', accent: '#7D8D4F', secondary: '#556330' },
  wheat: { bg: '#F4EFE1', stroke: '#6E5A27', accent: '#C89B3C', secondary: '#9B7523' },
  groundnut: { bg: '#F2EAE1', stroke: '#4A5D36', accent: '#B38554', secondary: '#7D5832' },
  soybean: { bg: '#EBF0E6', stroke: '#2F5934', accent: '#7EA15E', secondary: '#4C6E31' },
  turmeric: { bg: '#F6EDE0', stroke: '#2F5C38', accent: '#D08B1A', secondary: '#9A5F0A' },
  sunflower: { bg: '#F6F0DF', stroke: '#3D5D2E', accent: '#D79E16', secondary: '#5D3C1E' },
  tomato: { bg: '#F3EAE6', stroke: '#2F5A34', accent: '#B83A2D', secondary: '#8A281E' },
  onion: { bg: '#F1E9EE', stroke: '#426036', accent: '#8F4863', secondary: '#672E44' },
  pulses: { bg: '#ECEFE6', stroke: '#315C3A', accent: '#9B6F36', secondary: '#6A4A20' },
};

function BotanicalSvg({ theme }: { theme: CropRecord['svgTheme'] }) {
  const c = THEME_CONFIG[theme];

  switch (theme) {
    case 'wheat':
      return (
        <svg viewBox="0 0 240 160" className="h-full w-full" aria-hidden="true">
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M90 146 Q104 92 120 34" stroke={c.stroke} strokeWidth="2.5" />
            <path d="M150 146 Q136 92 120 34" stroke={c.stroke} strokeWidth="2" opacity="0.45" />
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const y = 44 + i * 13;
              const x = 117 - i * 2.5;
              return (
                <g key={i} fill={c.accent} stroke={c.secondary} strokeWidth="1">
                  <ellipse cx={x - 9} cy={y} rx="9" ry="4.5" transform={`rotate(-32 ${x - 9} ${y})`} />
                  <ellipse cx={x + 9} cy={y - 2} rx="9" ry="4.5" transform={`rotate(32 ${x + 9} ${y - 2})`} />
                </g>
              );
            })}
            <path d="M120 34 L120 14 M112 24 L106 16 M128 24 L134 16" stroke={c.secondary} strokeWidth="1.5" />
          </g>
        </svg>
      );
    case 'sunflower':
      return (
        <svg viewBox="0 0 240 160" className="h-full w-full" aria-hidden="true">
          <path d="M120 152 L120 82" stroke={c.stroke} strokeWidth="4" strokeLinecap="round" />
          <path d="M120 120 Q92 108 82 122 Q102 128 120 122" fill={c.stroke} opacity="0.85" />
          <path d="M120 132 Q148 120 158 134 Q138 140 120 134" fill={c.stroke} opacity="0.7" />
          <g transform="translate(120,68)">
            {Array.from({ length: 12 }).map((_, i) => (
              <ellipse
                key={i}
                cx="0"
                cy="-28"
                rx="7"
                ry="15"
                fill={c.accent}
                transform={`rotate(${i * 30})`}
              />
            ))}
            <circle cx="0" cy="0" r="19" fill={c.secondary} />
            <circle cx="0" cy="0" r="12" fill="#462B14" opacity="0.55" />
          </g>
        </svg>
      );
    case 'tomato':
      return (
        <svg viewBox="0 0 240 160" className="h-full w-full" aria-hidden="true">
          <path d="M74 36 Q120 26 168 42" stroke={c.stroke} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M120 34 L120 56" stroke={c.stroke} strokeWidth="2.5" />
          <circle cx="120" cy="92" r="34" fill={c.accent} />
          <ellipse cx="108" cy="79" rx="10" ry="6" fill="#E87A6D" opacity="0.45" transform="rotate(-24 108 79)" />
          <path
            d="M120 52 L114 66 L100 62 L112 72 L120 66 L128 72 L140 62 L126 66 Z"
            fill={c.stroke}
          />
          <circle cx="156" cy="108" r="19" fill={c.secondary} opacity="0.88" />
          <path d="M156 89 L156 76 Q152 44 148 38" stroke={c.stroke} strokeWidth="2" fill="none" />
        </svg>
      );
    case 'onion':
      return (
        <svg viewBox="0 0 240 160" className="h-full w-full" aria-hidden="true">
          <path d="M120 48 Q112 24 102 16 M120 48 Q122 22 126 12 M120 48 Q130 26 140 18" stroke={c.stroke} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path
            d="M120 46 C100 68, 82 88, 88 114 C94 134, 146 134, 152 114 C158 88, 140 68, 120 46 Z"
            fill={c.accent}
          />
          <path d="M120 48 C110 74, 108 106, 120 130" stroke="#F6E9EE" strokeWidth="1.5" fill="none" opacity="0.45" />
          <path d="M120 48 C132 76, 134 104, 122 130" stroke={c.secondary} strokeWidth="1.5" fill="none" opacity="0.45" />
          <path d="M108 134 L104 145 M120 135 L120 148 M132 134 L136 145" stroke="#8C735B" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'turmeric':
      return (
        <svg viewBox="0 0 240 160" className="h-full w-full" aria-hidden="true">
          <path d="M98 102 Q72 62 62 24 Q92 48 112 96 Z" fill={c.stroke} opacity="0.85" />
          <path d="M126 98 Q154 58 174 28 Q158 68 132 102 Z" fill={c.stroke} />
          <g fill={c.accent} stroke={c.secondary} strokeWidth="1.5">
            <rect x="78" y="96" width="76" height="24" rx="12" transform="rotate(-6 116 108)" />
            <rect x="116" y="108" width="48" height="20" rx="10" transform="rotate(14 140 118)" />
            <rect x="64" y="114" width="38" height="16" rx="8" transform="rotate(-18 83 122)" />
          </g>
        </svg>
      );
    case 'groundnut':
      return (
        <svg viewBox="0 0 240 160" className="h-full w-full" aria-hidden="true">
          <path d="M120 26 L120 70 M120 44 Q94 34 80 48 M120 46 Q146 36 160 50" stroke={c.stroke} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <ellipse cx="78" cy="48" rx="12" ry="7" fill={c.stroke} opacity="0.85" transform="rotate(-15 78 48)" />
          <ellipse cx="162" cy="50" rx="12" ry="7" fill={c.stroke} opacity="0.85" transform="rotate(15 162 50)" />
          <line x1="36" y1="74" x2="204" y2="74" stroke={c.secondary} strokeWidth="1.2" strokeDasharray="4 4" opacity="0.45" />
          <g fill={c.accent} stroke={c.secondary} strokeWidth="1.5">
            <path d="M88 94 C72 94, 70 120, 88 120 C97 120, 100 114, 108 114 C116 114, 118 120, 128 120 C146 120, 146 94, 128 94 C118 94, 116 100, 108 100 C100 100, 97 94, 88 94 Z" />
            <path d="M128 126 C116 126, 116 144, 128 144 C136 144, 138 140, 144 140 C150 140, 152 144, 160 144 C172 144, 172 126, 160 126 C152 126, 150 130, 144 130 C138 130, 136 126, 128 126 Z" transform="rotate(-8 144 135)" />
          </g>
        </svg>
      );
    case 'soybean':
    case 'pulses':
      return (
        <svg viewBox="0 0 240 160" className="h-full w-full" aria-hidden="true">
          <path d="M120 148 L120 26" stroke={c.stroke} strokeWidth="3" strokeLinecap="round" />
          <g fill={c.accent} stroke={c.stroke} strokeWidth="1.5">
            <path d="M118 114 C94 112, 74 96, 68 78 C90 80, 110 92, 118 114 Z" />
            <path d="M122 92 C146 88, 166 74, 172 56 C150 58, 130 70, 122 92 Z" />
            <path d="M118 68 C96 64, 80 50, 74 34 C94 36, 110 48, 118 68 Z" />
          </g>
          <g fill="#F4F1E4" opacity="0.8">
            <circle cx="98" cy="96" r="4.5" />
            <circle cx="84" cy="87" r="4.5" />
            <circle cx="142" cy="73" r="4.5" />
            <circle cx="156" cy="64" r="4.5" />
          </g>
        </svg>
      );
    case 'bajra':
      return (
        <svg viewBox="0 0 240 160" className="h-full w-full" aria-hidden="true">
          <path d="M120 150 L120 96" stroke={c.stroke} strokeWidth="4" strokeLinecap="round" />
          <path d="M120 128 Q88 114 68 134" stroke={c.stroke} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M120 136 Q152 122 174 140" stroke={c.stroke} strokeWidth="3" fill="none" strokeLinecap="round" />
          <rect x="108" y="24" width="24" height="76" rx="12" fill={c.accent} stroke={c.secondary} strokeWidth="1.5" />
          {[36, 48, 60, 72, 84].map((y) => (
            <line key={y} x1="112" y1={y} x2="128" y2={y} stroke={c.secondary} strokeWidth="1.2" opacity="0.45" />
          ))}
        </svg>
      );
    case 'jowar':
    default:
      return (
        <svg viewBox="0 0 240 160" className="h-full w-full" aria-hidden="true">
          <path d="M120 152 L120 88" stroke={c.stroke} strokeWidth="4" strokeLinecap="round" />
          <path d="M120 124 Q86 112 72 134" stroke={c.stroke} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M120 134 Q154 120 172 142" stroke={c.stroke} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M120 90 C90 78, 86 42, 120 22 C154 42, 150 78, 120 90 Z" fill={c.accent} opacity="0.24" />
          {[
            [120, 34], [108, 44], [132, 44], [120, 50],
            [102, 58], [114, 60], [126, 60], [138, 58],
            [108, 72], [120, 72], [132, 72], [120, 82],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="5.5" fill={idx % 2 === 0 ? c.accent : c.secondary} />
          ))}
        </svg>
      );
  }
}

export function CropVisual({ crop, className = '' }: CropVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const theme = THEME_CONFIG[crop.svgTheme];

  if (crop.imageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#E5EAE3] ${className}`}>
        <img
          src={crop.imageUrl}
          alt={`${crop.name.en} (${crop.name.kn})`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ backgroundColor: theme.bg }}
    >
      <div className="h-[88%] w-[88%]">
        <BotanicalSvg theme={crop.svgTheme} />
      </div>
    </div>
  );
}
