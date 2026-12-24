import { allBlogs } from 'contentlayer/generated'
import { SITE_URL } from '@/data/apps'
import { postMarkdown } from '@/lib/app-markdown'

export const dynamic = 'force-static'

export function generateStaticParams() {
  return allBlogs.filter((post) => post.draft !== true).map((post) => ({ slug: post.slug }))
}

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params
  const post = allBlogs.find((item) => item.slug === slug && item.draft !== true)
  if (!post) {
    return new Response('Not found', { status: 404 })
  }

  return new Response(postMarkdown(post), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      Link: `<${SITE_URL}/${post.path}>; rel="canonical"`,
    },
  })
}
