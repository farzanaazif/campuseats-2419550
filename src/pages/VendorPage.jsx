import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
 
function VendorPage() {
  const { id } = useParams()
    const [word, setWord] = useState('')
  const { vendor, menu, loading, error } = useVendor(id, word)

 
  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => 
window.location.reload()} />
  if (!vendor) return <p>Vendor not found. <Link to="/">Back to vendors</Link></p>
 
  // Each cart line must know its vendor, so orders can be split per vendor.
  const items = menu.map((item) => ({ ...item, vendorName: vendor.name, vendorOwnerUid: vendor.ownerUid ?? null,}))
 
  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · {vendor.openHours}</p>
      <input
        type="search"
        placeholder="Search menu"
        value={word}
        onChange={(e) => setWord(e.target.value)}
        aria-label="Search menu"
      />
      <MenuList items={items} />
    </section>
  )
}
 
export default VendorPage