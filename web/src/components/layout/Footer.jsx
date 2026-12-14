import { MapPin } from 'lucide-react'
import { site } from '../../../shared/site.js'

export default function Footer() {
  return (
    <footer id="visit">
      <div className="wrap">
        <h2>Visit Stable Plus</h2>
        <div className="foot">
          <div>
            <b>{site.place}</b>
            <p>{site.address}</p>
            <a href={site.maps} target="_blank" rel="noopener noreferrer"><MapPin aria-hidden="true" /> Open Google Maps</a>
          </div>
          <div>
            <b>Healthcare centre</b>
            <p>{site.hours.centre[0]}<br />{site.hours.centre[1]}</p>
            <a href={`tel:${site.phones.centre.tel}`}>{site.phones.centre.display}</a>
          </div>
          <div>
            <b>Pharmacy</b>
            <p>{site.hours.pharmacy[0]}<br />{site.hours.pharmacy[1]}</p>
            <a href={`tel:${site.phones.pharmacy.tel}`}>{site.phones.pharmacy.display}</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
