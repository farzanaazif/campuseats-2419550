import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import {
  subscribeToMenu,
  addMenuItem,
  setItemAvailable,
  deleteMenuItem,
  updateItemKeywords,
} from '../services/vendors.js'

const EMPTY = {
  name: '',
  description: '',
  price: '',
  category: '',
  photoUrl: '',
  keywords: '',
}

function parseKeywords(text) {
  return text
    .split(',')
    .map((w) => w.trim().toLowerCase())
    .filter(Boolean)
}

function KeywordEditor({ item, onSave }) {
  const [text, setText] = useState((item.keywords || []).join(', '))

  return (
    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.25rem' }}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="keywords (e.g. nasi, ayam)"
      />
      <button
        type="button"
        className="btn btn-small"
        onClick={() => onSave(parseKeywords(text))}
      >
        Save keywords
      </button>
    </div>
  )
}

function MenuManager({ vendorId }) {
  const { data: menu } = useSubscription(subscribeToMenu, [vendorId], [])
  const [values, setValues] = useState(EMPTY)
  const [error, setError] = useState('')

  const handleChange = (e) =>
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  async function handleAdd(e) {
    e.preventDefault()
    const price = Number(values.price)
    if (!values.name.trim() || !(price > 0)) {
      return setError('Name and a price above 0 are required.')
    }
    setError('')
    try {
      await addMenuItem(vendorId, {
        ...values,
        name: values.name.trim(),
        price,
        keywords: parseKeywords(values.keywords),
      })
      setValues(EMPTY)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="dash-grid">
      <ul className="card cart-list">
        {menu.map((item) => (
          <li key={item.id} className="cart-line">
            <p className="cart-name">
              {item.name} · RM {Number(item.price).toFixed(2)}
            </p>
            <label>
              <input
                type="checkbox"
                checked={item.available}
                onChange={(e) =>
                  setItemAvailable(vendorId, item.id, e.target.checked)
                }
              />{' '}
              Available
            </label>

            <KeywordEditor
              item={item}
              onSave={(kw) => updateItemKeywords(vendorId, item.id, kw)}
            />

            <button
              type="button"
              className="link danger"
              onClick={() => deleteMenuItem(vendorId, item.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <form className="card form" onSubmit={handleAdd}>
        <h3>Add an item</h3>
        {['name', 'description', 'price', 'category', 'photoUrl', 'keywords'].map(
          (f) => (
            <input
              key={f}
              name={f}
              placeholder={
                f === 'photoUrl'
                  ? 'Photo link (optional)'
                  : f === 'keywords'
                    ? 'Keywords (e.g. nasi, lemak, ayam)'
                    : f
              }
              type={f === 'price' ? 'number' : 'text'}
              value={values[f]}
              onChange={handleChange}
            />
          ),
        )}
        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn">
          Add item
        </button>
      </form>
    </div>
  )
}

export default MenuManager