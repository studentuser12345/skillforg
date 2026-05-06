export default function sitemap() {
  const baseUrl = 'https://skillforge.com';
  
  const routes = [
    '',
    '/auth/login',
    '/auth/register',
    '/student/dashboard',
    '/student/assignments',
    '/student/submissions',
    '/student/profile',
    '/trainer/dashboard',
    '/trainer/assignments',
    '/trainer/submissions',
    '/trainer/profile',
    '/admin/dashboard',
    '/admin/users',
    '/admin/reports',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: route === '' ? 1 : 0.8,
  }));

  return routes;
}
