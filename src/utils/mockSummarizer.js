export const VIBES = {
  professional: "Professional",
  genz: "Gen-Z / Slang",
  bullets: "Executive Bullet Points"
};

export function generateVibeSummary(url, vibe) {
  const mockDatabase = {
    professional: "The provided manuscript delineates critical market shifts and strategic imperatives. Key operational performance indicators suggest sustained growth, necessitating immediate executive alignment and resource allocation to optimize long-term asset yields.",
    genz: "No cap, this article is a whole mood. They basically said the market is cooking right now, but if the team doesn't lock in and fix their main stack, it's going to be a major L. High key needs an immediate vibe check. Period.",
    bullets: "• Strategic alignment is currently failing across core operational verticals.\n• Market tailwinds provide a temporary 12-month runway.\n• Recommendation: Immediate restructuring of Q3 deliverables."
  };

  return mockDatabase[vibe] || mockDatabase.professional;
}