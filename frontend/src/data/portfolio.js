import personalContent from './personal-content.json';
export const githubUser = 'shivanik8797';
export const githubUrl = `https://github.com/${githubUser}`;
export const defaultProfile = personalContent.profile;
export const repositoryNames = ['SmartStock', 'Bill-Buddy', 'Agrinexus', 'GlitchLens-AI', 'decodelabs_tasks', 'decodelabs-task2'];
export const fallbackProjects = personalContent.projects;
export const emptyPortfolio = personalContent;
export function safeUrl(value) {
  if (typeof value !== 'string' || !value.trim())
    return '';
  if (value.startsWith('/') && !value.startsWith('//') && !value.includes(String.fromCharCode(92)))
    return value;
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
  }
  catch {
    return '';
  }
}
export function repoProject(repo) {
  return {
    id: String(repo.id), slug: repo.name.toLowerCase(), title: repo.name.replaceAll('-', ' '),
    description: repo.description || 'Explore the source code and project documentation on GitHub.',
    category: repo.language || 'Other', technologies: [...new Set([repo.language, ...(repo.topics || [])].filter(Boolean))].slice(0, 5),
    githubUrl: repo.html_url, liveUrl: safeUrl(repo.homepage), updatedAt: repo.updated_at,
    featured: repositoryNames.slice(0, 4).some(name => name.toLowerCase() === repo.name.toLowerCase()),
    stars: repo.stargazers_count || 0,
  };
}
