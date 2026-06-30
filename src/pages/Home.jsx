


// import React from 'react';
// import { Link } from 'react-router-dom';

// function Home() {
//   return (
//     <>
//       {/* Smooth Scale Animation and Hover Glowing Borders */}
//       <style>{`
//         @keyframes subtlePulse {
//           0% { transform: scale(1); filter: drop-shadow(0 0 0px rgba(59, 130, 246, 0)); }
//           50% { transform: scale(1.02); filter: drop-shadow(0 4px 20px rgba(59, 130, 246, 0.4)); }
//           100% { transform: scale(1); filter: drop-shadow(0 0 0px rgba(59, 130, 246, 0)); }
//         }
//         .animated-title {
//           animation: subtlePulse 4s ease-in-out infinite;
//           display: inline-block;
//         }
//         .glow-card {
//           transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
//         }
//         .glow-card:hover {
//           transform: translateY(-6px);
//           border-color: #3b82f6 !important;
//           box-shadow: 0 10px 30px -10px rgba(59, 130, 246, 0.3) !important;
//         }
//       `}</style>

//       <div style={styles.homeContainer}>
//         {/* Hero Header */}
//         <div style={styles.heroSection}>
//           <h1 className="animated-title" style={styles.heroTitle}>
//             SafeVoice
//           </h1>
//           <p style={styles.heroSubtitle}>
//             An inclusive safety and navigation platform providing responsive emergency assistance, dynamic safe routing, obstacle mapping, and automated speech output.
//           </p>
//         </div>

//         {/* Grid Dashboard */}
//         <div style={styles.cardsGrid}>
        
//           {/* Card 1: Blind Assistance */}
//           <Link to="/blind-assistance" className="glow-card" style={styles.minimalBox}>
//             <div>
//               <span style={styles.boxIcon}>👁️</span>
//               <h2 style={styles.boxTitle}>Blind Assistance</h2>
//               <p style={styles.boxDesc}>
//                 Utilize machine vision setups to identify physical hazards on pathways with continuous local audio text-to-speech output.
//               </p>
//             </div>
//             <div style={styles.boxAction}>Open Module →</div>
//           </Link>

//           {/* Card 2: Speech Assistance */}
//           <Link to="/speech-assistance" className="glow-card" style={styles.minimalBox}>
//             <div>
//               <span style={styles.boxIcon}>🗣️</span>
//               <h2 style={styles.boxTitle}>Speech Support</h2>
//               <p style={styles.boxDesc}>
//                 Trigger high-decibel automated voice phrases custom configured for local medical, police, or duress communication needs.
//               </p>
//             </div>
//             <div style={styles.boxAction}>Open Module →</div>
//           </Link>
//           {/* Card 1: Women Safety */}
//           <Link to="/women-safety" className="glow-card" style={styles.minimalBox}>
//             <div>
//               <span style={styles.boxIcon}>🚨</span>
//               <h2 style={styles.boxTitle}>Women Safety Hub</h2>
//               <p style={styles.boxDesc}>
//                 Access secure navigation featuring Safest-Route processing alongside integrated instant SOS broadcast switches.
//               </p>
//             </div>
//             <div style={styles.boxAction}>Open Module →</div>
//           </Link>
//         </div>

//         {/* Registration/CTA Banner */}
//         {/* <div className="glow-card" style={styles.ctaBanner}>
//           <h3 style={styles.ctaTitle}>Project Specifications & Overview</h3>
//           <p style={styles.ctaDesc}>
//             Want to learn more about the problem statement, hackathon scope, and technical roadmap of SafeVoice?
//           </p>
//           <Link to="/about" style={styles.ctaButton}>
//             Read Project Documentation
//           </Link>
//         </div> */}

//         {/* Registration/CTA Banner */}
// <div className="interactive-card" style={styles.ctaBanner}>
//   <h3 style={styles.ctaTitle}>SafeVoice Device & Profile Registration</h3>
//   <p style={styles.ctaDesc}>
//     Ready to initialize your safe layout? Register your profile dashboard, emergency contact numbers, and sync voice triggers.
//   </p>
//   <Link to="/about" style={styles.ctaButton}>
//     Open Profile Setup Form
//   </Link>
// </div>
//       </div>
//     </>
//   );
// }

// const styles = {
//   homeContainer: {
//     maxWidth: '1100px',
//     margin: '0 auto',
//     padding: '60px 20px',
//   },
//   heroSection: {
//     textAlign: 'center',
//     marginBottom: '50px',
//   },
//   heroTitle: {
//     fontSize: '3.8rem',
//     fontWeight: '900',
//     marginBottom: '16px',
//     letterSpacing: '-1.5px',
//     background: 'linear-gradient(to right, #ffffff, #60a5fa)', // Premium neon gradient glow
//     WebkitBackgroundClip: 'text',
//     WebkitTextFillColor: 'transparent',
//   },
//   heroSubtitle: {
//     fontSize: '1.1rem',
//     color: '#94a3b8', // Subtle grayish-white readability
//     maxWidth: '650px',
//     margin: '0 auto',
//     lineHeight: '1.6',
//   },
//   cardsGrid: {
//     display: 'flex',
//     gap: '24px',
//     flexWrap: 'wrap',
//     justifyContent: 'center',
//     marginBottom: '60px',
//   },
//   minimalBox: {
//     textDecoration: 'none',
//     color: '#ffffff',
//     backgroundColor: '#1e293b', // Deep Charcoal Cards
//     padding: '35px 25px',
//     borderRadius: '16px',
//     border: '1px solid #334155', // Subtle boundary separator
//     flex: '1',
//     minWidth: '280px',
//     maxWidth: '340px',
//     display: 'flex',
//     flexDirection: 'column',
//     justifyContent: 'space-between',
//   },
//   boxIcon: {
//     fontSize: '2.2rem',
//     marginBottom: '16px',
//     display: 'inline-block',
//   },
//   boxTitle: {
//     fontSize: '1.35rem',
//     fontWeight: '700',
//     marginBottom: '10px',
//     color: '#ffffff',
//   },
//   boxDesc: {
//     fontSize: '0.95rem',
//     color: '#94a3b8',
//     lineHeight: '1.5',
//     marginBottom: '20px',
//   },
//   boxAction: {
//     fontSize: '0.9rem',
//     fontWeight: '600',
//     color: '#60a5fa', // Neon Blue actions
//   },
//   ctaBanner: {
//     backgroundColor: '#1e293b',
//     border: '1px solid #334155',
//     padding: '40px 20px',
//     borderRadius: '16px',
//     textAlign: 'center',
//     marginTop: '40px',
//   },
//   ctaTitle: {
//     fontSize: '1.4rem',
//     fontWeight: '700',
//     marginBottom: '10px',
//     color: '#ffffff',
//   },
//   ctaDesc: {
//     fontSize: '1rem',
//     color: '#94a3b8',
//     marginBottom: '20px',
//   },
//   ctaButton: {
//     display: 'inline-block',
//     textDecoration: 'none',
//     backgroundColor: '#ffffff',
//     color: '#0f172a',
//     padding: '12px 28px',
//     borderRadius: '8px',
//     fontWeight: '600',
//     fontSize: '0.95rem',
//   },
// };

// export default Home;









import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  // Voice Feedback helper to maintain accessibility standards
  const speakFeedback = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Centralized router to push onto component pathing directly
  const handleRedirect = (path, announcement) => {
    speakFeedback(announcement);
    setTimeout(() => {
      navigate(path); 
    }, 400);
  };

  return (
    <div style={styles.pageContainer}>
      
    

      {/* 🎯 2. HERO SECTION */}
      <header style={styles.heroSection}>
        <div style={styles.logoBadge}>🤖 AI-POWERED ACCESSIBILITY</div>
        <h1 style={styles.heroTitle}>Empowering Safety & Accessibility</h1>
        <p style={styles.heroSubtitle}>
          An inclusive safety and navigation platform providing responsive emergency assistance, safe routing, obstacle detection, and speech support.
        </p>
        
        <div style={styles.heroChecklistRow}>
          <span style={styles.checkItem}>✔ Blind Assistance</span>
          <span style={styles.checkItem}>✔ Speech Support</span>
          <span style={styles.checkItem}>✔ Women Safety</span>
        </div>
      </header>

      {/* 📦 3. MODULES SECTION (Direct Redirect to Main Standalone Pages) */}
      <section style={styles.sectionContainer}>
        <div style={styles.sectionHeaderBox}>
          <h2 style={styles.sectionMainTitle}>Core Intelligence Modules</h2>
          <p style={styles.sectionSubTitle}>Select specialized telemetry modes optimized for target duress or impairment assistance.</p>
        </div>

        <div style={styles.modulesGrid}>
          {/* Module 1: Blind Assistance */}
          <div style={{...styles.moduleCard, borderTop: '4px solid #2563eb'}}>
            <div style={{...styles.cardIconBox, backgroundColor: 'rgba(37, 99, 235, 0.15)', color: '#3b82f6'}}>👁️</div>
            <h3 style={styles.cardTitle}>Blind Assistance</h3>
            <ul style={styles.cardBulletList}>
              <li>• Detect Obstacles</li>
              <li>• Voice Navigation</li>
              <li>• Instant SOS Intercepts</li>
            </ul>
            <p style={styles.cardDescription}>Utilize machine vision to detect obstacles and hazards on pathways with real-time audio guidance.</p>
            <button onClick={() => handleRedirect('/blind-assistance', 'Opening main blind assistance portal dashboard.')} style={styles.cardActionBtn}>
              Open Module →
            </button>
          </div>


          {/* Module 2: Women Safety Hub */}
          <div style={{...styles.moduleCard, borderTop: '4px solid #ef4444'}}>
            <div style={{...styles.cardIconBox, backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#f87171'}}>🚨</div>
            <h3 style={styles.cardTitle}>Women Safety Hub</h3>
            <ul style={styles.cardBulletList}>
              <li>• One Tap SOS Panic Button</li>
              <li>• Continuous Live Location</li>
              <li>• Ambient Audio Recording</li>
            </ul>
            <p style={styles.cardDescription}>Access safe routes and send instant SOS alerts with location sharing and live emergency updates.</p>
            <button onClick={() => handleRedirect('/women-safety', 'Opening main women safety hub control layout.')} style={{...styles.cardActionBtn, backgroundColor: '#ef4444'}}>
              Open Module →
            </button>
          </div>

          {/* Module 3: Speech Support */}
          <div style={{...styles.moduleCard, borderTop: '4px solid #8b5cf6'}}>
            <div style={{...styles.cardIconBox, backgroundColor: 'rgba(139, 92, 246, 0.15)', color: '#a78bfa'}}>🗣️</div>
            <h3 style={styles.cardTitle}>Speech Support</h3>
            <ul style={styles.cardBulletList}>
              <li>• Type & Speak Engine</li>
              <li>• Quick Emergency Phrases</li>
              <li>• Emergency Voice Overrides</li>
            </ul>
            <p style={styles.cardDescription}>Trigger automated voice phrases customized for medical, police, or emergency communication needs.</p>
            <button onClick={() => handleRedirect('/speech-assistance', 'Opening main speech support interface.')} style={{...styles.cardActionBtn, backgroundColor: '#8b5cf6'}}>
              Open Module →
            </button>
          </div>

          
        </div>
      </section>

      {/* 👤 4. PROFILE REGISTRATION REGION */}
      <section style={styles.sectionContainer}>
        <div style={styles.profileRegistrationBanner}>
          <div style={styles.profileMetaLeft}>
            <div style={styles.profileAvatarIcon}>👤</div>
            <div>
              <h3 style={{margin: '0 0 6px 0', fontSize: '1.4rem', color: '#ffffff'}}>Device & Profile Registration</h3>
              <p style={{margin: 0, color: '#94a3b8', fontSize: '0.9rem'}}>
                Set up your profile, add emergency contacts, configure your device, and sync voice triggers for a personalized safe experience.
              </p>
            </div>
          </div>
          <button onClick={() => handleRedirect('/register', 'Navigating to registration control directory.')} style={styles.profileSetupCtaBtn}>
            Open Profile Setup →
          </button>
        </div>
      </section>

      {/* 🔥 5. "HOW IT WORKS" FLOWCHART PIPELINE (FINAL BLOCK) */}
      <section id="how-it-works" style={{...styles.sectionContainer, paddingBottom: '90px'}}>
        <div style={styles.sectionHeaderBox}>
          <h2 style={styles.sectionMainTitle}>System Architecture Flow</h2>
          <p style={styles.sectionSubTitle}>How SafeVoice establishes telemetry linkage loops from setup to real-world assistance deployment.</p>
        </div>

        <div style={styles.flowchartTrack}>
          <div style={styles.flowStepNode}>
            <div style={styles.stepBadge}>1</div>
            <h4 style={styles.stepNodeTitle}>Register Profile</h4>
            <p style={styles.stepNodeDesc}>Input identity nodes & configure guardian mobile metrics.</p>
          </div>
          <div style={styles.flowArrow}>➔</div>
          <div style={styles.flowStepNode}>
            <div style={styles.stepBadge}>2</div>
            <h4 style={styles.stepNodeTitle}>Choose Module</h4>
            <p style={styles.stepNodeDesc}>Activate specialized UX matrices matching standard impairment.</p>
          </div>
          <div style={styles.flowArrow}>➔</div>
          <div style={styles.flowStepNode}>
            <div style={styles.stepBadge}>3</div>
            <h4 style={styles.stepNodeTitle}>AI Active Assist</h4>
            <p style={styles.stepNodeDesc}>Local neural networks initiate real-time computer vision scanning.</p>
          </div>
          <div style={styles.flowArrow}>➔</div>
          <div style={styles.flowStepNode}>
            <div style={{...styles.stepBadge, backgroundColor: '#ef4444'}}>4</div>
            <h4 style={{...styles.stepNodeTitle, color: '#f87171'}}>SOS Triggers</h4>
            <p style={styles.stepNodeDesc}>Instant threshold monitoring broadcasts live spatial coordinate feeds.</p>
          </div>
        </div>
      </section>

    </div>
  );
}

// 🎨 CORE PREMIUM GLASSMORPHIC STYLING MATRIX WITH ANIMATED BACKGROUND
const styles = {
  // pageContainer: { 
  //   background: 'linear-gradient(-45deg, #0d131f, #161d2d, #0b0f16, #121b2d)',
  //   backgroundSize: '400% 400%',
  //   animation: 'gradientShift 12s ease infinite',
  //   color: '#ffffff', 
  //   fontFamily: 'system-ui, -apple-system, sans-serif', 
  //   minHeight: '100vh', 
  //   padding: '0 20px',
  //   boxSizing: 'border-box'
  // },
  
  // NAVBAR (Home and GetStarted are now correctly aligned side by side)
  navbar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 0', maxWidth: '1200px', margin: '0 auto', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' },
  navLogo: { fontSize: '1.4rem', fontWeight: '800', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' },
  logoIcon: { color: '#3b82f6' },
  navLinksRight: { display: 'flex', gap: '28px', alignItems: 'center' },
  navLinkItemClickable: { color: '#94a3b8', fontSize: '0.95rem', fontWeight: '600', cursor: 'pointer', transition: 'color 0.2s', '&:hover': { color: '#ffffff' } },
  navCtaBtn: { backgroundColor: '#2563eb', color: '#ffffff', border: 'none', padding: '12px 24px', borderRadius: '10px', fontWeight: '700', fontSize: '0.9rem', cursor: 'pointer', boxShadow: '0 4px 14px rgba(37, 99, 235, 0.3)', transition: 'all 0.2s ease' },

  // HERO SECTION
  heroSection: { display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '100px 10px 70px 10px', maxWidth: '800px', margin: '0 auto' },
  logoBadge: { backgroundColor: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(37, 99, 235, 0.4)', color: '#60a5fa', padding: '6px 14px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '800', letterSpacing: '0.5px', marginBottom: '24px' },
  heroTitle: { fontSize: '3.6rem', fontWeight: '900', margin: '0 0 18px 0', letterSpacing: '-1.5px', background: 'linear-gradient(to right, #ffffff, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: '1.2' },
  heroSubtitle: { color: '#94a3b8', fontSize: '1.15rem', lineHeight: '1.6', margin: '0 0 36px 0' },
  heroChecklistRow: { display: 'flex', gap: '24px', color: '#10b981', fontWeight: '700', fontSize: '0.95rem' },
  checkItem: { display: 'flex', alignItems: 'center', gap: '6px' },

  // SECTION UNIVERSALS
  sectionContainer: { maxWidth: '1200px', margin: '0 auto', padding: '55px 0' },
  sectionHeaderBox: { marginBottom: '36px', textAlign: 'left' },
  sectionMainTitle: { fontSize: '1.9rem', fontWeight: '800', margin: '0 0 6px 0', color: '#ffffff' },
  sectionSubTitle: { color: '#64748b', fontSize: '0.95rem', margin: 0 },

  // MODULE CARDS LAYER
  modulesGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '26px' },
  moduleCard: { backgroundColor: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.04)', backdropFilter: 'blur(16px)', borderRadius: '24px', padding: '28px', display: 'flex', flexDirection: 'column', position: 'relative', boxSizing: 'border-box', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' },
  cardIconBox: { width: '56px', height: '56px', borderRadius: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.8rem', marginBottom: '20px' },
  cardTitle: { fontSize: '1.4rem', fontWeight: '800', color: '#ffffff', margin: '0 0 10px 0' },
  cardBulletList: { listStyle: 'none', padding: 0, margin: '0 0 16px 0', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.9rem', color: '#10b981', fontWeight: '700' },
  cardDescription: { color: '#94a3b8', fontSize: '0.88rem', lineHeight: '1.5', margin: '0 0 24px 0', flexGrow: 1 },
  cardActionBtn: { width: '100%', padding: '12px 16px', borderRadius: '10px', backgroundColor: '#2563eb', border: 'none', color: '#ffffff', fontSize: '0.95rem', fontWeight: '700', cursor: 'pointer', transition: 'all 0.2s' },

  // PROFILE BANNER LAYER
  profileRegistrationBanner: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.04)', backdropFilter: 'blur(16px)', borderRadius: '24px', padding: '28px 32px', boxSizing: 'border-box', flexWrap: 'wrap', gap: '20px' },
  profileMetaLeft: { display: 'flex', alignItems: 'center', gap: '20px', maxWidth: '70%' },
  profileAvatarIcon: { width: '52px', height: '52px', borderRadius: '50%', backgroundColor: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6', fontSize: '1.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0 },
  profileSetupCtaBtn: { backgroundColor: '#ffffff', color: '#0d131f', border: 'none', padding: '14px 24px', borderRadius: '12px', fontWeight: '800', fontSize: '0.95rem', cursor: 'pointer', boxShadow: '0 4px 12px rgba(255,255,255,0.1)' },

  // FLOWCHART METRICS
  flowchartTrack: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0.2)', border: '1px solid rgba(255, 255, 255, 0.04)', padding: '30px', borderRadius: '24px', flexWrap: 'wrap', gap: '20px' },
  flowStepNode: { flex: 1, minWidth: '160px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' },
  stepBadge: { width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#2563eb', color: '#ffffff', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: '900', fontSize: '0.9rem' },
  stepNodeTitle: { color: '#ffffff', fontSize: '1rem', fontWeight: '800', margin: 0 },
  stepNodeDesc: { color: '#64748b', fontSize: '0.78rem', margin: 0, lineHeight: '1.3' },
  flowArrow: { fontSize: '1.5rem', color: '#1e293b', fontWeight: 'bold' }
};

export default Home;







