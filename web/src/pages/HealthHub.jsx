import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/common/PageHero'
import { articles } from '../../shared/site.js'
import { useTitle } from '../hooks/useTitle'

const categories = ['All', ...new Set(articles.map((article) => article.category))]

export default function HealthHub() {
  useTitle('Health hub')
  const [category, setCategory] = useState('All')
  const visible = articles.filter((article) => category === 'All' || article.category === category)

  return (
    <>
      <PageHero
        eyebrow="Health hub"
        title="Notes from the centre"
        intro="A home for education Stable Plus already produces. Every note here is a draft until the team reviews it. None of it is personal medical advice."
        image="/assets/community.webp"
        alt="Team with health education materials"
        crumbs={[{ label: 'Health hub' }]}
      />
      <section className="wrap" style={{ padding: '64px 0 90px' }}>
        <p className="draft">Draft — pending clinical review</p>
        <div className="filters">
          {categories.map((item) => (
            <button key={item} type="button" className={category === item ? 'on' : undefined} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>
        <div className="hub-list">
          {visible.map((article) => (
            <Link key={article.slug} to={`/health-hub/${article.slug}`}>
              <img src={article.image} alt={article.alt} />
              <h3>{article.title}</h3>
              <p>{article.category}</p>
              <p>{article.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
