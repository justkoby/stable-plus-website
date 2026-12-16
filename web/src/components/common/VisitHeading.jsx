import { site } from '../../../shared/site.js'

export default function VisitHeading({ as: Tag = 'h2' }) {
  const mark = 'Health Care'
  const index = site.legalName.indexOf(mark)
  const before = index === -1 ? `Visit ${site.legalName}` : `Visit ${site.legalName.slice(0, index)}`
  const keep = index === -1 ? '' : site.legalName.slice(index)
  return (
    <Tag>
      {before}
      {keep ? <span className="visit-name">{keep}</span> : null}
    </Tag>
  )
}
