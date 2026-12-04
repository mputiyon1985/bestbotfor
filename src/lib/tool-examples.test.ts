import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ToolExamples, YOUTUBE_EMBED_SANDBOX } from '@/components/tool-examples'
import { toolExampleCredit, toolExamplesFor, youtubeEmbedUrl } from './tool-examples'

describe('tool examples', () => {
  it('returns no examples for tools without a clip list', () => {
    expect(toolExamplesFor('burncaps')).toEqual([])
    expect(renderToStaticMarkup(createElement(ToolExamples, { slug: 'burncaps' }))).toBe('')
  })

  it('renders the three ClipFlux example clips without autoplay or eager media', () => {
    const examples = toolExamplesFor('clipflux')
    expect(examples).toHaveLength(3)
    expect(examples[0]).toMatchObject({ kind: 'youtube', videoId: 'sofR_VxD95s' })
    expect(examples[1]).toMatchObject({
      kind: 'video',
      title: 'Ancient humans keep time',
      src: 'https://api.clipflux.ai/storage/v1/object/public/public-media/examples/partner/ancient-humans-keep-time-720p.mp4',
    })
    expect(examples[2]).toMatchObject({
      kind: 'video',
      title: 'Kim Jong-il kidnapped a movie star',
      src: 'https://api.clipflux.ai/storage/v1/object/public/public-media/examples/partner/kim-jong-il-kidnapped-a-movie-star-720p.mp4',
    })

    const html = renderToStaticMarkup(createElement(ToolExamples, { slug: 'clipflux' }))
    expect(html).toContain('data-tool-examples="clipflux"')
    expect(html).toContain('Example clips')
    expect(html).toContain(youtubeEmbedUrl('sofR_VxD95s'))
    expect(html).toContain('www.youtube-nocookie.com/embed/sofR_VxD95s')
    expect(html).not.toContain('youtube.com/embed/')
    expect(html).toContain('loading="lazy"')
    expect(html).not.toContain('autoplay')
    expect(html).toContain('preload="none"')
    expect(html).toContain('controls')
    expect(html).toContain('ancient-humans-keep-time-720p.mp4')
    expect(html).toContain('kim-jong-il-kidnapped-a-movie-star-720p.mp4')
    expect(html).toContain('How to Make Faceless YouTube Videos on Autopilot with AI (Full Tutorial)')
    expect(html).toContain('Ancient humans keep time')
    expect(html).toContain('Kim Jong-il kidnapped a movie star')
    expect(toolExampleCredit('clipflux')).toBe('Example clips provided by ClipFlux')
    expect(html).toContain('Example clips provided by ClipFlux')
    expect(YOUTUBE_EMBED_SANDBOX).toBe('allow-scripts allow-same-origin allow-presentation')
    expect(YOUTUBE_EMBED_SANDBOX).not.toContain('allow-popups')
    expect(html).toContain(`sandbox="${YOUTUBE_EMBED_SANDBOX}"`)
    expect(html).toContain('www.youtube-nocookie.com/embed/sofR_VxD95s')
  })
})
