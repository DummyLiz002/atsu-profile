/** Text limits, mirrored in firestore.rules. */
export const limits = {
  title: 24,
  description: 60,
  url: 500,
  name: 40,
  bio: 120,
} as const
