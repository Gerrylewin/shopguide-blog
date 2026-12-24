import { allBlogs } from 'contentlayer/generated'
import { llmsFullTxt } from '@/lib/app-markdown'

export const dynamic = 'force-static'

export function GET() {
  return new Response(llmsFullTxt(allBlogs), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
