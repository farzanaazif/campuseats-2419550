import { useEffect, useState } from 'react'
import { subscribeToVendor, subscribeToMenuSearch } from '../services/vendors.js'
 
// One vendor plus its menu, both live. Two listeners, so two cleanups.
export function useVendor(vendorId, word = '') {
  const [vendor, setVendor] = useState(undefined) // undefined = loading, null = not found
  const [menu, setMenu] = useState([])
  const [error, setError] = useState(null)
 
  useEffect(() => {
    const stopVendor = subscribeToVendor(vendorId, setVendor, (err) =>
      setError(err.message),
    )
    return () => stopVendor()
  }, [vendorId])

  useEffect(() => {
    const stopMenu = subscribeToMenuSearch(vendorId, word, setMenu, (err) =>
      setError(err.message),
    )
    return () => stopMenu()
  }, [vendorId, word])

  return { vendor, menu, loading: vendor === undefined && !error, error }
}