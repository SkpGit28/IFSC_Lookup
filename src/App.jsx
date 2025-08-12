import { useState } from 'react';
import './App.css';

function App() {
  const [ifsc, setIfsc] = useState('');
  const [bankDetails, setBankDetails] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validateIfsc = (code) => {
    const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/;
    return ifscRegex.test(code);
  };

  const handleLookup = async (e) => {
    e.preventDefault();
    setError('');
    setBankDetails(null);

    if (!validateIfsc(ifsc)) {
      setError('Invalid IFSC format');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`https://ifsc.razorpay.com/${ifsc}`);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      setBankDetails(data);
    } catch (err) {
      setError('No details found for the entered IFSC code');
      setBankDetails(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>IFSC Code Lookup</h1>
      <form onSubmit={handleLookup} className="ifsc-form">
        <div className="input-group">
          <label htmlFor="ifscInput">Enter IFSC Code</label>
          <input
            type="text"
            id="ifscInput"
            value={ifsc}
            onChange={(e) => setIfsc(e.target.value.toUpperCase())}
            placeholder="Enter IFSC Code"
            required
          />
          <button id="lookupBtn" type="submit" disabled={loading}>
            {loading ? 'Searching...' : 'Lookup'}
          </button>
        </div>
      </form>

      {error && <div className="error-message">{error}</div>}

      {bankDetails && (
        <div className="details-container">
          <h2>Bank Details</h2>
          <div className="details-grid">
            <div className="detail-item">
              <label>Bank Name</label>
              <input type="text" value={bankDetails.BANK} readOnly />
            </div>
            <div className="detail-item">
              <label>Branch Name</label>
              <input type="text" value={bankDetails.BRANCH} readOnly />
            </div>
            <div className="detail-item">
              <label>City/Centre</label>
              <input type="text" value={bankDetails.CENTRE} readOnly />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
