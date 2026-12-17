// The keys of the cached data. A key works as a prefix:
// invalidating QUERY_KEYS.company reloads every company.
export const QUERY_KEYS = {
  companies: ['companies'] as const,
  company: ['company'] as const,
  companyUsers: ['company-users'] as const,
}
