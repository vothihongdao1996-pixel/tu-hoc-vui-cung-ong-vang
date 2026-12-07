export function getGeneratedGameArtwork(gameId: string): string {
  const match = gameId.match(/^(math|tv)-(\d+)$/);
  if (!match) return `/assets/games/${gameId}.svg`;

  const [, subject, rawNumber] = match;
  return `/assets/games/generated/${subject}-${rawNumber.padStart(2, '0')}.webp`;
}
