import { Link } from 'react-router-dom'
import { ArrowRight, Play } from 'lucide-react'

export function ArticleCard({ article }) {
  const playable = Boolean(article.youtubeId || article.video)
  return (
    <Link className="hub-card" to={`/health-hub/${article.slug}`}>
      <span className="hub-card-media">
        <img src={article.image} alt={article.alt} />
        {playable ? <span className="play" aria-hidden="true"><Play /></span> : null}
      </span>
      <p className="hub-kicker">{article.category}</p>
      <h3>{article.title}</h3>
      <p>{article.summary}</p>
    </Link>
  )
}

export function FeaturedStory({ article }) {
  if (!article) return null
  const playable = Boolean(article.youtubeId || article.video)
  return (
    <article className="featured">
      <Link className="hub-card" to={`/health-hub/${article.slug}`}>
        <span className="hub-card-media">
          <img src={article.image} alt={article.alt} />
          {playable ? <span className="play" aria-hidden="true"><Play /></span> : null}
        </span>
      </Link>
      <div>
        <p className="hub-kicker">{article.category}</p>
        <h2>{article.title}</h2>
        <p>{article.summary}</p>
        <Link className="btn" to={`/health-hub/${article.slug}`}>Read <ArrowRight /></Link>
      </div>
    </article>
  )
}

export function HarmattanSeries({ episodes }) {
  if (!episodes?.length) return null
  return (
    <section className="series">
      <p className="hub-kicker">Harmattan health tips</p>
      <h2>Seasonal notes from the pharmacy.</h2>
      <div className="series-row">
        {episodes.map((episode) => <ArticleCard key={episode.slug} article={episode} />)}
      </div>
    </section>
  )
}
