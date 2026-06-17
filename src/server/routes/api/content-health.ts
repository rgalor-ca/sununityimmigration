import { defineEventHandler } from 'h3';

export default defineEventHandler(() => ({
  cms: 'sanity',
  status: 'configured-by-environment',
}));
