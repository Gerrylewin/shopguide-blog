import { FLAGSHIP_URL } from '@/data/apps'
import { flagshipMarkdown } from '@/lib/app-markdown'

export const dynamic = 'force-static'

export function GET() {
  return new Response(flagshipMarkdown(), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      Link: `<${FLAGSHIP_URL}>; rel="canonical"`,
    },
  })
}
