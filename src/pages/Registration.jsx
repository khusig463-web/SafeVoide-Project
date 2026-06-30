import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


function Registration() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});

  return (
    <div style={styles.pageContainer}>
      <div style={styles.formCard}>
        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.subtitle}>Join SafeVoice for inclusive emergency protection.</p>
        
        {/* Basic Info */}
        <input style={styles.input} type="text" placeholder="Full Name *" />
        <input style={styles.input} type="tel" placeholder="Mobile Number *" />
        <input style={styles.input} type="email" placeholder="Email (Optional)" />
        <input style={styles.input} type="password" placeholder="Password *" />
        <input style={styles.input} type="password" placeholder="Confirm Password *" />

        {/* User Type */}
        <div style={styles.section}>
          <label style={styles.label}>Select User Type:</label>
          <select style={styles.input}>
            <option>Blind User</option>
            <option>Speech Impaired</option>
            <option>Woman User</option>
            <option>Caregiver / Guardian</option>
          </select>
        </div>

        {/* Emergency Contacts */}
        <input style={styles.input} type="text" placeholder="Emergency Contact Name *" />
        <input style={styles.input} type="text" placeholder="Relationship *" />
        <input style={styles.input} type="tel" placeholder="Emergency Number *" />

        {/* Preferences */}
        <div style={styles.checkboxGroup}>
          <label><input type="checkbox" /> I allow location access during emergencies</label>
          <label><input type="checkbox" /> I agree to Terms & Conditions</label>
        </div>

        <button style={styles.registerBtn} onClick={() => alert('Registration Successful!')}>
          Register
        </button>

        <p style={styles.footer} onClick={() => navigate('/login')}>
          Already have an account? <span style={styles.link}>Login</span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  pageContainer: { 
    background: '#05070a', minHeight: '100vh', display: 'flex', 
    justifyContent: 'center', alignItems: 'center', padding: '20px' 
  },
  formCard: { 
    background: '#0f172a', padding: '40px', borderRadius: '20px', 
    width: '100%', maxWidth: '450px', color: '#fff' 
  },
  title: { margin: '0 0 10px 0' },
  subtitle: { color: '#94a3b8', marginBottom: '20px' },
  input: { 
    width: '100%', padding: '12px', marginBottom: '15px', 
    borderRadius: '8px', border: '1px solid #1e293b', background: '#1e293b', color: '#fff' 
  },
  registerBtn: { 
    width: '100%', padding: '15px', background: '#2563eb', 
    border: 'none', borderRadius: '8px', color: '#fff', cursor: 'pointer', fontWeight: 'bold' 
  },
  footer: { textAlign: 'center', marginTop: '20px', cursor: 'pointer' },
  link: { color: '#3b82f6', fontWeight: 'bold' }
};

export default Registration;