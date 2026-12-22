import { allBlogs } from 'contentlayer/generated'
import HeaderBar from './HeaderBar'

const Header = () => {
  const isProduction = process.env.NODE_ENV === 'production'
  const postCount = allBlogs.filter((post) => (isProduction ? post.draft !== true : true)).length
  return <HeaderBar postCount={postCount} />
}

export default Header
