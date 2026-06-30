// import React from 'react';

// function Blind() {
//   return (
//     <div style={{ padding: '20px', textAlign: 'center' }}>
//       <h2>👁️ Blind Assistance Module</h2>
//       <p>Camera aur Object Detection feature yahan aayega.</p>
//     </div>
//   );
// }

// export default Blind;







import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

function Blind() {
  const navigate = useNavigate();
  
  // View States matching your wireframe: 'HOME', 'OBSTACLE', 'NAVIGATION', 'SOS', 'SETTINGS'
  const [currentScreen, setCurrentScreen] = useState('HOME');
  
  // Accessibility Configuration States
  const [voiceSpeed, setVoiceSpeed] = useState(1.0);
  const [language, setLanguage] = useState('hi-IN'); // Hindi/Hinglish default fallback
  const [vibrationIntensity, setVibrationIntensity] = useState('High');
  const [voiceCommands, setVoiceCommands] = useState(true);
  const [volume, setVolume] = useState(80);

  // Simulation Running States
  const [obstacleText, setObstacleText] = useState("Scanning environment...");
  const [navInstruction, setNavInstruction] = useState("Walk straight for 50 meters.");
  
  const loopTimeoutRef = useRef(null);

  // 🔊 CENTRAL TEXT-TO-SPEECH ENGINE
  const speak = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Stop any ongoing speech instantly
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = voiceSpeed;
      utterance.lang = language;
      utterance.volume = volume / 100;
      window.speechSynthesis.speak(utterance);
    }
  };

  // 📳 HAPTIC VIBRATION FEEDBACK TRIPPERS
  const triggerVibration = (ms = 200) => {
    if (window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(ms);
    }
  };

  // Initial greeting when page loads
  useEffect(() => {
    speak("Accessible Home Screen Active. Voice Assistant is monitoring.");
    return () => window.speechSynthesis.cancel();
  }, []);

  // Handle Voice Commands simulation ("Open Navigation" etc.)
  const simulateVoiceCommand = (command) => {
    triggerVibration(150);
    if (command === 'navigation') {
      speak("Where would you like to go?");
      setTimeout(() => {
        speak("Destination selected: Railway Station. Navigation started. Walk straight for 50 meters.");
        setCurrentScreen('NAVIGATION');
      }, 2000);
    }
  };

  // 👁️ OBSTACLE DETECTION UTILITY LOOPS
  useEffect(() => {
    if (currentScreen !== 'OBSTACLE') return;

    const mockObstacles = [
      "Chair ahead, 2 meters.",
      "Concrete Pillar right side, 1 meter.",
      "Clear pathway ahead.",
      "Approaching vehicle, 4 meters."
    ];
    let i = 0;

    const runObstacleEngine = () => {
      if (i >= mockObstacles.length) i = 0;
      setObstacleText(mockObstacles[i]);
      speak(mockObstacles[i]);
      i++;
      loopTimeoutRef.current = setTimeout(runObstacleEngine, 4500); // Feed updates every 4.5s
    };

    loopTimeoutRef.current = setTimeout(runObstacleEngine, 2000);
    return () => clearTimeout(loopTimeoutRef.current);
  }, [currentScreen]);

  // 🧭 NAVIGATION INSTRUCTION UTILITY LOOPS
  useEffect(() => {
    if (currentScreen !== 'NAVIGATION') return;

    const mockNavSteps = [
      { t: "20 meter baad left lijiye.", d: "Next: Turn Left in 20 meters" },
      { t: "Aage seedhiyan hain. Caution, stairs ahead.", d: "Next: Stairs Ahead" },
      { t: "You have arrived at Railway Station.", d: "Arrived at Destination" }
    ];
    let s = 0;

    const runNavigationEngine = () => {
      if (s < mockNavSteps.length) {
        setNavInstruction(mockNavSteps[s].d);
        speak(mockNavSteps[s].t);
        s++;
        loopTimeoutRef.current = setTimeout(runNavigationEngine, 6000); // Step updates every 6s
      }
    };

    loopTimeoutRef.current = setTimeout(runNavigationEngine, 4000);
    return () => clearTimeout(loopTimeoutRef.current);
  }, [currentScreen]);

  // 🆘 SOS IMMEDIATE TRIGGER ROUTE
  const handleSOSActivation = () => {
    triggerVibration([500, 200, 500, 200, 500]); // Heavy pulse vibration pattern
    setCurrentScreen('SOS');
    speak("Emergency SOS Activated! Sharing live location parameters. Ambient microphone recording started.");
  };

  // Navigation action wrappers for easy interface swapping
  const changeScreen = (screenName, announcementText) => {
    triggerVibration(100);
    speak(announcementText);
    setCurrentScreen(screenName);
  };

  return (
    <div style={styles.appContainer}>
      
      {/* 🏠 SCREEN 1: ACCESSIBLE MAIN HOME MENU */}
      {currentScreen === 'HOME' && (
        <div style={styles.viewWrapper}>
          <div style={styles.voiceIndicatorBanner}>
            <span className="live-mic-pulse">🎤</span>
            <div>
              <h3 style={{margin: 0, color: '#60a5fa'}}>Voice Assistant Active</h3>
              <p style={{margin: 0, fontSize: '0.8rem', color: '#94a3b8'}}>Say "Open navigation" or tap modules below.</p>
            </div>
          </div>

          <button onClick={handleSOSActivation} style={styles.megaSosBtn}>
            🔴 BIG SOS BUTTON
          </button>

          <button 
            onClick={() => changeScreen('NAVIGATION', "Navigation started.")}
            style={{...styles.accessibleGridBtn, borderColor: '#3b82f6'}}
          >
            🧭 Start Navigation
          </button>

          <button 
            onClick={() => changeScreen('OBSTACLE', "Obstacle detection activated.")}
            style={{...styles.accessibleGridBtn, borderColor: '#10b981'}}
          >
            👁️ Start Obstacle Detection
          </button>

          <button 
            onClick={() => { triggerVibration(100); speak("Emergency Contacts opened."); }}
            style={{...styles.accessibleGridBtn, borderColor: '#f59e0b'}}
          >
            📞 Emergency Contacts
          </button>

          <button 
            onClick={() => changeScreen('SETTINGS', "Accessibility Settings loaded.")}
            style={{...styles.accessibleGridBtn, borderColor: '#6b7280'}}
          >
            ⚙️ Settings
          </button>

          {/* Hidden/Demo Button for Voice Trigger Mock Testing */}
          <button 
            onClick={() => simulateVoiceCommand('navigation')} 
            style={styles.demoVoiceCmdTrigger}
          >
            🧪 Simulated Demo Voice Command: "Open navigation"
          </button>
        </div>
      )}

      {/* 👁️ SCREEN 2: OBSTACLE DETECTION SCREEN */}
      {currentScreen === 'OBSTACLE' && (
        <div style={styles.viewWrapper}>
          <div style={styles.cameraViewfinderDemo}>
            <div className="scanning-bar-element"></div>
            <span style={{zIndex: 2, fontWeight: '800', color: '#ef4444'}}>📷 CAMERA RUNNING (DEMO FEED)</span>
          </div>

          <div style={styles.telemetryVoiceDisplayCard}>
            <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              <div className="green-radar-dot"></div>
              <h4 style={{margin: 0, color: '#10b981'}}>AI Scanning...</h4>
            </div>
            <h1 style={styles.vocalQuoteText}>🔊 "{obstacleText}"</h1>
          </div>

          <button 
            onClick={() => changeScreen('HOME', "Obstacle detection stopped. Returning to home.")}
            style={styles.megaStopBtn}
          >
            [ Stop Detection ]
          </button>
        </div>
      )}

      {/* 🧭 SCREEN 3: NAVIGATION SCREEN */}
      {currentScreen === 'NAVIGATION' && (
        <div style={styles.viewWrapper}>
          <div style={styles.navHeaderMetaBlock}>
            <span style={{fontSize: '0.85rem', color: '#64748b', fontWeight: 'bold'}}>DESTINATION</span>
            <h2 style={{margin: '4px 0 0 0', color: '#ffffff'}}>Railway Station 🚉</h2>
          </div>

          <div style={styles.voiceGuidanceBadge}>
            <span className="slow-blink-icon">🎙️</span> Voice Guidance ON
          </div>

          <div style={styles.instructionDisplayHub}>
            <span style={{fontSize: '0.8rem', color: '#64748b', fontWeight: 'bold'}}>NEXT ACTION</span>
            <h2 style={{color: '#60a5fa', fontSize: '1.6rem', marginTop: '6px'}}>{navInstruction}</h2>
          </div>

          <button 
            onClick={() => changeScreen('HOME', "Navigation ended. Returning to home.")}
            style={styles.megaStopBtn}
          >
            [ End Navigation ]
          </button>
        </div>
      )}

      {/* 🆘 SCREEN 4: SOS SCREEN */}
      {currentScreen === 'SOS' && (
        <div style={{...styles.viewWrapper, borderColor: '#ef4444'}}>
          <div style={styles.emergencyFlashContainer}>
            <h1 style={{fontSize: '3rem', fontWeight: '900', color: '#ef4444', margin: 0}}>🚨 EMERGENCY</h1>
            <h2 style={{fontSize: '1.8rem', fontWeight: '800', color: '#ffffff', marginTop: '4px'}}>SEND SOS</h2>
          </div>

          <div style={styles.sosLiveTrackingLogs}>
            <div style={styles.sosLogRow}><span className="radar-ping-red">📍</span> Sharing Live Location...</div>
            <div style={styles.sosLogRow}><span className="radar-ping-red">🎤</span> Recording Ambient Audio Started...</div>
          </div>

          <button 
            onClick={() => changeScreen('HOME', "Emergency broadcast standby mode reset.")}
            style={styles.cancelAlertButton}
          >
            ❌ Cancel Emergency SOS
          </button>
        </div>
      )}

      {/* ⚙️ SCREEN 5: ACCESSIBILITY CONFIGURATION SETTINGS */}
      {currentScreen === 'SETTINGS' && (
        <div style={styles.viewWrapper}>
          <h2 style={{fontSize: '1.6rem', fontWeight: '800', marginBottom: '20px', borderBottom: '1px solid #1e293b', paddingBottom: '10px'}}>⚙️ Accessibility Settings</h2>

          <div style={styles.settingsOptionRow}>
            <span style={styles.settingLabel}>🔊 Voice Speed</span>
            <select 
              value={voiceSpeed} 
              onChange={(e) => { setVoiceSpeed(parseFloat(e.target.value)); speak("Speed adjusted"); }}
              style={styles.accessibleSelectInput}
            >
              <option value="0.8">Slow (0.8x)</option>
              <option value="1.0">Normal (1.0x)</option>
              <option value="1.3">Fast (1.3x)</option>
            </select>
          </div>

          <div style={styles.settingsOptionRow}>
            <span style={styles.settingLabel}>🌐 Language</span>
            <select 
              value={language} 
              onChange={(e) => { setLanguage(e.target.value); setTimeout(() => speak("Language parameter assigned"), 200); }}
              style={styles.accessibleSelectInput}
            >
              <option value="hi-IN">Hinglish / Hindi (hi-IN)</option>
              <option value="en-US">English Standard (en-US)</option>
            </select>
          </div>

          <div style={styles.settingsOptionRow}>
            <span style={styles.settingLabel}>📳 Vibration Intensity</span>
            <select 
              value={vibrationIntensity} 
              onChange={(e) => { setVibrationIntensity(e.target.value); triggerVibration(300); }}
              style={styles.accessibleSelectInput}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div style={styles.settingsOptionRow}>
            <span style={styles.settingLabel}>🎤 Voice Commands</span>
            <button 
              onClick={() => { setVoiceCommands(!voiceCommands); speak(`Voice commands ${!voiceCommands ? 'enabled' : 'disabled'}`); }}
              style={{...styles.toggleSettingBtn, backgroundColor: voiceCommands ? '#10b981' : '#ef4444'}}
            >
              {voiceCommands ? "ON" : "OFF"}
            </button>
          </div>

          <div style={styles.settingsOptionRow}>
            <span style={styles.settingLabel}>🔈 Volume ({volume}%)</span>
            <input 
              type="range" min="0" max="100" value={volume}
              onChange={(e) => setVolume(parseInt(e.target.value))}
              style={{width: '120px', cursor: 'pointer'}}
            />
          </div>

          <button 
            onClick={() => changeScreen('HOME', "Settings saved. Returning home.")}
            style={{...styles.megaStopBtn, backgroundColor: '#1f2937', borderColor: '#374151', marginTop: '20px'}}
          >
            ← Back to Main Menu
          </button>
        </div>
      )}

      {/* Dynamic Embedded CSS Keyframes for layout interactions */}
      <style>{`
        @keyframes sweepCamera { 0% { top: 0%; } 100% { top: 100%; } }
        @keyframes pulseMic { 0%, 100% { opacity: 0.4; transform: scale(0.95); } 50% { opacity: 1; transform: scale(1.1); } }
        @keyframes radarAlert { 0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); } 70% { box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); } 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); } }
        .scanning-bar-element { position: absolute; width: 100%; height: 3px; background: #ef4444; box-shadow: 0 0 8px #ef4444; animation: sweepCamera 2.5s linear infinite; top: 0; left: 0; }
        .live-mic-pulse { animation: pulseMic 1.5s infinite ease-in-out; display: inline-block; fontSize: '1.3rem'; }
        .slow-blink-icon { animation: pulseMic 2s infinite ease-in-out; display: inline-block; }
        .green-radar-dot { width: 10px; height: 10px; background-color: #10b981; border-radius: 50%; box-shadow: 0 0 8px #10b981; animation: pulseMic 1.2s infinite; }
        .radar-ping-red { animation: pulseMic 1s infinite; display: inline-block; }
      `}</style>
    </div>
  );
}

// 🎨 HIGH-ACCESSIBILITY MINIMALIST CSS STYLES
const styles = {
  appContainer: { maxWidth: '500px', margin: '0 auto', padding: '10px 0', boxSizing: 'border-box' },
  viewWrapper: { backgroundColor: '#111827', border: '2px solid #1e293b', borderRadius: '28px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', boxSizing: 'border-box' },
  voiceIndicatorBanner: { display: 'flex', alignItems: 'center', gap: '14px', backgroundColor: 'rgba(59, 130, 246, 0.08)', border: '1px dashed #3b82f6', padding: '14px 16px', borderRadius: '14px', boxSizing: 'border-box' },
  
  // HYPER-SIZE LAYOUT BUTTON ELEMENTS
  megaSosBtn: { width: '100%', padding: '26px 16px', borderRadius: '18px', backgroundColor: '#ef4444', border: '3px solid #f87171', color: '#ffffff', fontSize: '1.45rem', fontWeight: '900', cursor: 'pointer', boxShadow: '0 8px 20px rgba(239, 68, 68, 0.35)', boxSizing: 'border-box' },
  accessibleGridBtn: { width: '100%', padding: '22px 16px', borderRadius: '16px', backgroundColor: '#05070c', border: '2px solid', color: '#ffffff', fontSize: '1.25rem', fontWeight: '800', textAlign: 'left', cursor: 'pointer', boxSizing: 'border-box' },
  megaStopBtn: { width: '100%', padding: '24px 16px', borderRadius: '18px', backgroundColor: '#ef4444', border: '2px solid #f87171', color: '#ffffff', fontSize: '1.3rem', fontWeight: '900', cursor: 'pointer', boxSizing: 'border-box', marginTop: '10px', textTransform: 'uppercase' },
  
  // VISION MODULE SPECIFICS
  cameraViewfinderDemo: { height: '160px', backgroundColor: '#05070c', borderRadius: '16px', border: '2px dashed #ef4444', display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', overflow: 'hidden' },
  telemetryVoiceDisplayCard: { backgroundColor: '#05070c', border: '1px solid #1e293b', padding: '20px', borderRadius: '14px' },
  vocalQuoteText: { color: '#60a5fa', fontSize: '1.6rem', fontWeight: '800', margin: '10px 0 0 0', letterSpacing: '-0.3px' },
  
  // NAVIGATION SPECIFICS
  navHeaderMetaBlock: { backgroundColor: '#05070c', border: '1px solid #1e293b', padding: '16px 20px', borderRadius: '14px' },
  voiceGuidanceBadge: { backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '8px 14px', borderRadius: '20px', fontWeight: '800', fontSize: '0.9rem', width: 'fit-content', display: 'flex', gap: '8px', alignItems: 'center' },
  instructionDisplayHub: { backgroundColor: '#05070c', border: '1px solid #1e293b', padding: '20px', borderRadius: '16px' },
  
  // EMERGENCY SPECIFICS
  emergencyFlashContainer: { padding: '20px 0', textAlign: 'center' },
  sosLiveTrackingLogs: { backgroundColor: '#05070c', border: '1px solid #ef4444', padding: '20px', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '12px' },
  sosLogRow: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1rem', fontWeight: 'bold', color: '#cbd5e1' },
  cancelAlertButton: { width: '100%', padding: '18px', borderRadius: '14px', backgroundColor: '#1f2937', border: '1px solid #374151', color: '#94a3b8', fontSize: '1rem', fontWeight: '700', cursor: 'pointer' },
  
  // SETTINGS LAYOUT
  settingsOptionRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#05070c', padding: '14px 16px', borderRadius: '12px', border: '1px solid #1e293b' },
  settingLabel: { fontSize: '1.05rem', fontWeight: '700', color: '#cbd5e1' },
  accessibleSelectInput: { backgroundColor: '#111827', color: '#ffffff', border: '1px solid #334155', padding: '8px 12px', borderRadius: '6px', fontSize: '0.95rem', fontWeight: '600', outline: 'none', cursor: 'pointer' },
  toggleSettingBtn: { border: 'none', color: '#ffffff', padding: '8px 20px', borderRadius: '6px', fontWeight: '800', fontSize: '0.9rem', cursor: 'pointer' },
  demoVoiceCmdTrigger: { marginTop: '15px', backgroundColor: 'rgba(245, 158, 11, 0.1)', border: '1px dashed #f59e0b', color: '#f59e0b', padding: '10px', borderRadius: '10px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: '600' }
};

export default Blind;