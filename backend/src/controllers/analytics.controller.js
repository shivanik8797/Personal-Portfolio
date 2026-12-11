import { validate, analyticsTypes } from '../utils/validators.js';
import { HttpError } from '../utils/errors.js';

export const analytics = prisma => async (req, res) => {
  const { type, path } = validate('analytics', req.body);
  if (!analyticsTypes.has(type)) throw new HttpError(400, 'Unsupported analytics event.');
  // Do not store arbitrary paths, query strings, IP addresses or visitor identifiers.
  let canonical = ['/','/projects','/resume'].includes(path) ? path : '/other';
  const match = /^\/projects\/([a-z0-9-]{1,100})$/.exec(path);
  if (match) {
    const project = await prisma.project.findUnique({ where: { slug: match[1] }, select: { slug: true } });
    if (project) canonical = `/projects/${project.slug}`;
  }
  if (type === 'resume_download' && canonical !== '/resume') throw new HttpError(400, 'Invalid resume event.');
  if (type === 'project_view' && !canonical.startsWith('/projects/')) throw new HttpError(400, 'Unknown project.');
  await prisma.analyticsEvent.create({ data: { type, path: canonical } });
  res.status(204).end();
};
