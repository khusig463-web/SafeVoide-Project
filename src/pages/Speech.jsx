// import React from 'react';

// function Speech() {
//   return (
//     <div style={{ padding: '20px', textAlign: 'center' }}>
//       <h2>🗣️ Speech Assistance Module</h2>
//       <p>Text-to-Speech Voice Triggers yahan aayenge.</p>
//     </div>
//   );
// }

// export default Speech;







import React, { useState } from "react";

const Speech = () => {
  const [text, setText] = useState("");

  const speakText = (message) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(message);
      utterance.lang = "en-US";
      utterance.rate = 0.95;

      window.speechSynthesis.speak(utterance);
    }
  };

  const speakFromInput = () => {
    if (text.trim() !== "") {
      speakText(text);
    }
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

        body{
          background:#0b0f19;
        }

        .speech-page{
          background:#0b0f19;
          min-height:100vh;
          display:flex;
          flex-direction:column;
          justify-content:center;
          align-items:center;
          padding:40px 20px;
          color:#fff;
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
          width:100%;
          max-width:900px;
        }

        .back-hub-btn:hover{
          color:#3b82f6;
        }

        .app-card{
          width:100%;
          max-width:900px;
          background:rgba(17,24,39,.6);
          backdrop-filter:blur(16px);
          border:1px solid rgba(255,255,255,.05);
          border-radius:24px;
          padding:40px;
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

        .speech-icon{
          font-size:2rem;
          color:#a855f7;
          text-shadow:0 0 20px rgba(168,85,247,.6);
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
          font-size:.95rem;
          color:#94a3b8;
          max-width:600px;
          margin:0 auto 30px;
          line-height:1.5;
        }

        .glass-input-wrapper{
          background:rgba(255,255,255,.02);
          border:1px solid rgba(255,255,255,.05);
          border-radius:16px;
          padding:20px;
          display:flex;
          flex-direction:column;
          gap:15px;
        }

        textarea{
          width:100%;
          background:transparent;
          border:none;
          outline:none;
          color:#f1f5f9;
          font-size:1rem;
          resize:none;
        }

        textarea::placeholder{
          color:#64748b;
        }

        .action-btn{
          align-self:flex-end;
          background:linear-gradient(135deg,#2563eb,#1d4ed8);
          border:none;
          color:white;
          font-weight:700;
          padding:12px 28px;
          border-radius:12px;
          cursor:pointer;
          transition:.25s;
        }

        .action-btn:hover{
          transform:scale(1.03);
        }

        .grid-title{
          font-size:.85rem;
          font-weight:700;
          color:#64748b;
          text-transform:uppercase;
          letter-spacing:1px;
          margin:30px 0 15px;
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
          background:rgba(255,255,255,.05);
          transform:translateY(-4px);
        }

        .emoji{
          font-size:1.8rem;
        }

        .phrase-txt h4{
          color:#f8fafc;
          margin-bottom:4px;
        }

        .phrase-txt p{
          font-size:.8rem;
          color:#64748b;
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

      <div className="speech-page">
        <a href="/" className="back-hub-btn">
          ← Back to Main Hub
        </a>

        <div className="app-card">
          <header className="module-header text-center">
            <div className="logo-area">
              <span className="speech-icon">🎧</span>
              <h1>
                Speech <span>Support</span>
              </h1>
            </div>

            <p className="subtitle">
              Trigger high-decibel automated voice phrases custom configured
              for communication needs.
            </p>
          </header>

          <div className="glass-input-wrapper">
            <textarea
              rows="4"
              placeholder="Type your message here to synthesize high-quality voice output..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />

            <button
              className="action-btn"
              onClick={speakFromInput}
            >
              🔊 Convert To Speech
            </button>
          </div>

          <h3 className="grid-title">
            Quick Accessibility Cards
          </h3>

          <div className="cards-grid">
            <div
              className="phrase-item"
              onClick={() =>
                speakText("Emergency Help requested immediately.")
              }
            >
              <span className="emoji">🆘</span>
              <div className="phrase-txt">
                <h4>Emergency Help</h4>
                <p>Instantly broadcast emergency phrases.</p>
              </div>
            </div>

            <div
              className="phrase-item"
              onClick={() =>
                speakText("Please contact my family right now.")
              }
            >
              <span className="emoji">📞</span>
              <div className="phrase-txt">
                <h4>Call Family</h4>
                <p>Express vital status notifications.</p>
              </div>
            </div>

            <div
              className="phrase-item"
              onClick={() =>
                speakText("I need a glass of water, please.")
              }
            >
              <span className="emoji">💧</span>
              <div className="phrase-txt">
                <h4>Need Water</h4>
                <p>Predefined phrase for quick utility.</p>
              </div>
            </div>

            <div
              className="phrase-item"
              onClick={() =>
                speakText("Can you help me find the path?")
              }
            >
              <span className="emoji">🌐</span>
              <div className="phrase-txt">
                <h4>Navigation Help</h4>
                <p>Request direction mapping assistance.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Speech;