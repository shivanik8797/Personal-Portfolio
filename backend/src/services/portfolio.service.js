import { HttpError } from '../utils/errors.js';

export const resources = Object.freeze({
  projects: 'project', skills: 'skill', experience: 'experience',
  education: 'education', certificates: 'certificate',
});

export function delegate(prisma, resource) {
  if (!Object.hasOwn(resources, resource)) throw new HttpError(404, 'Unknown resource.');
  return prisma[resources[resource]];
}

export function publicRecord(row) {
  const { sortOrder, ...record } = row;
  return record;
}

export async function listRecords(prisma, resource) {
  const rows = await delegate(prisma, resource).findMany({ orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }] });
  if (resource === 'projects') {
    rows.sort((a, b) => (Number(a.displayOrder) || 9999) - (Number(b.displayOrder) || 9999));
  }
  return rows.map(publicRecord);
}

export async function getProfile(prisma) {
  const profile = await prisma.profile.findUnique({ where: { id: 'main' } });
  if (!profile) throw new HttpError(503, 'Portfolio is not initialized. Run the database seed.');
  const { id, ...data } = profile;
  return data;
}

export async function getPortfolio(prisma) {
  const [profile, ...lists] = await Promise.all([
    getProfile(prisma), ...Object.keys(resources).map(resource => listRecords(prisma, resource)),
  ]);
  return { profile, ...Object.fromEntries(Object.keys(resources).map((key, index) => [key, lists[index]])) };
}
