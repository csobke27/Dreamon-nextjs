import {UserIcon} from '@sanity/icons/User'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const teamInterviewType = defineType({
  name: 'teamInterview',
  title: 'Team Interview',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
        name: 'profilePicture',
        title: 'Profile Picture',
        type: 'image',
    }),
    defineField({
      name: 'questions',
      title: 'Questions and responses',
      description: 'Add as many interview questions and responses as needed.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'teamInterviewQuestion',
          title: 'Question and response',
          fields: [
            defineField({
              name: 'question',
              title: 'Question',
              type: 'text',
              rows: 2,
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'response',
              title: 'Response',
              description: 'Write a response and add images inline using the editor toolbar.',
              type: 'blockContent',
              validation: (rule) => rule.required().min(1),
            }),
          ],
          preview: {
            select: {title: 'question'},
            prepare: ({title}) => ({title: title || 'Question and response'}),
          },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'order',
      title: 'Order',
      type: 'number',
      initialValue: 0,
      validation: (rule) => rule.required().integer().min(0),
    }),
    defineField({
      name: 'isActive',
      title: 'Is active',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'name',
      media: 'profilePicture',
      order: 'order',
      isActive: 'isActive'
    },
    prepare({title, media, order, isActive}) {
      return {
        title: `${title} (${order})`,
        media: media,
        subtitle: isActive ? 'Active' : 'Inactive',
      }
    }
  }
})
