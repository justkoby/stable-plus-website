import { ChevronRight } from 'lucide-react'
import { getService, quickServices } from '../../../shared/site.js'
import { useBooking } from '../../context/BookingContext'
import { ServiceIcon } from '../common/Icons'

export default function QuickServices() {
  const { openBooking } = useBooking()
  return (
    <div className="wrap quick" id="services">
      {quickServices.map((slug) => {
        const service = getService(slug)
        return (
          <button key={slug} type="button" onClick={() => openBooking({ serviceId: slug })}>
            <ServiceIcon name={service.icon} />
            {service.slug === 'kidney-centre' ? 'Kidney care' : service.name}
            <ChevronRight />
          </button>
        )
      })}
    </div>
  )
}
