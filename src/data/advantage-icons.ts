export const advantageIcons = {
  target:
    '<circle cx="16" cy="16" r="11"/><circle cx="16" cy="16" r="5.5"/><path d="M16 2v5M16 25v5M2 16h5M25 16h5"/>',
  route:
    '<circle cx="7" cy="25" r="3"/><circle cx="25" cy="7" r="3"/><path d="M10 25h10a4 4 0 000-8h-8a4 4 0 010-8h10"/>',
  idea:
    '<path d="M12 24h8M13 28h6M16 3a9 9 0 00-5 16.5V22h10v-2.5A9 9 0 0016 3z"/>',
  shield:
    '<path d="M16 3l11 4v8c0 7-4.5 12-11 14C9.5 27 5 22 5 15V7z"/><path d="M11 16l4 4 7-8"/>',
} as const;

export type AdvantageIcon = keyof typeof advantageIcons;