import React from 'react';
import type { DrinkItem } from '../data/ngupiData';

export function FourPointStar({
  className = 'w-5 h-5',
  color = 'currentColor',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 2C16.9 10.5 21.5 15.1 30 16C21.5 16.9 16.9 21.5 16 30C15.1 21.5 10.5 16.9 2 16C10.5 15.1 15.1 10.5 16 2Z"
        fill={color}
      />
    </svg>
  );
}

export function NgupiWordmark({
  className = 'h-8 w-auto',
  color = '#3D2314',
  starColor = '#E86A24',
}: {
  className?: string;
  color?: string;
  starColor?: string;
}) {
  return (
    <span className="inline-flex items-center gap-1 select-none" aria-label="NGUPI">
      <svg
        viewBox="0 0 184 54"
        fill="none"
        className={className}
        role="img"
        aria-label="NGUPI logo wordmark"
      >
        <text
          x="2"
          y="44"
          fill={color}
          fontFamily="'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif"
          fontWeight="800"
          fontSize="44"
          letterSpacing="-0.03em"
        >
          NGUPi
        </text>
        <path
          d="M164 4C164.6 9.8 167.2 12.4 173 13C167.2 13.6 164.6 16.2 164 22C163.4 16.2 160.8 13.6 155 13C160.8 12.4 163.4 9.8 164 4Z"
          fill={starColor}
        />
      </svg>
    </span>
  );
}

export function NgupiSmileCup({
  className = 'w-14 h-14',
  cupColor = '#3D2314',
  accentColor = '#F2B84B',
  faceColor = '#FBF7F0',
}: {
  className?: string;
  cupColor?: string;
  accentColor?: string;
  faceColor?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M23 15C21 12 24 9 22 6"
        stroke={accentColor}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M32 13C30 9.5 34 6.5 31 3"
        stroke={accentColor}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M41 15C39 12 42 9 40 6"
        stroke={accentColor}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M46 26H50C53.3137 26 56 28.6863 56 32V34C56 37.3137 53.3137 40 50 40H46"
        stroke={cupColor}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M14 22C14 20.8954 14.8954 20 16 20H46C47.1046 20 48 20.8954 48 22V36C48 45.3888 40.3888 53 31 53C21.6112 53 14 45.3888 14 36V22Z"
        fill={cupColor}
      />
      <circle cx="25.5" cy="32.5" r="2.2" fill={faceColor} />
      <circle cx="36.5" cy="32.5" r="2.2" fill={faceColor} />
      <path
        d="M25.5 38.5C27.2 41 34.8 41 36.5 38.5"
        stroke={faceColor}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BeverageCupIllustration({
  style,
  className = 'w-full h-full',
}: {
  style: DrinkItem['visualStyle'];
  className?: string;
}) {
  if (style === 'croissant') {
    return (
      <svg viewBox="0 0 240 240" fill="none" className={className} role="img" aria-label="Warm Butter Croissant">
        <rect width="240" height="240" rx="16" fill="#F5ECE0" />
        <circle cx="120" cy="128" r="68" fill="#FFFDF9" stroke="#2B1810" strokeOpacity="0.08" strokeWidth="2" />
        <ellipse cx="120" cy="158" rx="46" ry="8" fill="#2B1810" fillOpacity="0.1" />
        <path
          d="M58 138C64 106 90 88 120 88C150 88 176 106 182 138C184 147 174 154 164 148C154 142 138 144 120 144C102 144 86 142 76 148C66 154 56 147 58 138Z"
          fill="#D48B3B"
        />
        <path
          d="M84 98C96 86 144 86 156 98L142 144H98L84 98Z"
          fill="#E5A24F"
        />
        <path
          d="M100 91C108 108 108 126 102 144M140 91C132 108 132 126 138 144"
          stroke="#9E5718"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M168 74C168.4 77.5 170 79.1 173.5 79.5C170 79.9 168.4 81.5 168 85C167.6 81.5 166 79.9 162.5 79.5C166 79.1 167.6 77.5 168 74Z"
          fill="#E86A24"
        />
      </svg>
    );
  }

  if (style === 'butter-toast') {
    return (
      <svg viewBox="0 0 240 240" fill="none" className={className} role="img" aria-label="Crispy Butter Sugar Toast">
        <rect width="240" height="240" rx="16" fill="#F3E8D8" />
        <circle cx="120" cy="126" r="68" fill="#FFFDF9" stroke="#2B1810" strokeOpacity="0.08" strokeWidth="2" />
        <rect x="74" y="82" width="92" height="86" rx="14" fill="#9E571E" />
        <rect x="81" y="89" width="78" height="72" rx="10" fill="#F2C879" />
        <rect x="103" y="109" width="34" height="32" rx="6" transform="rotate(-8 103 109)" fill="#FCE7A2" />
        <path d="M90 100L150 150M90 125L125 154M116 96L152 126" stroke="#D1883C" strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  const palettes: Record<
    Exclude<DrinkItem['visualStyle'], 'croissant' | 'butter-toast'>,
    {
      backdrop: string;
      topLayer: string;
      midLayer: string;
      bottomLayer: string;
      garnish: 'ice' | 'cinnamon' | 'citrus' | 'berry' | 'whip' | 'honey';
    }
  > = {
    'kopi-susu': {
      backdrop: '#F3E9DB',
      topLayer: '#9B643D',
      midLayer: '#D5A982',
      bottomLayer: '#F7EFE2',
      garnish: 'ice',
    },
    'gula-aren': {
      backdrop: '#EFE2CE',
      topLayer: '#6D3E20',
      midLayer: '#BD8653',
      bottomLayer: '#7B3F19',
      garnish: 'ice',
    },
    'butter-cinnamon': {
      backdrop: '#F5E7D3',
      topLayer: '#F7DFB3',
      midLayer: '#B5743E',
      bottomLayer: '#E8D5BD',
      garnish: 'cinnamon',
    },
    'citrus-blue': {
      backdrop: '#E5EEF6',
      topLayer: '#5A311B',
      midLayer: '#E6D6B8',
      bottomLayer: '#4B83B8',
      garnish: 'citrus',
    },
    americano: {
      backdrop: '#EFE6DA',
      topLayer: '#D8A24A',
      midLayer: '#4D2B18',
      bottomLayer: '#2D180E',
      garnish: 'honey',
    },
    'matcha-berry': {
      backdrop: '#F3EAE0',
      topLayer: '#729A45',
      midLayer: '#EFE7DA',
      bottomLayer: '#B93C4C',
      garnish: 'berry',
    },
    'oat-matcha': {
      backdrop: '#EAF0E4',
      topLayer: '#6C9443',
      midLayer: '#C4D7A7',
      bottomLayer: '#F4EFE4',
      garnish: 'whip',
    },
  };

  const p = palettes[style];

  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      className={className}
      role="img"
      aria-label={`Ilustrasi minuman ${style}`}
    >
      <rect width="240" height="240" rx="16" fill={p.backdrop} />
      <ellipse cx="120" cy="208" rx="44" ry="8" fill="#2B1810" fillOpacity="0.1" />

      {p.garnish === 'cinnamon' && (
        <g transform="rotate(18 142 52)">
          <rect x="132" y="28" width="12" height="54" rx="4" fill="#7D411E" />
          <rect x="136" y="28" width="4" height="54" rx="2" fill="#9D582E" />
        </g>
      )}

      {p.garnish === 'citrus' && (
        <g>
          <circle cx="96" cy="54" r="22" fill="#E86A24" />
          <circle cx="96" cy="54" r="17" fill="#F8B95B" />
          <path d="M96 39V69M81 54H111M85 43L107 65M107 43L85 65" stroke="#FDF4E3" strokeWidth="2" />
        </g>
      )}

      <defs>
        <clipPath id={`cup-clip-${style}`}>
          <path d="M68 70H172L159 194C158.2 200.5 152.7 205 146.2 205H93.8C87.3 205 81.8 200.5 81 194L68 70Z" />
        </clipPath>
      </defs>

      <g clipPath={`url(#cup-clip-${style})`}>
        <rect x="64" y="68" width="112" height="142" fill={p.bottomLayer} />
        <path
          d="M64 114C86 108 104 126 125 118C146 110 160 120 178 112V172C154 168 134 180 112 170C92 162 76 174 64 168V114Z"
          fill={p.midLayer}
        />
        <path
          d="M64 68H178V118C156 124 138 110 118 118C98 126 80 114 64 120V68Z"
          fill={p.topLayer}
        />
        {p.garnish === 'berry' && (
          <path
            d="M64 160C82 152 104 166 124 156C144 146 160 162 178 154V208H64V160Z"
            fill="#A62C3C"
          />
        )}
        <rect
          x="84"
          y="80"
          width="26"
          height="24"
          rx="5"
          transform="rotate(-10 84 80)"
          fill="#FFFFFF"
          fillOpacity="0.34"
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <rect
          x="122"
          y="84"
          width="26"
          height="24"
          rx="5"
          transform="rotate(14 122 84)"
          fill="#FFFFFF"
          fillOpacity="0.3"
          stroke="#FFFFFF"
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />
      </g>

      {p.garnish === 'whip' && (
        <g>
          <path
            d="M78 70C78 58 92 50 105 53C111 45 128 44 136 52C150 51 162 59 162 70H78Z"
            fill="#FAF6EE"
          />
          <circle cx="118" cy="54" r="2.2" fill="#5D8436" />
          <circle cx="128" cy="57" r="1.8" fill="#5D8436" />
          <circle cx="109" cy="58" r="1.8" fill="#5D8436" />
        </g>
      )}

      <path
        d="M68 70H172L159 194C158.2 200.5 152.7 205 146.2 205H93.8C87.3 205 81.8 200.5 81 194L68 70Z"
        stroke="#2B1810"
        strokeOpacity="0.18"
        strokeWidth="2.5"
      />
      <rect
        x="63"
        y="63"
        width="114"
        height="10"
        rx="5"
        fill="#FFFFFF"
        fillOpacity="0.65"
        stroke="#2B1810"
        strokeOpacity="0.18"
        strokeWidth="2"
      />

      <text
        x="120"
        y="150"
        textAnchor="middle"
        fill={style === 'americano' ? '#FBF7F0' : '#2B1810'}
        fillOpacity="0.86"
        fontFamily="'Bricolage Grotesque', sans-serif"
        fontWeight="800"
        fontSize="19"
        letterSpacing="-0.02em"
      >
        NGUPi
      </text>
      <path
        d="M148 130C148.4 133.5 150 135.1 153.5 135.5C150 135.9 148.4 137.5 148 141C147.6 137.5 146 135.9 142.5 135.5C146 135.1 147.6 133.5 148 130Z"
        fill="#E86A24"
      />
    </svg>
  );
}
