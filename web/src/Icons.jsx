import React from 'react';

// ========== 국기 SVG 6종 ==========
export const FlagKR = ({ size = 26 }) => (
  <svg width={size} height={size * 0.67} viewBox="0 0 60 40" style={{ borderRadius: 4 }}>
    <rect width="60" height="40" fill="#fff" rx="4" />
    <circle cx="30" cy="20" r="8" fill="#CD2E3A" />
    <path d="M30 12 a8 8 0 0 1 0 16 a4 4 0 0 1 0 -8 a4 4 0 0 0 0 -8 z" fill="#0047A0" />
    <g fill="#000" stroke="#000" strokeWidth="0.6">
      <line x1="10" y1="10" x2="16" y2="14" /><line x1="11" y1="8.5" x2="17" y2="12.5" /><line x1="12" y1="7" x2="18" y2="11" />
      <line x1="44" y1="26" x2="50" y2="30" /><line x1="45" y1="24.5" x2="51" y2="28.5" /><line x1="46" y1="23" x2="52" y2="27" />
      <line x1="10" y1="30" x2="16" y2="26" /><line x1="11" y1="31.5" x2="17" y2="27.5" /><line x1="12" y1="33" x2="18" y2="29" />
      <line x1="44" y1="14" x2="50" y2="10" /><line x1="45" y1="12.5" x2="51" y2="8.5" /><line x1="46" y1="11" x2="52" y2="7" />
    </g>
  </svg>
);

export const FlagJP = ({ size = 26 }) => (
  <svg width={size} height={size * 0.67} viewBox="0 0 60 40" style={{ borderRadius: 4 }}>
    <rect width="60" height="40" fill="#fff" rx="4" />
    <circle cx="30" cy="20" r="10" fill="#BC002D" />
  </svg>
);

export const FlagCN = ({ size = 26 }) => (
  <svg width={size} height={size * 0.67} viewBox="0 0 60 40" style={{ borderRadius: 4 }}>
    <rect width="60" height="40" fill="#DE2910" rx="4" />
    <text x="11" y="17" fontSize="10" fill="#FFDE00">★</text>
    <text x="22" y="9" fontSize="5" fill="#FFDE00">★</text>
    <text x="26" y="14" fontSize="5" fill="#FFDE00">★</text>
    <text x="26" y="22" fontSize="5" fill="#FFDE00">★</text>
    <text x="22" y="27" fontSize="5" fill="#FFDE00">★</text>
  </svg>
);

export const FlagUS = ({ size = 26 }) => (
  <svg width={size} height={size * 0.67} viewBox="0 0 60 40" style={{ borderRadius: 4 }}>
    <rect width="60" height="40" fill="#fff" rx="4" />
    {[0, 6, 12, 18, 24, 30].map(y => <rect key={y} y={y} width="60" height="3" fill="#B22234" />)}
    <rect y="36" width="60" height="4" fill="#B22234" />
    <rect width="26" height="22" fill="#3C3B6E" />
  </svg>
);

export const FlagUK = ({ size = 26 }) => (
  <svg width={size} height={size * 0.67} viewBox="0 0 60 40" style={{ borderRadius: 4 }}>
    <rect width="60" height="40" fill="#012169" rx="4" />
    <path d="M0 0 L60 40 M60 0 L0 40" stroke="#fff" strokeWidth="6" />
    <path d="M0 0 L60 40 M60 0 L0 40" stroke="#C8102E" strokeWidth="3" />
    <rect x="25" width="10" height="40" fill="#fff" />
    <rect y="15" width="60" height="10" fill="#fff" />
    <rect x="27" width="6" height="40" fill="#C8102E" />
    <rect y="17" width="60" height="6" fill="#C8102E" />
  </svg>
);

export const FlagFR = ({ size = 26 }) => (
  <svg width={size} height={size * 0.67} viewBox="0 0 60 40" style={{ borderRadius: 4 }}>
    <rect width="20" height="40" fill="#0055A4" />
    <rect x="20" width="20" height="40" fill="#fff" />
    <rect x="40" width="20" height="40" fill="#EF4135" />
  </svg>
);

export const Flag = ({ code, size }) => {
  const map = { KR: FlagKR, JP: FlagJP, CN: FlagCN, US: FlagUS, UK: FlagUK, FR: FlagFR };
  const F = map[code] || FlagKR;
  return <F size={size} />;
};

// ========== 장르 아이콘 5종 ==========

// 🎤 가수: 핑크 마이크 + 음표
export const GenreSinger = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 80 80">
    <circle cx="40" cy="40" r="38" fill="#FFE5EC" />
    <ellipse cx="40" cy="32" rx="13" ry="16" fill="#FF6B81" />
    <ellipse cx="40" cy="32" rx="11" ry="14" fill="#FFB6C1" />
    <line x1="32" y1="22" x2="32" y2="42" stroke="#FF6B81" strokeWidth="0.8" />
    <line x1="36" y1="20" x2="36" y2="44" stroke="#FF6B81" strokeWidth="0.8" />
    <line x1="40" y1="18" x2="40" y2="46" stroke="#FF6B81" strokeWidth="0.8" />
    <line x1="44" y1="20" x2="44" y2="44" stroke="#FF6B81" strokeWidth="0.8" />
    <line x1="48" y1="22" x2="48" y2="42" stroke="#FF6B81" strokeWidth="0.8" />
    <ellipse cx="30" cy="32" rx="11" ry="14" fill="none" stroke="#FF6B81" strokeWidth="0.8" />
    <ellipse cx="50" cy="32" rx="11" ry="14" fill="none" stroke="#FF6B81" strokeWidth="0.8" />
    <ellipse cx="35" cy="26" rx="3" ry="5" fill="#fff" opacity="0.5" />
    <rect x="37" y="46" width="6" height="6" fill="#D67BAD" />
    <rect x="35" y="52" width="10" height="22" rx="3" fill="#5A4A6A" />
    <rect x="36" y="54" width="2" height="18" fill="#7B6A8B" />
    <circle cx="40" cy="72" r="2" fill="#A78BFA" />
    <g fill="#A78BFA">
      <ellipse cx="14" cy="30" rx="3" ry="2.5" />
      <rect x="16" y="18" width="1.5" height="13" />
      <path d="M16 18 Q22 17 22 22 Q22 24 18 22 Z" />
    </g>
    <g fill="#FF6B81">
      <ellipse cx="64" cy="50" rx="3" ry="2.5" />
      <rect x="66" y="38" width="1.5" height="13" />
      <path d="M66 38 Q72 37 72 42 Q72 44 68 42 Z" />
    </g>
    <text x="60" y="22" fontSize="14" fill="#FFD700">♪</text>
    <text x="12" y="60" fontSize="12" fill="#A78BFA">♫</text>
  </svg>
);

// 🎭 배우: 슬레이트 (클래퍼보드)
export const GenreActor = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 80 80">
    <circle cx="40" cy="40" r="38" fill="#E5E9F7" />
    <rect x="14" y="32" width="52" height="36" rx="3" fill="#2C2C2A" />
    <rect x="14" y="32" width="52" height="36" rx="3" fill="none" stroke="#5A4A6A" strokeWidth="0.8" />
    <path d="M14 24 L66 18 L68 28 L16 34 Z" fill="#2C2C2A" />
    <path d="M14 24 L22 23 L24 29 L16 30 Z" fill="#fff" />
    <path d="M30 22 L38 21 L40 27 L32 28 Z" fill="#fff" />
    <path d="M46 20 L54 19 L56 25 L48 26 Z" fill="#fff" />
    <path d="M62 18.5 L66 18 L68 24 L64 24.5 Z" fill="#fff" />
    <circle cx="14" cy="32" r="2" fill="#FFD700" />
    <line x1="20" y1="42" x2="60" y2="42" stroke="#fff" strokeWidth="0.8" />
    <text x="22" y="50" fontSize="5" fill="#fff" fontWeight="bold">SCENE</text>
    <text x="48" y="50" fontSize="5" fill="#fff" fontWeight="bold">TAKE</text>
    <line x1="20" y1="54" x2="60" y2="54" stroke="#fff" strokeWidth="0.8" />
    <text x="22" y="62" fontSize="5" fill="#fff" fontWeight="bold">DATE</text>
    <text x="48" y="62" fontSize="5" fill="#fff" fontWeight="bold">DIR.</text>
    <text x="60" y="14" fontSize="10" fill="#FFD700">★</text>
    <text x="14" y="16" fontSize="8" fill="#FFD700">✦</text>
  </svg>
);

// 🎼 뮤지컬: 핑크 마스크 (희극+비극)
export const GenreMusical = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 80 80">
    <circle cx="40" cy="40" r="38" fill="#FFF1E5" />
    <g transform="rotate(-12 28 38)">
      <path d="M16 28 Q16 18 28 18 Q40 18 40 28 L40 44 Q40 56 28 56 Q16 56 16 44 Z" fill="#FFB6C1" stroke="#FF6B81" strokeWidth="1.2" />
      <ellipse cx="22" cy="32" rx="2.5" ry="1.5" fill="#5A4A6A" />
      <ellipse cx="34" cy="32" rx="2.5" ry="1.5" fill="#5A4A6A" />
      <path d="M22 35 Q22 38 21 40" stroke="#A78BFA" strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M22 48 Q28 44 34 48" stroke="#5A4A6A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <ellipse cx="20" cy="40" rx="2" ry="1.2" fill="#FF6B81" opacity="0.5" />
      <ellipse cx="36" cy="40" rx="2" ry="1.2" fill="#FF6B81" opacity="0.5" />
    </g>
    <g transform="rotate(12 52 38)">
      <path d="M40 28 Q40 18 52 18 Q64 18 64 28 L64 44 Q64 56 52 56 Q40 56 40 44 Z" fill="#FF6B81" stroke="#D6376A" strokeWidth="1.2" />
      <path d="M44 32 Q47 29 50 32" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M54 32 Q57 29 60 32" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M44 46 Q52 52 60 46" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M44 46 Q52 50 60 46 L60 47 Q52 51 44 47 Z" fill="#fff" />
      <ellipse cx="46" cy="40" rx="2" ry="1.2" fill="#FFD700" opacity="0.6" />
      <ellipse cx="58" cy="40" rx="2" ry="1.2" fill="#FFD700" opacity="0.6" />
    </g>
    <path d="M30 56 Q40 60 50 56" stroke="#FFD700" strokeWidth="2" fill="none" />
    <circle cx="40" cy="58" r="2.5" fill="#FFD700" />
    <text x="14" y="20" fontSize="10" fill="#FFD700">✦</text>
    <text x="62" y="22" fontSize="9" fill="#FF6B81">♥</text>
    <text x="60" y="68" fontSize="8" fill="#A78BFA">✦</text>
  </svg>
);

// 📸 모델: 예쁜 드레스
export const GenreModel = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 80 80">
    <circle cx="40" cy="40" r="38" fill="#FCE7F0" />
    <rect x="38.5" y="14" width="3" height="8" fill="#5A4A6A" />
    <ellipse cx="40" cy="14" rx="4" ry="2" fill="#5A4A6A" />
    <path d="M28 22 Q28 26 32 28 L48 28 Q52 26 52 22 Q46 18 40 18 Q34 18 28 22 Z" fill="#FF6B81" />
    <path d="M32 28 Q34 36 36 42 L44 42 Q46 36 48 28 Z" fill="#FFB6C1" />
    <rect x="34" y="40" width="12" height="3" fill="#FFD700" />
    <path d="M34 41.5 L30 39 L30 44 Z" fill="#FFD700" />
    <path d="M46 41.5 L50 39 L50 44 Z" fill="#FFD700" />
    <circle cx="40" cy="41.5" r="1.5" fill="#FF6B81" />
    <path d="M36 42 Q24 56 18 70 Q40 66 62 70 Q56 56 44 42 Z" fill="#FFB6C1" />
    <path d="M40 42 L36 70" stroke="#FF6B81" strokeWidth="0.6" opacity="0.6" />
    <path d="M40 42 L44 70" stroke="#FF6B81" strokeWidth="0.6" opacity="0.6" />
    <path d="M38 42 L28 68" stroke="#FF6B81" strokeWidth="0.6" opacity="0.5" />
    <path d="M42 42 L52 68" stroke="#FF6B81" strokeWidth="0.6" opacity="0.5" />
    <path d="M18 70 Q22 67 26 70 Q30 67 34 70 Q38 67 42 70 Q46 67 50 70 Q54 67 58 70 Q62 67 62 70" stroke="#FFD700" strokeWidth="1.5" fill="none" />
    <circle cx="30" cy="56" r="2" fill="#FFD700" />
    <circle cx="30" cy="56" r="0.8" fill="#FF6B81" />
    <circle cx="50" cy="58" r="2" fill="#FFD700" />
    <circle cx="50" cy="58" r="0.8" fill="#FF6B81" />
    <text x="14" y="36" fontSize="10" fill="#FFD700">✦</text>
    <text x="62" y="38" fontSize="9" fill="#A78BFA">★</text>
    <text x="12" y="60" fontSize="8" fill="#FF6B81">♥</text>
  </svg>
);

// 📻 MC: 보라색 마이크
export const GenreMC = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 80 80">
    <circle cx="40" cy="40" r="38" fill="#E5E9F7" />
    <ellipse cx="40" cy="32" rx="13" ry="16" fill="#6B47B8" />
    <ellipse cx="40" cy="32" rx="11" ry="14" fill="#A78BFA" />
    <line x1="32" y1="22" x2="32" y2="42" stroke="#6B47B8" strokeWidth="0.8" />
    <line x1="36" y1="20" x2="36" y2="44" stroke="#6B47B8" strokeWidth="0.8" />
    <line x1="40" y1="18" x2="40" y2="46" stroke="#6B47B8" strokeWidth="0.8" />
    <line x1="44" y1="20" x2="44" y2="44" stroke="#6B47B8" strokeWidth="0.8" />
    <line x1="48" y1="22" x2="48" y2="42" stroke="#6B47B8" strokeWidth="0.8" />
    <ellipse cx="30" cy="32" rx="11" ry="14" fill="none" stroke="#6B47B8" strokeWidth="0.8" />
    <ellipse cx="50" cy="32" rx="11" ry="14" fill="none" stroke="#6B47B8" strokeWidth="0.8" />
    <ellipse cx="35" cy="26" rx="3" ry="5" fill="#fff" opacity="0.5" />
    <rect x="37" y="46" width="6" height="6" fill="#5A3FA0" />
    <rect x="35" y="52" width="10" height="22" rx="3" fill="#4A3580" />
    <rect x="36" y="54" width="2" height="18" fill="#6B47B8" />
    <circle cx="40" cy="72" r="2" fill="#FFD700" />
    <rect x="14" y="58" width="16" height="7" rx="2" fill="#FF4757" />
    <text x="22" y="63.5" fontSize="4.5" fill="#fff" textAnchor="middle" fontWeight="bold">ON AIR</text>
    <path d="M58 28 Q62 32 58 36" stroke="#A78BFA" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    <path d="M62 24 Q68 32 62 40" stroke="#A78BFA" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.7" />
    <text x="14" y="22" fontSize="10" fill="#FFD700">✦</text>
    <text x="62" y="22" fontSize="8" fill="#A78BFA">★</text>
  </svg>
);

export const GenreIcon = ({ genre, size }) => {
  const map = {
    singer: GenreSinger,
    actor: GenreActor,
    musical: GenreMusical,
    model: GenreModel,
    mc: GenreMC,
  };
  const G = map[genre] || GenreSinger;
  return <G size={size} />;
};
