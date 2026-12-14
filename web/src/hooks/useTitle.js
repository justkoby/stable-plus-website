import { useEffect } from 'react'

export function useTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} | Stable Plus Healthcare`
      : 'Stable Plus Healthcare | Madina, Accra'
  }, [title])
}
