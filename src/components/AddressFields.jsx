import { COUNTRIES } from '../data/countries';

export default function AddressFields({ prefix = '', fieldNames }) {
  const names = fieldNames || {
    street: `${prefix}street`,
    street2: `${prefix}street2`,
    city: `${prefix}city`,
    state: `${prefix}state`,
    zip: `${prefix}zip`,
    country: `${prefix}country`,
  };

  return (
    <div className="form-group" style={{ marginBottom: '25px' }}>
      <label
        className="form-label"
        style={{
          fontWeight: 600,
          color: '#333333',
          fontSize: '15px',
          marginBottom: '12px',
          display: 'block',
        }}
      >
        Address{' '}
        <span style={{ color: '#e11d48', fontStyle: 'italic', fontWeight: 'normal' }}>
          (Required)
        </span>
      </label>

      <div style={{ marginBottom: '15px' }}>
        <input type="text" name={names.street} className="form-control" required />
        <span style={{ fontSize: '13px', color: '#666666', marginTop: '4px', display: 'block' }}>
          Street Address
        </span>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <input type="text" name={names.street2} className="form-control" />
        <span style={{ fontSize: '13px', color: '#666666', marginTop: '4px', display: 'block' }}>
          Address Line 2
        </span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '15px',
          marginBottom: '15px',
        }}
      >
        <div>
          <input type="text" name={names.city} className="form-control" required />
          <span style={{ fontSize: '13px', color: '#666666', marginTop: '4px', display: 'block' }}>
            City
          </span>
        </div>
        <div>
          <input type="text" name={names.state} className="form-control" required />
          <span style={{ fontSize: '13px', color: '#666666', marginTop: '4px', display: 'block' }}>
            State / Province / Region
          </span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
        <div>
          <input type="text" name={names.zip} className="form-control" required />
          <span style={{ fontSize: '13px', color: '#666666', marginTop: '4px', display: 'block' }}>
            ZIP / Postal Code
          </span>
        </div>
        <div>
          <select name={names.country} className="form-control" defaultValue="" required>
            <option value=""></option>
            {COUNTRIES.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
          <span style={{ fontSize: '13px', color: '#666666', marginTop: '4px', display: 'block' }}>
            Country
          </span>
        </div>
      </div>
    </div>
  );
}
