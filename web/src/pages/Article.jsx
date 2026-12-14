import { Link, useParams } from 'react-router-dom'
import PageHero from '../components/common/PageHero'
import { ArticleCard } from '../components/hub/HubMedia'
import { getArticle, publishedArticles } from '../../shared/site.js'
import { useTitle } from '../hooks/useTitle'
import NotFound from './NotFound'

export default function Article() {
  const { slug } = useParams()
  const article = getArticle(slug)
  useTitle(article ? article.title : 'Page not found')
  if (!article) return <NotFound />

  const related = publishedArticles()
    .filter((item) => item.slug !== article.slug && (item.category === article.category || article.related?.includes(item.slug)))
    .slice(0, 3)

  return (
    <>
      <PageHero
        eyebrow={article.category}
        title={article.title}
        intro={article.summary}
        image={article.image}
        alt={article.alt}
        crumbs={[{ label: 'Health hub', to: '/health-hub' }, { label: article.title }]}
      />
      <article className="wrap" style={{ padding: '64px 0 90px', maxWidth: 860 }}>
        {article.youtubeId ? (
          <div className="video-frame">
            <iframe
              title={article.title}
              src={`https://www.youtube-nocookie.com/embed/${article.youtubeId}`}
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : null}
        {article.video ? (
          <div className="video-frame">
            <video controls preload="none" poster={article.poster} playsInline>
              <source src={article.video} type="video/mp4" />
            </video>
          </div>
        ) : null}
        {article.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {related.length ? (
          <>
            <h2>Related</h2>
            <div className="hub-list">
              {related.map((item) => <ArticleCard key={item.slug} article={item} />)}
            </div>
          </>
        ) : null}
        <p><Link to="/health-hub">Back to the health hub</Link></p>
      </article>
    </>
  )
}
