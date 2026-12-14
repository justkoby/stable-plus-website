import Breadcrumbs from './Breadcrumbs'

export default function PageHero({ eyebrow, title, intro, image, alt, crumbs = [], position }) {
  return (
    <section className="page-hero">
      <img src={image} alt={alt || ''} style={position ? { objectPosition: position } : undefined} />
      <div className="wrap copy">
        <Breadcrumbs items={crumbs} />
        {eyebrow ? <small>{eyebrow}</small> : null}
        <h1>{title}</h1>
        {intro ? <p>{intro}</p> : null}
      </div>
    </section>
  )
}
