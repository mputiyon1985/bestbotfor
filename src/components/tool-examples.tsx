import { toolExamplesFor, youtubeEmbedUrl, type ToolExample } from '@/lib/tool-examples'

export function ToolExamples({ slug }: { slug: string }) {
  const examples = toolExamplesFor(slug)
  if (examples.length === 0) return null

  return (
    <section aria-labelledby="tool-examples" className="space-y-4" data-tool-examples={slug}>
      <h2 id="tool-examples" className="font-semibold text-3xl">
        Example clips
      </h2>
      <ul className="space-y-5">
        {examples.map((example) => (
          <li key={exampleKey(example)}>
            <figure className="space-y-2">
              <ExampleMedia example={example} />
              <figcaption className="text-sm text-muted">{example.title}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}

function ExampleMedia({ example }: { example: ToolExample }) {
  if (example.kind === 'youtube') {
    return (
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-line">
        <iframe
          src={youtubeEmbedUrl(example.videoId)}
          title={example.title}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full"
        />
      </div>
    )
  }

  return (
    <video
      controls
      preload="none"
      title={example.title}
      className="aspect-video w-full overflow-hidden rounded-2xl border border-line bg-black"
    >
      <source src={example.src} type="video/mp4" />
    </video>
  )
}

function exampleKey(example: ToolExample): string {
  return example.kind === 'youtube' ? `youtube:${example.videoId}` : example.src
}
