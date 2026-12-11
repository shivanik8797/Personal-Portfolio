import { HttpError } from './errors.js';

const text = (max = 300, required = false) => ({ kind: 'text', max, required });
const url = (asset = false) => ({ kind: 'url', asset });
const array = (asset = false) => ({ kind: 'array', asset });
const email = (required = false) => ({ kind: 'email', required });

export const schemas = {
  profile: {
    name: text(100, true), headline: text(200), bio: text(4000), about: text(8000),
    location: text(150), availability: text(1000), email: email(),
    githubUrl: url(), linkedinUrl: url(), photoUrl: url(true), resumeUrl: url(true),
  },
  projects: {
    slug: { kind: 'slug', required: true }, title: text(180, true),
    description: text(4000, true), category: text(120, true), technologies: array(),
    githubUrl: url(), liveUrl: url(), imageUrl: url(true), featured: { kind: 'boolean' },
    problem: text(8000), solution: text(8000), contribution: text(8000),
    architecture: text(8000), outcome: text(8000), ownership: text(180),
    displayOrder: { kind: 'order' }, screenshots: array(true),
  },
  skills: { name: text(120, true), category: text(120, true) },
  experience: {
    title: text(180, true), organization: text(180, true), startDate: text(100, true),
    endDate: text(100), description: text(8000),
  },
  education: {
    title: text(200, true), institution: text(300, true), startDate: text(100),
    endDate: text(100), description: text(8000),
  },
  certificates: {
    title: text(300, true), issuer: text(300, true), type: text(100),
    description: text(4000), date: text(100), imageUrl: url(true), credentialUrl: url(),
  },
  contact: { name: text(100, true), email: email(true), subject: text(200, true), message: text(5000, true) },
  login: { email: email(true), password: { kind: 'password', required: true } },
  message: { read: { kind: 'boolean', required: true } },
  analytics: { type: text(40, true), path: text(400, true) },
};

function invalid(field, reason) {
  throw new HttpError(400, `${field}: ${reason}`);
}

export function safeAssetOrUrl(value, asset = false) {
  if (typeof value !== 'string' || value.length > 2048 || /[\x00-\x20\x7f\\]/.test(value)) return false;
  if (asset && /^\/(images|resume)\/[A-Za-z0-9_./-]+$/.test(value)) {
    return value.split('/').slice(1).every(part => part && part !== '.' && part !== '..');
  }
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' && Boolean(parsed.hostname) && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}

export function validate(resource, body, { partial = false, preserveUndatedExperience = false } = {}) {
  const schema = schemas[resource];
  if (!schema || !body || typeof body !== 'object' || Array.isArray(body)) {
    throw new HttpError(400, 'Expected a JSON object.');
  }
  const result = {};
  for (const key of Object.keys(body)) {
    if (!Object.hasOwn(schema, key)) invalid(key, 'unknown field');
  }
  for (const [field, rule] of Object.entries(schema)) {
    if (!Object.hasOwn(body, field)) {
      if (!partial && rule.required) invalid(field, 'required');
      continue;
    }
    let value = body[field];
    if (rule.kind === 'boolean') {
      if (typeof value !== 'boolean') invalid(field, 'must be true or false');
    } else if (rule.kind === 'array') {
      if (!Array.isArray(value) || value.length > 100) invalid(field, 'expected an array with at most 100 entries');
      value = value.map(item => {
        if (typeof item !== 'string' || !item.trim()) invalid(field, 'invalid array entry');
        item = item.trim();
        if (rule.asset ? !safeAssetOrUrl(item, true) : item.length > 120) invalid(field, 'invalid array entry');
        return item;
      });
    } else {
      if (typeof value !== 'string') invalid(field, 'expected text');
      if (rule.kind !== 'password') value = value.trim();
      if (rule.required && !value && !(preserveUndatedExperience && resource === 'experience' && field === 'startDate')) {
        invalid(field, 'required');
      }
      switch (rule.kind) {
        case 'text': if (value.length > rule.max) invalid(field, `maximum ${rule.max} characters`); break;
        case 'email': if (value && (value.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) invalid(field, 'invalid email'); break;
        case 'password': if (value.length > 128) invalid(field, 'too long'); break;
        case 'url': if (value && !safeAssetOrUrl(value, rule.asset)) invalid(field, 'invalid URL'); break;
        case 'slug': if (value.length > 100 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) invalid(field, 'use lowercase letters, numbers and hyphens'); break;
        case 'order': if (value && (!/^\d{1,4}$/.test(value) || Number(value) < 1)) invalid(field, 'use 1–9999'); break;
      }
    }
    result[field] = value;
  }
  if (partial && Object.keys(result).length === 0) throw new HttpError(400, 'No fields to update.');
  return result;
}

export const analyticsTypes = new Set(['page_view', 'project_view', 'resume_download']);
