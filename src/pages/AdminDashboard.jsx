import { useState } from 'react'

function AdminDashboard() {
  const [dealers, setDealers] = useState([
    {
      id: 1,
      business: 'Angkor Rice Shop',
      owner: 'Customer A',
      phone: '012345678',
      province: 'Phnom Penh',
      type: 'Dealer A',
      status: 'Pending',
      credit: 1000
    },
    {
      id: 2,
      business: 'Golden Rice Store',
      owner: 'Customer B',
      phone: '098765432',
      province: 'Kandal',
      type: 'Dealer B',
      status: 'Active',
      credit: 2000
    }
  ])

  const approveDealer = (id) => {
    setDealers(prev =>
      prev.map(d =>
        d.id === id ? { ...d, status: 'Active' } : d
      )
    )
  }

  const rejectDealer = (id) => {
    setDealers(prev =>
      prev.map(d =>
        d.id === id ? { ...d, status: 'Rejected' } : d
      )
    )
  }

  const changeType = (id, type) => {
    setDealers(prev =>
      prev.map(d =>
        d.id === id ? { ...d, type } : d
      )
    )
  }

  const changeCredit = (id, credit) => {
    setDealers(prev =>
      prev.map(d =>
        d.id === id ? { ...d, credit: Number(credit) } : d
      )
    )
  }

  const pending = dealers.filter(
    d => d.status === 'Pending'
  ).length

  const active = dealers.filter(
    d => d.status === 'Active'
  ).length

  return (
    <div className="admin-page">

      <header className="admin-header">
        <div>
          <h1>🌾 PREMIERE RICE</h1>
          <p>Admin Management Dashboard</p>
        </div>
        <span>ADMIN</span>
      </header>

      <main className="admin-content">

        <h2>Dashboard Overview</h2>
        <p>ផ្ទាំងគ្រប់គ្រងអាជីវកម្ម</p>

        <div className="admin-stats">

          <div className="stat-card">
            <span>Total Dealers</span>
            <h2>{dealers.length}</h2>
          </div>

          <div className="stat-card">
            <span>Pending Approval</span>
            <h2>{pending}</h2>
          </div>

          <div className="stat-card">
            <span>Active Dealers</span>
            <h2>{active}</h2>
          </div>

        </div>

        <section className="dealer-management">

          <h2>Dealer Management</h2>
          <p>គ្រប់គ្រងអ្នកលក់បន្ត</p>

          {dealers.map(dealer => (

            <div className="dealer-card" key={dealer.id}>

              <h3>{dealer.business}</h3>

              <p>Owner: {dealer.owner}</p>
              <p>Phone: {dealer.phone}</p>
              <p>Province: {dealer.province}</p>

              <p>
                Status:
                <strong> {dealer.status}</strong>
              </p>

              <label>Dealer Classification</label>

              <select
                value={dealer.type}
                onChange={e =>
                  changeType(dealer.id, e.target.value)
                }
              >
                <option>Dealer A</option>
                <option>Dealer B</option>
                <option>Dealer C</option>
                <option>Distributor</option>
              </select>

              <label>Credit Limit ($)</label>

              <input
                type="number"
                min="0"
                value={dealer.credit}
                onChange={e =>
                  changeCredit(dealer.id, e.target.value)
                }
              />

              <div className="dealer-actions">

                {dealer.status === 'Pending' && (
                  <>
                    <button
                      className="approve-btn"
                      onClick={() => approveDealer(dealer.id)}
                    >
                      Approve
                    </button>

                    <button
                      className="reject-btn"
                      onClick={() => rejectDealer(dealer.id)}
                    >
                      Reject
                    </button>
                  </>
                )}

              </div>

            </div>

          ))}

        </section>

      </main>

      <footer className="admin-footer">
        PREMIERE RICE © 2026
      </footer>

    </div>
  )
}

export default AdminDashboard