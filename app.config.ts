// Public, build-time configuration. Keep identifiers stable across upgrades.
export const app = {
  id: 'family-app',
  name: 'Family App',
  shortName: 'Family App',
  description: 'Private household and family accounts',
  child: { path: '/home', title: 'Home', link: 'My home' },
  proxyKey: 'FAMILY_APP_API_PROXY_TARGET',
  localDevelopmentKey: 'FAMILY_APP_LOCAL_DEVELOPMENT',
  tableKey: 'FAMILY_APP_TABLE_NAME',
  metricsNamespace: 'FamilyApp/Api',
} as const;
