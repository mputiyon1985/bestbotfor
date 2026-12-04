/** Example media shown on a tool page. Keep this list small so pages stay light. */
export type YoutubeExample = {
  kind: 'youtube'
  title: string
  videoId: string
}

export type VideoExample = {
  kind: 'video'
  title: string
  src: string
}

export type ToolExample = YoutubeExample | VideoExample

export const TOOL_EXAMPLES = {
  clipflux: [
    {
      kind: 'youtube',
      title: 'How to Make Faceless YouTube Videos on Autopilot with AI (Full Tutorial)',
      videoId: 'sofR_VxD95s',
    },
    {
      kind: 'video',
      title: 'Ancient humans keep time',
      src: 'https://api.clipflux.ai/storage/v1/object/public/public-media/examples/partner/ancient-humans-keep-time-720p.mp4',
    },
    {
      kind: 'video',
      title: 'Kim Jong-il kidnapped a movie star',
      src: 'https://api.clipflux.ai/storage/v1/object/public/public-media/examples/partner/kim-jong-il-kidnapped-a-movie-star-720p.mp4',
    },
  ],
} as const satisfies Record<string, readonly ToolExample[]>

export const TOOL_EXAMPLE_CREDITS: Record<string, string> = {
  clipflux: 'Example clips provided by ClipFlux',
}

export function toolExamplesFor(slug: string): readonly ToolExample[] {
  return (TOOL_EXAMPLES as Record<string, readonly ToolExample[]>)[slug] ?? []
}

export function toolExampleCredit(slug: string): string | undefined {
  return TOOL_EXAMPLE_CREDITS[slug]
}

export function youtubeEmbedUrl(videoId: string): string {
  return `https://www.youtube-nocookie.com/embed/${videoId}`
}
