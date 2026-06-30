// function About() {
//   return (
//     <div style={{ textAlign: "center", padding: "20px" }}>
//       <h1>About SafeVoice</h1>
//       <p>
//         SafeVoice is a women safety and accessibility app built for hackathon.
//       </p>
//     </div>
//   );
// }

// export default About;







// import React from 'react';

// function About() {
//   return (
//     <div style={{ padding: '20px', textAlign: 'center' }}>
//       <h2>🌟 About SafeVoice</h2>
//       <p>Kudos to the team for building this impactful hackathon project!</p>
//     </div>
//   );
// }

// export default About;














// import React, { useState } from 'react';

// function About() {
//   // Form input states
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     phone: '',
//     emergencyContact: '',
//     bloodGroup: '',
//   });

//   const [submitted, setSubmitted] = useState(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Yahan tum chaho toh baad me Firebase ya backend connect kar sakte ho
//     console.log('User Registered Details:', formData);
//     setSubmitted(true);
//   };

//   return (
//     <div style={styles.formContainer}>
//       <div style={styles.formCard}>
        
//         {/* Agar form submit ho gaya toh Success Message dikhao */}
//         {submitted ? (
//           <div style={styles.successState}>
//             <span style={styles.successIcon}>✅</span>
//             <h2 style={styles.successTitle}>Registration Successful</h2>
//             <p style={styles.successDesc}>
//               Thank you, <strong>{formData.fullName}</strong>. Your profile and emergency contacts have been securely configured with SafeVoice core setup.
//             </p>
//             <button style={styles.ctaButton} onClick={() => setSubmitted(false)}>
//               Edit Registration Info
//             </button>
//           </div>
//         ) : (
//           /* Main Registration Form */
//           <>
//             <div style={styles.headerZone}>
//               <h2 style={styles.title}>SafeVoice User Registration</h2>
//               <p style={styles.subtitle}>
//                 Configure your safety dashboard profile, medical info, and emergency fast-dial contacts.
//               </p>
//             </div>

//             <form onSubmit={handleSubmit} style={styles.mainForm}>
//               {/* Full Name */}
//               <div style={styles.inputGroup}>
//                 <label style={styles.label}>Full Name</label>
//                 <input
//                   type="text"
//                   name="fullName"
//                   value={formData.fullName}
//                   onChange={handleChange}
//                   placeholder="Enter your full name"
//                   required
//                   style={styles.input}
//                 />
//               </div>

//               {/* Email Address */}
//               <div style={styles.inputGroup}>
//                 <label style={styles.label}>Email Address</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="name@example.com"
//                   required
//                   style={styles.input}
//                 />
//               </div>

//               {/* Phone Number */}
//               <div style={styles.inputGroup}>
//                 <label style={styles.label}>Primary Phone Number</label>
//                 <input
//                   type="tel"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   placeholder="Enter 10-digit number"
//                   required
//                   style={styles.input}
//                 />
//               </div>

//               {/* Emergency Contact */}
//               <div style={styles.inputGroup}>
//                 <label style={styles.label}>Trusted Emergency Contact (SOS Number)</label>
//                 <input
//                   type="tel"
//                   name="emergencyContact"
//                   value={formData.emergencyContact}
//                   onChange={handleChange}
//                   placeholder="Guardian or friend's phone number"
//                   required
//                   style={styles.input}
//                 />
//               </div>

//               {/* Blood Group */}
//               <div style={styles.inputGroup}>
//                 <label style={styles.label}>Blood Group (Optional for Medical Alerts)</label>
//                 <select
//                   name="bloodGroup"
//                   value={formData.bloodGroup}
//                   onChange={handleChange}
//                   style={styles.input}
//                 >
//                   <option value="">Select Blood Group</option>
//                   <option value="A+">A+</option>
//                   <option value="A-">A-</option>
//                   <option value="B+">B+</option>
//                   <option value="B-">B-</option>
//                   <option value="O+">O+</option>
//                   <option value="O-">O-</option>
//                   <option value="AB+">AB+</option>
//                   <option value="AB-">AB-</option>
//                 </select>
//               </div>

//               {/* Submit Button */}
//               <button type="submit" style={styles.submitBtn}>
//                 Complete Profile Setup →
//               </button>
//             </form>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// const styles = {
//   formContainer: {
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: '40px 20px',
//   },
//   formCard: {
//     backgroundColor: '#111827', // Dashboard se mapping matching premium charcoal gray
//     border: '1px solid #1e293b',
//     borderRadius: '20px',
//     padding: '40px 30px',
//     maxWidth: '550px',
//     width: '100%',
//     boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
//   },
//   headerZone: {
//     textAlign: 'center',
//     marginBottom: '30px',
//   },
//   title: {
//     fontSize: '1.8rem',
//     fontWeight: '700',
//     color: '#ffffff',
//     marginBottom: '10px',
//     letterSpacing: '-0.5px',
//   },
//   subtitle: {
//     fontSize: '0.95rem',
//     color: '#94a3b8',
//     lineHeight: '1.5',
//   },
//   mainForm: {
//     display: 'flex',
//     flexDirection: 'column',
//     gap: '20px',
//   },
//   inputGroup: {
//     display: 'flex',
//     flexDirection: 'column',
//     gap: '8px',
//   },
//   label: {
//     fontSize: '0.9rem',
//     fontWeight: '600',
//     color: '#cbd5e1',
//   },
//   input: {
//     backgroundColor: '#1f2937', // Darker gray fields
//     border: '1px solid #374151',
//     borderRadius: '8px',
//     padding: '12px 16px',
//     color: '#ffffff',
//     fontSize: '0.95rem',
//     outline: 'none',
//     transition: 'border-color 0.2s ease',
//   },
//   submitBtn: {
//     backgroundColor: '#2563eb', // Premium Blue solid call-to-action button
//     color: '#ffffff',
//     border: 'none',
//     borderRadius: '8px',
//     padding: '14px',
//     fontSize: '1rem',
//     fontWeight: '600',
//     cursor: 'pointer',
//     marginTop: '10px',
//     transition: 'background-color 0.2s',
//   },
//   successState: {
//     textAlign: 'center',
//     padding: '20px 10px',
//   },
//   successIcon: {
//     fontSize: '3.5rem',
//     display: 'block',
//     marginBottom: '16px',
//   },
//   successTitle: {
//     color: '#ffffff',
//     fontSize: '1.6rem',
//     fontWeight: '700',
//     marginBottom: '12px',
//   },
//   successDesc: {
//     color: '#94a3b8',
//     fontSize: '1rem',
//     lineHeight: '1.6',
//     marginBottom: '24px',
//   },
//   ctaButton: {
//     backgroundColor: 'transparent',
//     color: '#60a5fa',
//     border: '1px solid #3b82f6',
//     padding: '10px 20px',
//     borderRadius: '8px',
//     cursor: 'pointer',
//     fontWeight: '600',
//   },
// };

// export default About;









// import React, { useState } from 'react';

// function About() {
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     phone: '',
//     emergencyContact: '',
//     bloodGroup: '',
//   });

//   const [submitted, setSubmitted] = useState(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log('User Registered Details:', formData);
//     setSubmitted(true);
//   };

//   return (
//     <div style={styles.pageWrapper}>
      
//       {/* SECTION 1: About Our Project Info */}
//       <div style={styles.aboutProjectSection}>
//         <h1 style={styles.projectTitle}>About SafeVoice</h1>
//         <p style={styles.projectTagline}>
//           An Integrated Safety Ecosystem Powered by AI and Smart Routing.
//         </p>
//         <p style={styles.projectDescription}>
//           SafeVoice is designed to bridge the gap in personal safety and accessibility. By combining advanced software mechanics like real-time safest-route mapping for women, local machine vision hazard detection for the visually impaired, and automated emergency audio feedback systems, SafeVoice aims to provide a secure environment for vulnerable communities.
//         </p>

//         {/* Core Pillars Grid */}
//         <div style={styles.pillarsGrid}>
//           <div style={styles.pillarCard}>
//             <span style={styles.pillarIcon}>🚨</span>
//             <h4 style={styles.pillarTitle}>Secure Transit</h4>
//             <p style={styles.pillarText}>Dynamic safe-routing avoiding isolated zones with instant SOS triggers.</p>
//           </div>
//           <div style={styles.pillarCard}>
//             <span style={styles.pillarIcon}>👁️</span>
//             <h4 style={styles.pillarTitle}>AI Sight</h4>
//             <p style={styles.pillarText}>Real-time obstacle detection and proximity audio cues for blind assistance.</p>
//           </div>
//           <div style={styles.pillarCard}>
//             <span style={styles.pillarIcon}>🗣️</span>
//             <h4 style={styles.pillarTitle}>Voice Broadcast</h4>
//             <p style={styles.pillarText}>High-decibel automated warning synthesis for situational duress.</p>
//           </div>
//         </div>
//       </div>

//       {/* SECTION 2: Registration Form */}
//       <div style={styles.formCard}>
//         {submitted ? (
//           <div style={styles.successState}>
//             <span style={styles.successIcon}>✅</span>
//             <h2 style={styles.successTitle}>Registration Successful</h2>
//             <p style={styles.successDesc}>
//               Thank you, <strong>{formData.fullName}</strong>. Your profile and emergency contacts have been securely configured with SafeVoice core setup.
//             </p>
//             <button style={styles.ctaButton} onClick={() => setSubmitted(false)}>
//               Edit Registration Info
//             </button>
//           </div>
//         ) : (
//           <>
//             <div style={styles.headerZone}>
//               <h2 style={styles.title}>Initialize Setup</h2>
//               <p style={styles.subtitle}>
//                 Configure your emergency contacts and medical data below to register your device profile.
//               </p>
//             </div>

//             <form onSubmit={handleSubmit} style={styles.mainForm}>
//               <div style={styles.inputGroup}>
//                 <label style={styles.label}>Full Name</label>
//                 <input
//                   type="text"
//                   name="fullName"
//                   value={formData.fullName}
//                   onChange={handleChange}
//                   placeholder="Enter your full name"
//                   required
//                   style={styles.input}
//                 />
//               </div>

//               <div style={styles.inputGroup}>
//                 <label style={styles.label}>Email Address</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="name@example.com"
//                   required
//                   style={styles.input}
//                 />
//               </div>

//               <div style={styles.inputGroup}>
//                 <label style={styles.label}>Primary Phone Number</label>
//                 <input
//                   type="tel"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   placeholder="Enter 10-digit number"
//                   required
//                   style={styles.input}
//                 />
//               </div>

//               <div style={styles.inputGroup}>
//                 <label style={styles.label}>Emergency Contact (SOS Number)</label>
//                 <input
//                   type="tel"
//                   name="emergencyContact"
//                   value={formData.emergencyContact}
//                   onChange={handleChange}
//                   placeholder="Guardian or friend's phone number"
//                   required
//                   style={styles.input}
//                 />
//               </div>

//               <div style={styles.inputGroup}>
//                 <label style={styles.label}>Blood Group</label>
//                 <select
//                   name="bloodGroup"
//                   value={formData.bloodGroup}
//                   onChange={handleChange}
//                   style={styles.input}
//                 >
//                   <option value="">Select Blood Group</option>
//                   <option value="A+">A+</option>
//                   <option value="A-">A-</option>
//                   <option value="B+">B+</option>
//                   <option value="B-">B-</option>
//                   <option value="O+">O+</option>
//                   <option value="O-">O-</option>
//                   <option value="AB+">AB+</option>
//                   <option value="AB-">AB-</option>
//                 </select>
//               </div>

//               <button type="submit" style={styles.submitBtn}>
//                 Complete Profile Setup →
//               </button>
//             </form>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// const styles = {
//   pageWrapper: {
//     display: 'flex',
//     flexDirection: 'column',
//     alignItems: 'center',
//     gap: '40px',
//     padding: '40px 20px',
//     maxWidth: '850px',
//     margin: '0 auto',
//   },
//   aboutProjectSection: {
//     backgroundColor: '#111827',
//     border: '1px solid #1e293b',
//     borderRadius: '20px',
//     padding: '35px',
//     width: '100%',
//     boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
//   },
//   projectTitle: {
//     fontSize: '2.2rem',
//     fontWeight: '800',
//     color: '#ffffff',
//     marginBottom: '8px',
//     letterSpacing: '-0.5px',
//   },
//   projectTagline: {
//     fontSize: '1.05rem',
//     color: '#60a5fa',
//     fontWeight: '600',
//     marginBottom: '16px',
//   },
//   projectDescription: {
//     fontSize: '0.95rem',
//     color: '#94a3b8',
//     lineHeight: '1.6',
//     marginBottom: '28px',
//   },
//   pillarsGrid: {
//     display: 'flex',
//     gap: '16px',
//     flexWrap: 'wrap',
//   },
//   pillarCard: {
//     flex: '1',
//     minWidth: '200px',
//     backgroundColor: '#1f2937',
//     border: '1px solid #374151',
//     padding: '20px 16px',
//     borderRadius: '12px',
//   },
//   pillarIcon: {
//     fontSize: '1.5rem',
//     marginBottom: '8px',
//     display: 'inline-block',
//   },
//   pillarTitle: {
//     fontSize: '1.05rem',
//     fontWeight: '700',
//     color: '#ffffff',
//     marginBottom: '6px',
//   },
//   pillarText: {
//     fontSize: '0.85rem',
//     color: '#94a3b8',
//     lineHeight: '1.4',
//   },
//   formCard: {
//     backgroundColor: '#111827',
//     border: '1px solid #1e293b',
//     borderRadius: '20px',
//     padding: '40px 30px',
//     width: '100%',
//     boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
//   },
//   headerZone: {
//     textAlign: 'center',
//     marginBottom: '30px',
//   },
//   title: {
//     fontSize: '1.6rem',
//     fontWeight: '700',
//     color: '#ffffff',
//     marginBottom: '8px',
//   },
//   subtitle: {
//     fontSize: '0.9rem',
//     color: '#94a3b8',
//     lineHeight: '1.4',
//   },
//   mainForm: {
//     display: 'flex',
//     flexDirection: 'column',
//     gap: '20px',
//   },
//   inputGroup: {
//     display: 'flex',
//     flexDirection: 'column',
//     gap: '8px',
//   },
//   label: {
//     fontSize: '0.9rem',
//     fontWeight: '600',
//     color: '#cbd5e1',
//   },
//   input: {
//     backgroundColor: '#1f2937',
//     border: '1px solid #374151',
//     borderRadius: '8px',
//     padding: '12px 16px',
//     color: '#ffffff',
//     fontSize: '0.95rem',
//     outline: 'none',
//   },
//   submitBtn: {
//     backgroundColor: '#2563eb',
//     color: '#ffffff',
//     border: 'none',
//     borderRadius: '8px',
//     padding: '14px',
//     fontSize: '1rem',
//     fontWeight: '600',
//     cursor: 'pointer',
//     marginTop: '10px',
//   },
//   successState: {
//     textAlign: 'center',
//     padding: '20px 10px',
//   },
//   successIcon: {
//     fontSize: '3.5rem',
//     display: 'block',
//     marginBottom: '16px',
//   },
//   successTitle: {
//     color: '#ffffff',
//     fontSize: '1.6rem',
//     fontWeight: '700',
//     marginBottom: '12px',
//   },
//   successDesc: {
//     color: '#94a3b8',
//     fontSize: '1rem',
//     lineHeight: '1.6',
//     marginBottom: '24px',
//   },
//   ctaButton: {
//     backgroundColor: 'transparent',
//     color: '#60a5fa',
//     border: '1px solid #3b82f6',
//     padding: '10px 20px',
//     borderRadius: '8px',
//     cursor: 'pointer',
//     fontWeight: '600',
//   },
// };

// export default About;













import React from "react";
import { useNavigate } from "react-router-dom";

function About() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>About SafeVoice</h1>

        <p style={styles.tagline}>
          AI-Powered Accessibility & Personal Safety Platform
        </p>

        <p style={styles.description}>
          SafeVoice is an integrated platform designed to improve safety and
          accessibility for visually impaired individuals, speech-impaired
          users, and women. Using Artificial Intelligence, Computer Vision,
          Speech Technology, and Real-Time Location Sharing, the system helps
          users navigate safely and respond quickly during emergencies.
        </p>

        <div style={styles.features}>
          <div style={styles.featureCard}>
            <h3>👁️ Blind Assistance</h3>
            <p>
              AI obstacle detection, voice navigation, vibration alerts and SOS
              support.
            </p>
          </div>

          <div style={styles.featureCard}>
            <h3>🗣️ Speech Assistance</h3>
            <p>
              Text-to-Speech communication, quick phrases and emergency voice
              broadcasting.
            </p>
          </div>

          <div style={styles.featureCard}>
            <h3>🚨 Women Safety</h3>
            <p>
              One-tap SOS, live location sharing, emergency recording and
              trusted contact alerts.
            </p>
          </div>
        </div>

        <button
          style={styles.button}
          onClick={() => navigate('/registration')}
        >
          Open Registration →
        </button>
      </div>
    </div>
  );
}

export default About;
const styles = {
  container: {
    minHeight: "100vh",
    background: "#030712",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px",
  },

  card: {
    maxWidth: "900px",
    width: "100%",
    background: "#111827",
    padding: "40px",
    borderRadius: "20px",
    border: "1px solid #1e293b",
  },

  title: {
    color: "#fff",
    fontSize: "40px",
    fontWeight: "700",
    marginBottom: "10px",
  },

  tagline: {
    color: "#60a5fa",
    fontSize: "18px",
    marginBottom: "20px",
  },

  description: {
    color: "#94a3b8",
    lineHeight: "1.8",
    marginBottom: "30px",
  },

  features: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: "20px",
    marginBottom: "35px",
  },

  featureCard: {
    background: "#1f2937",
    padding: "20px",
    borderRadius: "12px",
    color: "#fff",
    border: "1px solid #374151",
  },

  button: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "14px 28px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600",
  },
};