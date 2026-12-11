export const githubUser = 'shivanik8797';
export const githubUrl = `https://github.com/${githubUser}`;
export const defaultProfile = {
    name: 'Shivani Kumari',
    headline: 'Developer. Creator. Problem solver.',
    bio: 'I enjoy turning ideas into useful software and exploring how thoughtful design and technology can work together.',
    githubUrl,
    linkedinUrl: 'https://www.linkedin.com/in/shivani-kumari-142035388',
    email: '', photoUrl: '', resumeUrl: '',
};
// Repository names previously identified for this account; details are fetched from GitHub.
export const repositoryNames = ['SmartStock', 'Bill-Buddy', 'Agrinexus', 'GlitchLens-AI', 'decodelabs_tasks', 'decodelabs-task2'];
// Offline repository index, based on the previously identified public repository names.
export const fallbackProjects = repositoryNames.map((name, index) => ({
    id: `repo-${name.toLowerCase()}`,
    slug: name.toLowerCase(),
    title: ({ 'Bill-Buddy': 'BillBuddy', 'GlitchLens-AI': 'GlitchLens AI', 'decodelabs_tasks': 'DecodeLabs Tasks', 'decodelabs-task2': 'DecodeLabs Task 2' })[name] || name,
    description: 'Explore the source code and project documentation on GitHub.',
    category: 'Software',
    technologies: [],
    githubUrl: `${githubUrl}/${name}`,
    featured: index < 4,
}));
export const emptyPortfolio = { profile: defaultProfile, projects: [], skills: [], experience: [], education: [], certificates: [] };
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
