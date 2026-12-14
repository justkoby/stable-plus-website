import { createContext, useContext, useMemo, useState } from 'react'
import BookingDialog from '../components/booking/BookingDialog'

const BookingContext = createContext(null)

export function BookingProvider({ children }) {
  const [request, setRequest] = useState(null)

  const value = useMemo(() => ({
    request,
    openBooking(preset = {}) {
      setRequest({
        serviceId: preset.serviceId || 'ultrasound',
        offeringId: preset.offeringId || '',
        image: preset.image || '',
      })
    },
    closeBooking() {
      setRequest(null)
    },
  }), [request])

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingDialog />
    </BookingContext.Provider>
  )
}

export function useBooking() {
  return useContext(BookingContext)
}
