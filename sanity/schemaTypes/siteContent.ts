import { defineField, defineType } from 'sanity';

const stringEntry = defineField({
  name: 'strings',
  title: 'Editable UI text',
  type: 'array',
  of: [
    {
      type: 'object',
      fields: [
        defineField({ name: 'key', title: 'Template key', type: 'string', validation: (rule) => rule.required() }),
        defineField({ name: 'value', title: 'Text value', type: 'text', rows: 2, validation: (rule) => rule.required() }),
      ],
      preview: {
        select: { title: 'key', subtitle: 'value' },
      },
    },
  ],
});

const navItem = {
  type: 'object',
  fields: [
    defineField({ name: 'label', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'href', type: 'string', validation: (rule) => rule.required() }),
  ],
};

const serviceItem = {
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'category', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'description', type: 'text', rows: 3 }),
    defineField({ name: 'tags', type: 'array', of: [{ type: 'string' }] }),
  ],
};

const stringArrayField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [{ type: 'string' }],
  });

const titleDescription = {
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'description', type: 'text', rows: 3 }),
  ],
};

const pathway = {
  type: 'object',
  fields: [
    defineField({ name: 'country', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'imageUrl', title: 'Fallback image URL', type: 'url' }),
    defineField({ name: 'summary', type: 'text', rows: 3 }),
  ],
};

const consultant = {
  type: 'object',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'role', type: 'string' }),
    defineField({ name: 'image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'imageUrl', title: 'Fallback image URL', type: 'url' }),
    defineField({ name: 'bio', type: 'text', rows: 4 }),
  ],
};

export const siteContent = defineType({
  name: 'siteContent',
  title: 'Site content',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      initialValue: 'Sun Unity Immigration',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      initialValue: { current: 'sun-unity' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'contact',
      type: 'object',
      fields: [
        defineField({ name: 'phoneDisplay', type: 'string' }),
        defineField({ name: 'phoneHref', type: 'string' }),
        defineField({ name: 'googleReviewUrl', type: 'url' }),
        defineField({ name: 'facebookUrl', type: 'url' }),
        defineField({ name: 'whatsappUrl', type: 'url' }),
      ],
    }),
    defineField({ name: 'logo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'logoUrl', title: 'Fallback logo URL', type: 'url' }),
    defineField({ name: 'credentialImage', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'credentialImageUrl', title: 'Fallback credential image URL', type: 'url' }),
    defineField({ name: 'contactImage', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'contactImageUrl', title: 'Fallback contact image URL', type: 'url' }),
    stringEntry,
    defineField({ name: 'navItems', type: 'array', of: [navItem] }),
    defineField({ name: 'serviceCategories', type: 'array', of: [{ type: 'string' }] }),
    defineField({
      name: 'formOptions',
      title: 'Assessment and calculator options',
      type: 'object',
      fields: [
        stringArrayField('assessmentGoals', 'Assessment goals'),
        stringArrayField('assessmentDestinations', 'Assessment destinations'),
        stringArrayField('assessmentStatuses', 'Assessment statuses'),
        stringArrayField('assessmentTimelines', 'Assessment timelines'),
        defineField({
          name: 'educationScores',
          title: 'CRS education score options',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'label', type: 'string', validation: (rule) => rule.required() }),
                defineField({ name: 'value', type: 'number', validation: (rule) => rule.required() }),
              ],
            },
          ],
        }),
      ],
    }),
    defineField({ name: 'services', type: 'array', of: [serviceItem] }),
    defineField({ name: 'whyItems', title: 'Why work with us cards', type: 'array', of: [titleDescription] }),
    defineField({
      name: 'fees',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'service', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'range', type: 'string' }),
            defineField({ name: 'note', type: 'text', rows: 2 }),
          ],
        },
      ],
    }),
    defineField({
      name: 'insights',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'type', type: 'string' }),
            defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'description', type: 'text', rows: 3 }),
          ],
        },
      ],
    }),
    defineField({ name: 'pathways', type: 'array', of: [pathway] }),
    defineField({
      name: 'workProcess',
      title: 'Process steps',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'number', type: 'string' }),
            defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'description', type: 'text', rows: 3 }),
          ],
        },
      ],
    }),
    defineField({ name: 'consultants', type: 'array', of: [consultant] }),
    defineField({
      name: 'reviews',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'name', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'quote', type: 'text', rows: 4 }),
          ],
        },
      ],
    }),
    defineField({
      name: 'faqs',
      title: 'FAQs',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'question', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'answer', type: 'text', rows: 3 }),
          ],
        },
      ],
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'slug.current' },
  },
});
