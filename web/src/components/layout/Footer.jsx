import { MapPin } from 'lucide-react'
import { visitColumns } from '../../../shared/site.js'
import VisitHeading from '../common/VisitHeading.jsx'

export default function Footer() {
  return (
    <footer id="visit">
      <div className="wrap">
        <VisitHeading />
        <div className="foot">
          {visitColumns.map((column) => (
            <div key={column.title}>
              <b>{column.title}</b>
              <p>
                {column.lines.map((line, index) => (
                  <span key={line}>{index > 0 ? <br /> : null}{line}</span>
                ))}
              </p>
              {column.map ? (
                <a href={column.map} target="_blank" rel="noopener noreferrer"><MapPin aria-hidden="true" /> Open Google Maps</a>
              ) : null}
              {column.phone ? (
                <a href={`tel:${column.phone.tel}`}>{column.phone.display}</a>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </footer>
  )
}
