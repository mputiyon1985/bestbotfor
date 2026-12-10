import type { TaskSeed } from '@/lib/catalog-types'

export const taskSeeds: TaskSeed[] = [
  { slug: 'coding', name: 'Write code', category: 'Development', description: 'Edit, explain, and generate code in a project you already have.' },
  { slug: 'vibe-coding', name: 'Build an app from a prompt', category: 'Development', description: 'Describe an app and get a working project.' },
  { slug: 'chat', name: 'Chat and brainstorm', category: 'General', description: 'Talk through ideas with a general assistant.' },
  { slug: 'research', name: 'Research a question', category: 'General', description: 'Get sourced answers and follow-up questions.' },
  { slug: 'video', name: 'Make a video', category: 'Media', description: 'Generate or edit video, including talking-head clips.' },
  { slug: 'voice', name: 'Create a voiceover', category: 'Media', description: 'Turn text into speech or shape a voice.' },
  { slug: 'images', name: 'Generate images', category: 'Media', description: 'Create pictures, concept art, or marketing visuals.' },
  { slug: 'design', name: 'Design a layout', category: 'Design', description: 'Make pages, slides, or social graphics.' },
  { slug: 'writing', name: 'Write marketing copy', category: 'Writing', description: 'Draft posts, emails, and longer copy.' },
  { slug: 'seo', name: 'Improve SEO', category: 'Writing', description: 'Plan pages and on-page search content.' },
  { slug: 'automation', name: 'Automate a workflow', category: 'Automation', description: 'Connect apps and run the steps without babysitting them.' },
  { slug: 'agents', name: 'Build an agent', category: 'Automation', description: 'Give software a job it can repeat.' },
  { slug: 'meetings', name: 'Take meeting notes', category: 'Productivity', description: 'Transcribe a call and pull out action items.' },
  { slug: 'music', name: 'Make music', category: 'Media', description: 'Generate songs or instrumentals from a prompt.' },
  { slug: 'games', name: 'Make game assets', category: 'Games', description: 'Create characters, environments, or dialogue for a game.' },
  { slug: 'websites', name: 'Build a website', category: 'Design', description: 'Publish a site with layout, content, and hosting.' },
  { slug: 'backend', name: 'Add a backend', category: 'Development', description: 'Store data and APIs behind an app.' },
]
