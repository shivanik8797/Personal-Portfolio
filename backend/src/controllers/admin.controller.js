import { validate } from '../utils/validators.js';
import { getProfile, delegate, listRecords, publicRecord } from '../services/portfolio.service.js';

export const dashboard = prisma => async (req, res) => {
  const [projects, pageViews, messages, resumeDownloads] = await Promise.all([
    prisma.project.count(), prisma.analyticsEvent.count({ where: { type: 'page_view' } }),
    prisma.message.count(), prisma.analyticsEvent.count({ where: { type: 'resume_download' } }),
  ]);
  res.json({ projects, pageViews, messages, resumeDownloads });
};

export const profile = prisma => async (req, res) => res.json(await getProfile(prisma));

export const updateProfile = prisma => async (req, res) => {
  const data = validate('profile', req.body, { partial: true });
  await prisma.profile.update({ where: { id: 'main' }, data });
  res.json(await getProfile(prisma));
};

export const list = prisma => async (req, res) => res.json(await listRecords(prisma, req.params.resource));

export const create = prisma => async (req, res) => {
  const resource = req.params.resource;
  const model = delegate(prisma, resource);
  const data = validate(resource, req.body);
  const row = await model.create({ data });
  res.status(201).json(publicRecord(row));
};

export const update = prisma => async (req, res) => {
  const resource = req.params.resource;
  const model = delegate(prisma, resource);
  const data = validate(resource, req.body, { partial: true });
  const row = await model.update({ where: { id: req.params.id }, data });
  res.json(publicRecord(row));
};

export const remove = prisma => async (req, res) => {
  await delegate(prisma, req.params.resource).delete({ where: { id: req.params.id } });
  res.status(204).end();
};

export const messages = prisma => async (req, res) => {
  res.json(await prisma.message.findMany({ orderBy: { createdAt: 'desc' } }));
};

export const updateMessage = prisma => async (req, res) => {
  const data = validate('message', req.body);
  res.json(await prisma.message.update({ where: { id: req.params.id }, data }));
};

export const removeMessage = prisma => async (req, res) => {
  await prisma.message.delete({ where: { id: req.params.id } });
  res.status(204).end();
};
