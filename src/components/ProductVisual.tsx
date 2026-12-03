import React, { useState } from 'react';
import { CategoryName } from '../types';

interface ProductVisualProps {
  name: string;
  category: CategoryName;
  imageUrl?: string;
  illustrationStyle: string;
  className?: string;
  priority?: boolean;
}

const CulinaryArtwork: React.FC<{ category: CategoryName; styleKey: string; name: string }> = ({
  category,
  styleKey,
  name,
}) => {
  const renderIllustration = () => {
    switch (category) {
      case 'Burgers':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
            <defs>
              <radialGradient id={`glow-${styleKey}`} cx="50%" cy="45%" r="55%">
                <stop offset="0%" stopColor="#C59B49" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#0D0D0F" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="400" height="300" fill="#131317" />
            <circle cx="200" cy="145" r="120" fill={`url(#glow-${styleKey})`} />
            <ellipse cx="200" cy="222" rx="115" ry="20" fill="#09090B" opacity="0.85" />
            <ellipse cx="200" cy="212" rx="108" ry="18" fill="none" stroke="#C59B49" strokeOpacity="0.35" strokeWidth="1" />
            {/* Artisanal layered burger silhouette */}
            <path d="M128 135 C128 96, 272 96, 272 135 Z" fill="#8A5A32" stroke="#D9B66B" strokeOpacity="0.45" strokeWidth="1.2" />
            <ellipse cx="165" cy="116" rx="3" ry="1.8" fill="#F2EDE3" opacity="0.8" />
            <ellipse cx="195" cy="109" rx="3" ry="1.8" fill="#F2EDE3" opacity="0.8" />
            <ellipse cx="228" cy="118" rx="3" ry="1.8" fill="#F2EDE3" opacity="0.8" />
            <ellipse cx="212" cy="126" rx="2.5" ry="1.5" fill="#17171B" />
            <path d="M122 142 Q155 134 185 144 T245 142 T278 143" fill="none" stroke="#6B8E4E" strokeWidth="5" strokeLinecap="round" />
            <path d="M126 150 L274 150 L262 162 L230 154 L196 164 L160 154 L132 160 Z" fill="#DFC07C" opacity="0.9" />
            <rect x="122" y="160" width="156" height="24" rx="10" fill="#4B281E" stroke="#C59B49" strokeOpacity="0.3" />
            <path d="M128 188 Q200 198 272 188 L266 202 Q200 212 134 202 Z" fill="#7C4E2B" />
          </svg>
        );
      case 'Pizza':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
            <defs>
              <radialGradient id={`glow-${styleKey}`} cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#D9B66B" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#0D0D0F" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="400" height="300" fill="#131317" />
            <circle cx="200" cy="148" r="125" fill={`url(#glow-${styleKey})`} />
            {/* Dark stone peel */}
            <circle cx="200" cy="148" r="96" fill="#1B1B20" stroke="#C59B49" strokeOpacity="0.32" strokeWidth="1.2" />
            {/* Blistered sourdough crust */}
            <circle cx="200" cy="148" r="82" fill="#9E6A3B" stroke="#DFC07C" strokeOpacity="0.5" strokeWidth="1.5" />
            <circle cx="200" cy="148" r="68" fill={styleKey === 'pizza-bianco' ? '#ECE3D0' : '#8C2F23'} />
            {/* Mozzarella & garnish medallions */}
            <circle cx="176" cy="130" r="14" fill="#FAF8F4" opacity="0.92" />
            <circle cx="222" cy="128" r="13" fill="#FAF8F4" opacity="0.9" />
            <circle cx="182" cy="170" r="13" fill="#FAF8F4" opacity="0.88" />
            <circle cx="224" cy="166" r="15" fill="#FAF8F4" opacity="0.92" />
            <circle cx="200" cy="148" r="12" fill="#FAF8F4" opacity="0.95" />
            <circle cx="152" cy="152" r="8" fill="#3B2A24" opacity="0.85" />
            <circle cx="242" cy="145" r="7" fill="#3B2A24" opacity="0.85" />
            <ellipse cx="200" cy="148" rx="6" ry="3" transform="rotate(-25 200 148)" fill="#4D784E" />
            <ellipse cx="176" cy="130" rx="5" ry="2.5" transform="rotate(20 176 130)" fill="#4D784E" />
            {/* Subtle cut lines */}
            <line x1="200" y1="68" x2="200" y2="228" stroke="#0D0D0F" strokeOpacity="0.25" strokeWidth="1" />
            <line x1="120" y1="148" x2="280" y2="148" stroke="#0D0D0F" strokeOpacity="0.25" strokeWidth="1" />
          </svg>
        );
      case 'Pasta':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
            <defs>
              <radialGradient id={`glow-${styleKey}`} cx="50%" cy="48%" r="52%">
                <stop offset="0%" stopColor="#DFC07C" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#0D0D0F" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="400" height="300" fill="#121216" />
            <circle cx="200" cy="150" r="118" fill={`url(#glow-${styleKey})`} />
            {/* Stoneware rim bowl */}
            <circle cx="200" cy="150" r="94" fill="#1C1C22" stroke="#C59B49" strokeOpacity="0.4" strokeWidth="1.2" />
            <circle cx="200" cy="150" r="74" fill="#252429" />
            {/* Delicate pasta nest */}
            <ellipse cx="200" cy="150" rx="46" ry="38" fill="none" stroke="#DFC07C" strokeWidth="4" />
            <ellipse cx="200" cy="148" rx="36" ry="30" fill="none" stroke="#C59B49" strokeWidth="3.5" />
            <ellipse cx="200" cy="146" rx="26" ry="20" fill="none" stroke="#E9D39D" strokeWidth="3" />
            <ellipse cx="200" cy="145" rx="14" ry="11" fill="none" stroke="#C59B49" strokeWidth="2.5" />
            <circle cx="188" cy="138" r="3" fill="#4D784E" />
            <circle cx="212" cy="156" r="2.5" fill="#4D784E" />
            <circle cx="202" cy="132" r="2" fill="#FAF8F4" opacity="0.8" />
          </svg>
        );
      case 'Indian Cuisine':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
            <defs>
              <radialGradient id={`glow-${styleKey}`} cx="50%" cy="48%" r="55%">
                <stop offset="0%" stopColor="#C59B49" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#0D0D0F" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="400" height="300" fill="#131215" />
            <circle cx="200" cy="150" r="120" fill={`url(#glow-${styleKey})`} />
            {/* Hammered brass kadai handles */}
            <path d="M104 148 C88 148, 88 124, 108 128" fill="none" stroke="#C59B49" strokeWidth="4" strokeLinecap="round" />
            <path d="M296 148 C312 148, 312 124, 292 128" fill="none" stroke="#C59B49" strokeWidth="4" strokeLinecap="round" />
            {/* Kadai vessel */}
            <ellipse cx="200" cy="176" rx="88" ry="44" fill="#7D5828" stroke="#DFC07C" strokeOpacity="0.5" strokeWidth="1.2" />
            <ellipse cx="200" cy="144" rx="92" ry="38" fill="#1C1B1E" stroke="#C59B49" strokeWidth="2" />
            {/* Rich saffron gravy */}
            <ellipse cx="200" cy="144" rx="80" ry="30" fill="#B56527" />
            <path d="M150 144 Q180 130 212 146 T256 140" fill="none" stroke="#FAF8F4" strokeOpacity="0.7" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="185" cy="140" r="6" fill="#C97C3A" />
            <circle cx="216" cy="148" r="7" fill="#C97C3A" />
            <ellipse cx="200" cy="136" rx="6" ry="3" fill="#4D784E" />
            <ellipse cx="210" cy="134" rx="4" ry="2" fill="#D9B66B" />
          </svg>
        );
      case 'Desserts':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
            <defs>
              <radialGradient id={`glow-${styleKey}`} cx="50%" cy="48%" r="55%">
                <stop offset="0%" stopColor="#D9B66B" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#0D0D0F" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="400" height="300" fill="#121215" />
            <circle cx="200" cy="148" r="118" fill={`url(#glow-${styleKey})`} />
            <circle cx="200" cy="154" r="92" fill="#1A1A1E" stroke="#C59B49" strokeOpacity="0.3" strokeWidth="1" />
            {/* Layered mille-feuille / patisserie architecture */}
            <rect x="136" y="156" width="128" height="22" rx="4" fill="#6E472B" stroke="#DFC07C" strokeOpacity="0.4" />
            <rect x="138" y="136" width="124" height="18" rx="3" fill="#EFE4CE" />
            <rect x="142" y="114" width="116" height="20" rx="4" fill="#8C5B35" stroke="#DFC07C" strokeOpacity="0.5" />
            {/* Gold leaf accent */}
            <polygon points="190,104 208,108 202,118 186,114" fill="#DFC07C" />
            <circle cx="152" cy="196" r="4" fill="#C59B49" opacity="0.6" />
            <circle cx="244" cy="192" r="3" fill="#C59B49" opacity="0.5" />
          </svg>
        );
      case 'Beverages':
      default:
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
            <defs>
              <radialGradient id={`glow-${styleKey}`} cx="50%" cy="42%" r="50%">
                <stop offset="0%" stopColor="#C59B49" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#0D0D0F" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`liq-${styleKey}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={styleKey === 'drink-yuzu' ? '#E9D39D' : styleKey === 'drink-lassi' ? '#F4E5C2' : '#B56B2A'} />
                <stop offset="100%" stopColor={styleKey === 'drink-yuzu' ? '#B9923F' : styleKey === 'drink-lassi' ? '#D2B36D' : '#582813'} />
              </linearGradient>
            </defs>
            <rect width="400" height="300" fill="#111115" />
            <circle cx="200" cy="130" r="120" fill={`url(#glow-${styleKey})`} />
            {/* Crystal coupe glass */}
            <path d="M138 96 L262 96 C258 148, 224 166, 200 166 C176 166, 142 148, 138 96 Z" fill="#1C1C22" stroke="#FAF8F4" strokeOpacity="0.45" strokeWidth="1.4" />
            <path d="M144 108 L256 108 C250 146, 220 162, 200 162 C180 162, 150 146, 144 108 Z" fill={`url(#liq-${styleKey})`} opacity="0.9" />
            {/* Rim garnish */}
            <circle cx="244" cy="96" r="14" fill="none" stroke="#DFC07C" strokeWidth="2.5" />
            <line x1="200" y1="166" x2="200" y2="232" stroke="#FAF8F4" strokeOpacity="0.5" strokeWidth="2.5" />
            <ellipse cx="200" cy="234" rx="44" ry="8" fill="none" stroke="#FAF8F4" strokeOpacity="0.45" strokeWidth="1.5" />
          </svg>
        );
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#131317]">
      {renderIllustration()}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-4 py-3">
        <p className="text-[11px] tracking-[0.18em] uppercase text-[#DFC07C]/90 font-medium">
          Gourmet House Atelier
        </p>
        <p className="text-xs text-[#FAF8F4]/75 truncate">{name}</p>
      </div>
    </div>
  );
};

export const ProductVisual: React.FC<ProductVisualProps> = ({
  name,
  category,
  imageUrl,
  illustrationStyle,
  className = '',
  priority = false,
}) => {
  const [imgError, setImgError] = useState(false);

  if (imageUrl && !imgError) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#161619] ${className}`}>
        <img
          src={imageUrl}
          alt={name}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#131317] ${className}`}>
      <CulinaryArtwork category={category} styleKey={illustrationStyle} name={name} />
    </div>
  );
};
