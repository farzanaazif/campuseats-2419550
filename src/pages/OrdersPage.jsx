import { Link } from 'react-router'
import { useMyOrders } from '../hooks/useMyOrders.js' // Custom hook that listens live to only this student's orders from Firestore
import { Loading, ErrorMessage } from '../components/Status.jsx' // Reusable loading and error UI components from Week 4
import OrderStatus from '../components/OrderStatus.jsx' // Live status tracker component (Received → Preparing → Ready → Collected)
import OrderActions from '../components/OrderActions.jsx'

function OrdersPage() {
  // Replaces the old useCart().orders — now fetches real-time orders for the logged-in user
  const { orders, loading, error } = useMyOrders()

  // Show loading indicator while waiting for the first Firestore snapshot
  if (loading) return <Loading />
  // Show error message if the Firestore subscription fails
  if (error) return <ErrorMessage message={error} />

  // Empty state: show a link back to the home page to browse vendors
  if (orders.length === 0) {
    return (
      <section>
        <h2 className="section-title">My orders</h2>
        <p className="muted">
          No orders yet. <Link to="/">Browse vendors</Link>
        </p>
      </section>
    )
  }

  return (
    <section>
      <h2 className="section-title">My orders</h2>
      <p className="muted">Status updates appear here live.</p>

      <ul className="order-list">
        {orders.map((order) => (
          <li key={order.id} className="card">
            {/* Vendor name and pickup time */}
            <p className="cart-name">
              {order.vendorName} · pickup {order.pickupTime}
            </p>

            {/* List of items in this order: e.g. "2× Nasi Lemak, 1× Teh Tarik" */}
            <p className="muted">
              {order.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
            </p>

            {/* Created timestamp: serverTimestamp() can be null briefly right after placing;
                fallback to 'just now' prevents a crash on .toDate() */}
            <p className="muted">
              Placed {order.createdAt
                ? order.createdAt.toDate().toLocaleString('en-MY')
                : 'just now'}
            </p>

            {/* Order total formatted to 2 decimal places */}
            <p className="price">RM {order.total.toFixed(2)}</p>

            {/* Live status tracker pills that update without refreshing */}
            <OrderStatus status={order.status} />
            {order.status === 'Received' && <OrderActions order={order} />}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default OrdersPage