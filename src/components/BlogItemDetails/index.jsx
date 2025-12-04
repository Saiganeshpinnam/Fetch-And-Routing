import {useState, useEffect} from 'react'
import {useParams} from 'react-router'
import {ClipLoader} from 'react-spinners'

import './index.css'

const BlogItemDetails = () => {
  const [blogData, setBlogData] = useState({})
  const [isLoading, setIsLoading] = useState(true)
  const {id} = useParams()

  useEffect(() => {
    const getBlogItemData = async () => {
      const response = await fetch(`https://apis.ccbp.in/blogs/${id}`)
      const data = await response.json()
      const updatedData = {
        title: data.title,
        imageUrl: data.image_url,
        content: data.content,
        avatarUrl: data.avatar_url,
        author: data.author,
      }

      setBlogData(updatedData)
      setIsLoading(false)
    }

    getBlogItemData()
  }, [id])

  const renderBlogItemDetails = () => {
    const {title, imageUrl, content, avatarUrl, author} = blogData

    return (
      <div className="blog-info">
        <h1 className="blog-details-title">{title}</h1>

        <div className="author-details">
          <img className="author-pic" src={avatarUrl} alt={author} />
          <p className="details-author-name">{author}</p>
        </div>

        <img className="blog-image" src={imageUrl} alt={title} />
        <p className="blog-content">{content}</p>
      </div>
    )
  }

  return (
    <div className="blog-container">
      {isLoading ? (
        <div data-testid="loader">
          <ClipLoader color="#00bfff" size={50} />
        </div>
      ) : (
        renderBlogItemDetails()
      )}
    </div>
  )
}

export default BlogItemDetails
