import type { SpeakerId } from '../data/stations';

interface CharacterAvatarProps {
  speaker: SpeakerId;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASS: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-12 h-12',
};

export function CharacterAvatar({ speaker, size = 'md', className = '' }: CharacterAvatarProps) {
  const dims = SIZE_CLASS[size];

  if (speaker === 'suan') {
    // 龙小算 · AI算法科普向导 (Friendly sky-blue AI companion mascot)
    return (
      <svg
        viewBox="0 0 64 64"
        role="img"
        aria-label="龙小算头像"
        className={`${dims} rounded-full shrink-0 ${className}`}
      >
        <defs>
          <linearGradient id="suanBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="100%" stopColor="#BAE6FD" />
          </linearGradient>
          <linearGradient id="suanHead" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="32" fill="url(#suanBg)" />
        {/* Antenna */}
        <line x1="32" y1="11" x2="32" y2="18" stroke="#0369A1" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="32" cy="10" r="3.4" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="1.5" />
        {/* Side ear pods */}
        <rect x="11" y="28" width="5" height="11" rx="2.5" fill="#0369A1" />
        <rect x="48" y="28" width="5" height="11" rx="2.5" fill="#0369A1" />
        {/* Head shell */}
        <rect x="15" y="18" width="34" height="28" rx="12" fill="url(#suanHead)" />
        {/* Visor screen */}
        <rect x="19" y="24" width="26" height="15" rx="7" fill="#0F172A" />
        {/* Expressive eyes */}
        <circle cx="26.5" cy="31" r="2.6" fill="#38BDF8" />
        <circle cx="37.5" cy="31" r="2.6" fill="#38BDF8" />
        <circle cx="27.3" cy="30.2" r="0.9" fill="#FFFFFF" />
        <circle cx="38.3" cy="30.2" r="0.9" fill="#FFFFFF" />
        {/* Cheerful smile */}
        <path
          d="M29 35.5 Q32 37.8 35 35.5"
          fill="none"
          stroke="#7DD3FC"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Shoulders / collar */}
        <path d="M18 56 C20 48 44 48 46 56 Z" fill="#0369A1" />
        <circle cx="32" cy="52" r="2.5" fill="#7DD3FC" />
      </svg>
    );
  }

  // 小林 · 五年级研学同学 (Cheerful 5th-grade Longgang explorer student)
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="小林头像"
      className={`${dims} rounded-full shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id="linBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="32" fill="url(#linBg)" />
      {/* Jacket & backpack straps */}
      <path d="M14 58 C17 46 47 46 50 58 Z" fill="#0D9488" />
      <path d="M26 48 L32 54 L38 48" fill="#FFFFFF" />
      <line x1="22" y1="49" x2="21" y2="58" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
      <line x1="42" y1="49" x2="43" y2="58" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
      {/* Neck */}
      <rect x="28.5" y="42" width="7" height="7" rx="3" fill="#FDBA74" />
      {/* Face */}
      <circle cx="32" cy="31" r="14" fill="#FED7AA" />
      {/* Hair & explorer visor cap */}
      <path d="M17 29 C17 17 47 17 47 29 C44 24 38 22 32 22 C26 22 20 24 17 29 Z" fill="#1E293B" />
      <path d="M19 22 C21 13 43 13 45 22 Z" fill="#0284C7" />
      <rect x="17" y="20" width="32" height="4" rx="2" fill="#0369A1" />
      {/* Eyes */}
      <circle cx="26.5" cy="31.5" r="2" fill="#0F172A" />
      <circle cx="37.5" cy="31.5" r="2" fill="#0F172A" />
      <circle cx="27.2" cy="30.8" r="0.7" fill="#FFFFFF" />
      <circle cx="38.2" cy="30.8" r="0.7" fill="#FFFFFF" />
      {/* Rosy cheeks */}
      <ellipse cx="22.5" cy="34.5" rx="2.4" ry="1.4" fill="#FB923C" opacity="0.45" />
      <ellipse cx="41.5" cy="34.5" rx="2.4" ry="1.4" fill="#FB923C" opacity="0.45" />
      {/* Smile */}
      <path
        d="M27.8 36.8 Q32 40.2 36.2 36.8"
        fill="none"
        stroke="#9A3412"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}
