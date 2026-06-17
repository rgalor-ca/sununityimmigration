import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './sanity/schemaTypes';

const projectId =
  process.env['SANITY_STUDIO_PROJECT_ID'] || process.env['VITE_SANITY_PROJECT_ID'] || 'abc123';
const dataset =
  process.env['SANITY_STUDIO_DATASET'] || process.env['VITE_SANITY_DATASET'] || 'production';

export default defineConfig({
  name: 'sun_unity_immigration',
  title: 'Sun Unity Immigration',
  projectId,
  dataset,
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
});
