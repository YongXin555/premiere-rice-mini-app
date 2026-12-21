import { useState } from 'react'

function DealerRegister() {
  const [dealer, setDealer] = useState({
    businessName: '',
    ownerName: '',
    phone: '',
    address: '',
    province: '',
    telegram: '',
    accountType: 'Dealer A'
  })

  const handleChange = (e) => {
    setDealer({
      ...dealer,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    alert(
      'Dealer Registration Preview: ' +
      dealer.businessName
    )

    console.log(dealer)
  }

  return (
    <div style={{
      maxWidth: 600,
      margin: '30px auto',
      padding: 25,
      fontFamily: 'Arial'
    }}>

      <h2>PREMIERE RICE</h2>
      <h3>Dealer Registration</h3>
      <p>ចុះឈ្មោះជាអ្នកលក់បន្ត</p>

      <form onSubmit={handleSubmit}>

        {[
          ['businessName', 'Business Name'],
          ['ownerName', 'Owner Name'],
          ['phone', 'Phone Number'],
          ['address', 'Shop Address'],
          ['province', 'Province'],
          ['telegram', 'Telegram Username']
        ].map(([name, label]) => (

          <div key={name} style={{ marginBottom: 15 }}>
            <label>{label}</label>

            <input
              name={name}
              value={dealer[name]}
              onChange={handleChange}
              required={name !== 'telegram'}
              style={{
                display: 'block',
                width: '100%',
                padding: 12,
                marginTop: 6,
                border: '1px solid #ddd',
                borderRadius: 7
              }}
            />
          </div>

        ))}

        <label>Dealer Type</label>

        <select
          name="accountType"
          value={dealer.accountType}
          onChange={handleChange}
          style={{
            display: 'block',
            width: '100%',
            padding: 12,
            marginTop: 8
          }}
        >
          <option>Dealer A</option>
          <option>Dealer B</option>
          <option>Dealer C</option>
          <option>Distributor</option>
        </select>

        <button
          type="submit"
          style={{
            width: '100%',
            padding: 15,
            marginTop: 25,
            background: '#294d34',
            color: 'white',
            border: 'none',
            borderRadius: 8
          }}
        >
          Submit Registration
        </button>

      </form>
    </div>
  )
}

export default DealerRegister