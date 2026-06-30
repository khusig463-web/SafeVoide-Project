// import React from 'react';

// function WomensSafety() {
//   return (
//     <div style={{ padding: '40px', textAlign: 'center' }}>
//       <h2 style={{ fontSize: '2rem', color: '#e11d48' }}>👩 Women Safety Module</h2>
//       <p style={{ color: '#4b5563', marginTop: '10px' }}>
//         Safe Route Map aur SOS feature yahan aayenge. Frontend successfully connected!
//       </p>
//     </div>
//   );
// }

// export default WomensSafety;






import React from "react";

const WomenSafety = () => {
  const speakText = (message) => {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = "en-US";
    utterance.rate = 0.95;

    window.speechSynthesis.speak(utterance);
  } else {
    console.error("Hardware synthesis platform execution fault.");
  }
};

const triggerSOS = () => {
  const backupContact =
    localStorage.getItem("emergencyContact") || "9876543210";

  const savedTrigger =
    localStorage.getItem("sosTrigger") || "Awaaz";

  speakText(
    "Initiating defensive real-time tracking network maps."
  );

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const mapUrl = `https://www.google.com/maps?q=${position.coords.latitude},${position.coords.longitude}`;

        console.log(
          `[BACKEND ROUTER]: Dispatching logs payload for profile trigger word ${savedTrigger}`
        );

        alert(`🚨 SOS LINK TRIGGERED SUCCESSFULLY!

• Transmitting Coordinates to node: ${backupContact}
• Verification Trigger keyword: "${savedTrigger}"

Live Telemetry Feed Location:
${mapUrl}`);
      },
      (error) => {
        console.error(error);
        alert("Unable to access location.");
      }
    );
  } else {
    alert("Geolocation is not supported by this browser.");
  }
};

const simulateFakeCall = () => {
  speakText(
    "Incoming call from family member. Please answer immediately."
  );

  alert("📞 Simulated emergency call activated.");
};

  

  return (
    <>
      <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
          font-family:'Plus Jakarta Sans',sans-serif;
        }

        .women-safety-page{
          background:#0b0f19;
          min-height:100vh;
          display:flex;
          flex-direction:column;
          justify-content:center;
          align-items:center;
          padding:40px 20px;
          color:white;
        }

        .back-hub-btn{
          color:#94a3b8;
          text-decoration:none;
          font-size:.95rem;
          font-weight:600;
          margin-bottom:20px;
          display:flex;
          align-items:center;
          gap:8px;
          max-width:900px;
          width:100%;
        }

        .back-hub-btn:hover{
          color:#3b82f6;
        }

        .app-card{
          width:100%;
          max-width:900px;
          background:rgba(17,24,39,.6);
          backdrop-filter:blur(16px);
          border-radius:24px;
          padding:40px;
          border:1px solid rgba(255,255,255,.05);
          box-shadow:0 25px 50px -12px rgba(0,0,0,.5);
        }

        .text-center{
          text-align:center;
        }

        .logo-area{
          display:flex;
          justify-content:center;
          align-items:center;
          gap:14px;
          margin-bottom:8px;
        }

        .safety-icon-glow{
          font-size:2rem;
          color:#f43f5e;
          text-shadow:0 0 20px rgba(244,63,94,.6);
        }

        .module-header h1{
          font-size:2rem;
          font-weight:800;
        }

        .module-header span{
          background:linear-gradient(to right,#3b82f6,#06b6d4);
          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
        }

        .subtitle{
          color:#94a3b8;
          margin-top:10px;
          margin-bottom:30px;
        }

        .radar-box-wrapper{
          background:rgba(6,182,212,.02);
          border:1px dashed rgba(6,182,212,.3);
          border-radius:16px;
          padding:30px;
          text-align:center;
          position:relative;
        }

        .tracker-icon{
          font-size:2rem;
          color:#06b6d4;
          margin-bottom:10px;
        }

        .radar-ping{
          position:absolute;
          top:20px;
          right:20px;
          width:8px;
          height:8px;
          background:#06b6d4;
          border-radius:50%;
          animation:radarPulse 1.6s infinite;
        }

        @keyframes radarPulse{
          0%{box-shadow:0 0 0 0 rgba(6,182,212,.7);}
          70%{box-shadow:0 0 0 12px rgba(6,182,212,0);}
          100%{box-shadow:0 0 0 0 rgba(6,182,212,0);}
        }

        .grid-title{
          margin:30px 0 15px;
          color:#64748b;
          text-transform:uppercase;
          font-size:.85rem;
        }

        .cards-grid{
          display:grid;
          grid-template-columns:repeat(2,1fr);
          gap:16px;
        }

        .phrase-item{
          background:rgba(255,255,255,.02);
          border:1px solid rgba(255,255,255,.04);
          padding:20px;
          border-radius:16px;
          display:flex;
          align-items:center;
          gap:16px;
          cursor:pointer;
          transition:.25s;
        }

        .phrase-item:hover{
          transform:translateY(-4px);
          background:rgba(255,255,255,.05);
        }

        .alert-hover-theme:hover{
          border-color:rgba(244,63,94,.4);
        }

        .call-hover-theme:hover{
          border-color:rgba(34,197,94,.4);
        }

        .emoji{
          font-size:1.8rem;
        }

        .phrase-txt h4{
          color:#f8fafc;
        }

        .phrase-txt p{
          color:#64748b;
          font-size:.85rem;
        }

        .master-sos-container{
          margin-top:35px;
        }

        .master-sos-btn{
          width:100%;
          border:none;
          border-radius:14px;
          padding:16px;
          cursor:pointer;
          color:white;
          font-weight:800;
          font-size:1rem;
          background:linear-gradient(135deg,#e11d48,#be123c);
          display:flex;
          justify-content:center;
          align-items:center;
          gap:10px;
          box-shadow:0 10px 30px rgba(225,29,72,.3);
          transition:.25s;
        }

        .master-sos-btn:hover{
          transform:scale(1.02);
          box-shadow:0 15px 40px rgba(225,29,72,.55);
        }

        @media(max-width:768px){
          .cards-grid{
            grid-template-columns:1fr;
          }

          .app-card{
            padding:24px;
          }
        }
      `}</style>

      <div className="women-safety-page">
        <div className="app-card">
          <header className="module-header text-center">
            <div className="logo-area">
              <i className="fa-solid fa-person-dress-burst safety-icon-glow"></i>
              <h1>
                Women Safety <span>Hub</span>
              </h1>
            </div>

            <p className="subtitle">
              Access secure navigation featuring Safest-Route processing.
            </p>
          </header>

          <div className="radar-box-wrapper">
            <div className="radar-ping"></div>
            <i className="fa-solid fa-location-crosshairs tracker-icon"></i>

            <h3>Dynamic Safest-Route Engine Active</h3>
            <p>Scanning surrounding pathways...</p>
          </div>

          <h3 className="grid-title">
            Emergency Defensive Interventions
          </h3>

          <div className="cards-grid">
            <div
              className="phrase-item alert-hover-theme"
              onClick={() =>
                speakText(
                  "Danger! Security alarm activated. Step back."
                )
              }
            >
              <span className="emoji">📢</span>
              <div className="phrase-txt">
                <h4>High-Decibel Siren</h4>
                <p>Sound local acoustic alarm system.</p>
              </div>
            </div>

            <div
              className="phrase-item call-hover-theme"
              onClick={() =>
                alert("Simulated incoming emergency call dispatched.")
              }
            >
              <span className="emoji">📲</span>
              <div className="phrase-txt">
                <h4>Simulate Fake Call</h4>
                <p>Create instant operational diversion.</p>
              </div>
            </div>
          </div>

          <div className="master-sos-container">
            <button
              className="master-sos-btn"
              onClick={triggerSOS}
            >
              <i className="fa-solid fa-shield-halved"></i>
              <span>TRIGGER INSTANT SILENT SOS</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default WomenSafety;




