import React, { useEffect, useState } from 'react'
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

function RatingStars({ rating }) {
  const pct = Math.max(0, Math.min(100, (Number(rating || 0) / 5) * 100))
  return (
    <span className="rating" aria-label={`Rating ${rating ?? 'NA'} out of 5`}>
      <span className="stars bg">★★★★★</span>
      <span className="stars fg" style={{ width: pct + '%' }}>★★★★★</span>
    </span>
  )
}

function Drawer({ open, onClose, item }) {
  const nutrients = item?.nutrients || {}
  const pairs = [
    ['Description', item?.description || '—'],
    ['Total Time', item?.total_time != null ? item.total_time + ' min' : '—'],
  ]
  const [expand, setExpand] = useState(false)
  useEffect(() => { setExpand(false) }, [open])

  return (
    <>
      <div
        className={open ? 'drawer-backdrop open' : 'drawer-backdrop'}
        onClick={onClose}
      />
      <div className={open ? 'drawer open' : 'drawer'}>
        <div className="drawer-header">
          <div>
            <div style={{ fontWeight: 700, fontSize: 18 }}>{item?.title}</div>
            <div style={{ color: '#9ca3af', fontSize: 13 }}>{item?.cuisine || '—'}</div>
          </div>
          <button className="button" onClick={onClose}>Close</button>
        </div>

        {/* ✅ scrollable wrapper */}
        <div className="drawer-content">
          <div className="drawer-section">
            <div className="kv">
              {pairs.map(([k, v]) => (
                <React.Fragment key={k}>
                  <div>{k}</div>
                  <div>
                    {k === 'Total Time' && item?.total_time != null ? (
                      <>
                        {v}{' '}
                        <button className="badge" onClick={() => setExpand(e => !e)}>
                          {expand ? 'Hide' : 'Expand'}
                        </button>
                        {expand && (
                          <div
                            style={{
                              marginTop: 8,
                              display: 'grid',
                              gridTemplateColumns: '130px 1fr',
                              gap: 8
                            }}
                          >
                            <div>Cook Time</div>
                            <div>{item?.cook_time != null ? item.cook_time + ' min' : '—'}</div>
                            <div>Prep Time</div>
                            <div>{item?.prep_time != null ? item.prep_time + ' min' : '—'}</div>
                          </div>
                        )}
                      </>
                    ) : v}
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="drawer-section">
            <div style={{ fontWeight: 600, marginBottom: 8 }}>Nutrition</div>
            <table className="nutrition">
              <thead>
                <tr><th>Key</th><th>Value</th></tr>
              </thead>
              <tbody>
                {[
                  'calories','carbohydrateContent','cholesterolContent','fiberContent',
                  'proteinContent','saturatedFatContent','sodiumContent','sugarContent','fatContent'
                ].map(key => (
                  <tr key={key}>
                    <td>{key}</td>
                    <td>{nutrients?.[key] ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}

export default function App() {
  // pagination
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(15)
  const [total, setTotal] = useState(0)

  // filters
  const [title, setTitle] = useState('')
  const [cuisine, setCuisine] = useState('')
  const [rating, setRating] = useState('')
  const [totalTime, setTotalTime] = useState('')
  const [calories, setCalories] = useState('')

  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [selected, setSelected] = useState(null)

  const hasFilters = [title, cuisine, rating, totalTime, calories].some(v => (v || '').trim() !== '')

  const fetchData = async () => {
    setLoading(true)
    try {
      if (hasFilters) {
        const params = { title, cuisine, rating, total_time: totalTime, calories, page, limit }
        const { data } = await axios.get(`${API_BASE}/api/recipes/search`, { params })
        setData(data.data || data.data === undefined ? (data.data ?? data) : data)
        setTotal(data.total ?? (data.data ? data.data.length : Array.isArray(data) ? data.length : 0))
      } else {
        const { data } = await axios.get(`${API_BASE}/api/recipes`, { params: { page, limit } })
        setData(data.data)
        setTotal(data.total)
      }
    } catch (e) {
      console.error(e)
      setData([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchData() }, [page, limit])
  useEffect(() => { setPage(1); fetchData() }, [title, cuisine, rating, totalTime, calories])

  return (
    <div className="container">
      <div className="header">
        <h2>Recipes</h2>
        <div className="badge">API: {API_BASE}</div>
      </div>

      <div className="toolbar">
        <input className="input" placeholder="Filter Title (partial)"
               value={title} onChange={e => setTitle(e.target.value)} />
        <input className="input" placeholder="Filter Cuisine (partial)"
               value={cuisine} onChange={e => setCuisine(e.target.value)} />
        <input className="input" placeholder="Filter Rating (e.g., >=4.5)"
               value={rating} onChange={e => setRating(e.target.value)} />
        <input className="input" placeholder="Filter Total Time (e.g., <=60)"
               value={totalTime} onChange={e => setTotalTime(e.target.value)} />
        <input className="input" placeholder="Filter Calories (e.g., <=400)"
               value={calories} onChange={e => setCalories(e.target.value)} />
        <div style={{ display: 'flex', gap: 8 }}>
          <select className="select" value={limit} onChange={e => setLimit(Number(e.target.value))}>
            {[15,20,30,50].map(n => <option key={n} value={n}>{n}/page</option>)}
          </select>
          <button className="button" onClick={() => { setTitle(''); setCuisine(''); setRating(''); setTotalTime(''); setCalories('') }}>
            Clear
          </button>
        </div>
      </div>

      {loading ? (
        <div className="fallback">Loading...</div>
      ) : data.length === 0 ? (
        <div className="fallback">No results found.</div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th style={{ width: '45%' }}>Title</th>
              <th style={{ width: '18%' }}>Cuisine</th>
              <th style={{ width: '14%' }}>Rating</th>
              <th style={{ width: '12%' }}>Total Time</th>
              <th style={{ width: '11%' }}>Serves</th>
            </tr>
          </thead>
          <tbody>
            {data.map((r) => (
              <tr key={r.id} className="row" onClick={() => setSelected(r)}>
                <td className="truncate" title={r.title}>{r.title}</td>
                <td>{r.cuisine || '—'}</td>
                <td><RatingStars rating={r.rating} /></td>
                <td>{r.total_time != null ? r.total_time + ' min' : '—'}</td>
                <td>{r.serves || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div className="pagination">
        <button className="button" disabled={page <= 1} onClick={() => setPage(p => Math.max(1, p - 1))}>Prev</button>
        <div className="badge">Page {page}</div>
        <div className="badge">Total {total}</div>
        <button className="button" disabled={(page * limit) >= total} onClick={() => setPage(p => p + 1)}>Next</button>
      </div>

      <Drawer open={!!selected} onClose={() => setSelected(null)} item={selected} />
    </div>
  )
}
