import { useState } from 'react'
import PageHero from '../components/common/PageHero'
import { ArticleCard, FeaturedStory, HarmattanSeries } from '../components/hub/HubMedia'
import { harmattanEpisodes, publishedArticles } from '../../shared/site.js'
import { useTitle } from '../hooks/useTitle'

export default function HealthHub() {
  useTitle('Health hub')
  const items = publishedArticles()
  const categories = ['All', ...new Set(items.map((article) => article.category))]
  const [category, setCategory] = useState('All')
  const visible = items.filter((article) => category === 'All' || article.category === category)
  const featured = category === 'All'
    ? (items.find((article) => article.featured) || items.find((article) => article.youtubeId || article.video) || items[0])
    : null
  const rest = visible.filter((article) => article.slug !== featured?.slug)

  return (
    <>
      <PageHero
        eyebrow="Health hub"
        title="Knowledge for a healthier you"
        intro="Health education and media from Stable Plus Healthcare in Madina."
        image="/assets/community.webp"
        alt="Team with health education materials"
        crumbs={[{ label: 'Health hub' }]}
      />
      <section className="wrap" style={{ padding: '64px 0 90px' }}>
        {items.length === 0 ? (
          <p className="hub-empty">Notes and films from the centre will appear here.</p>
        ) : (
          <>
            <FeaturedStory article={featured} />
            {category === 'All' ? <HarmattanSeries episodes={harmattanEpisodes()} /> : null}
            <div className="filters" role="tablist" aria-label="Health hub categories">
              {categories.map((item) => (
                <button key={item} type="button" role="tab" aria-selected={category === item} className={category === item ? 'on' : undefined} onClick={() => setCategory(item)}>{item}</button>
              ))}
            </div>
            <div className="hub-list">
              {rest.map((article) => <ArticleCard key={article.slug} article={article} />)}
            </div>
          </>
        )}
      </section>
    </>
  )
}
