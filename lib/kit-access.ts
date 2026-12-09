// Kits other than Electrical are still being designed. They only open on the
// local development server; every deployment (production and previews) hides them.
export const inDevelopmentKitsVisible = process.env.NODE_ENV === 'development'
