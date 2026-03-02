
// Frontend Setup:
// npm create vite@latest frontend
// Choose React
// npm install axios

import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [metrics, setMetrics] = useState({})

  useEffect(() => {
    axios.get('http://localhost:5000/api/metrics')
      .then(res => setMetrics(res.data))
  }, [])

  return (
    <div style={{ padding: 40 }}>
      <h1>Edviron Revenue Dashboard</h1>
      <p>Total Transactions: {metrics.total_transactions}</p>
      <p>Total GMV: ₹{metrics.total_gmv}</p>
      <p>ERP Revenue: ₹{metrics.erp_revenue}</p>
      <p>Edviron Net Revenue: ₹{metrics.edviron_net}</p>
      <p>Edviron Gross Revenue: ₹{metrics.edviron_gross}</p>
    </div>
  )
}

export default App
