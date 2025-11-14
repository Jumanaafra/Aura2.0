<<<<<<< Updated upstream
// screens/VisuallyImpairedMain.tsx

import React, { useState, useEffect, useRef } from 'react';
import { Page, Message } from '../../types';
import { Icon } from '../../components/Icon';
// import { GoogleGenAI } from '@google/genai'; // Original code had this, but mock is used
import './VisuallyImpairedMain.css'; // <-- PUDHU CSS FILE-A INGA IMPORT PANNIRUKKOM

// Mock service for Gemini API
const mockGeminiService = {
  async describeImage(prompt: string): Promise<string> {
    console.log("Mocking Gemini call for prompt:", prompt);
    // This is where you would put the actual Gemini API call.
    // We will just return a mocked response after a delay.
    return new Promise(resolve => {
      setTimeout(() => {
        if (prompt.toLowerCase().includes("what's in front of me")) {
           resolve("You are looking at a wooden desk with a laptop, a coffee mug, and a notebook on it. The laptop is open.");
        } else {
           resolve("I see a standard room interior. Please be more specific if you'd like more details.");
        }
      }, 2000);
    });
  }
};
=======
import React, { useState, useEffect, useRef } from 'react';
import { Page } from '../../types';
import { Icon } from '../../components/Icon';
import './VisuallyImpairedMain.css';
>>>>>>> Stashed changes

interface VisuallyImpairedMainProps {
  setPage: (page: Page) => void;
}

export const VisuallyImpairedMain: React.FC<VisuallyImpairedMainProps> = ({ setPage }) => {
<<<<<<< Updated upstream
  const [messages, setMessages] = useState<Message[]>([
      { sender: 'You', text: "Describe what's in front of me.", timestamp: '10:31 AM' },
      { sender: 'IRIS', text: "You are looking at a wooden desk with a laptop, a coffee mug, and a notebook on it. The laptop is open.", timestamp: '10:31 AM' }
  ]);
  const [isListening, setIsListening] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSpeak = async () => {
    setIsListening(true);
    const newPrompt = "What's in front of me?"; // In a real app, this would come from speech-to-text
    
    const userMessage: Message = {
      sender: 'You',
      text: newPrompt,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    
    setMessages(prev => [...prev, userMessage]);
    
    // Add a loading message for IRIS
    const loadingMessage: Message = {
      sender: 'IRIS',
      text: 'Thinking...',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages(prev => [...prev, loadingMessage]);

    try {
      const responseText = await mockGeminiService.describeImage(newPrompt);
      const irisResponse: Message = {
        sender: 'IRIS',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
       setMessages(prev => [...prev.slice(0, -1), irisResponse]);
    } catch (error) {
      console.error("Error getting description:", error);
      const errorMessage: Message = {
        sender: 'IRIS',
        text: "I'm sorry, I couldn't process that. Please try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev.slice(0, -1), errorMessage]);
    } finally {
        setIsListening(false);
=======
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState("Tap screen & ask anything...");
  const [isListening, setIsListening] = useState(false);

  // 1. கேமராவை ஆன் செய்தல்
  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: "environment" } 
        });
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch (err) {
        console.error("Camera Error:", err);
        setStatus("Camera Error 🔴");
      }
    };
    startCamera();
  }, []);

  // 2. கைடுக்காக (Guide) வீடியோவை 3 வினாடிக்கு ஒருமுறை அனுப்புதல் (Auto Sync)
  useEffect(() => {
    const interval = setInterval(() => {
      sendToGuide();
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const sendToGuide = async () => {
    if (!videoRef.current) return;
    try {
      const imageBase64 = captureImage();
      // லொகேஷன் எடுத்து அனுப்புதல்
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const location = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        await fetch('http://localhost:5000/api/device/update', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image: imageBase64, location }),
        });
      }, () => {}, { timeout: 5000 });
    } catch (err) {
      // Silent fail for background sync
    }
  };

  // படத்தை எடுக்கும் ஃபங்ஷன்
  const captureImage = () => {
    if (!videoRef.current) return "";
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth / 2;
    canvas.height = videoRef.current.videoHeight / 2;
    canvas.getContext('2d')?.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.6);
  };

  // 3. வாய்ஸ் அவுட்புட் (பேசி காட்டும்)
  const speak = (text: string) => {
    window.speechSynthesis.cancel(); // பழைய பேச்சை நிறுத்து
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9; // கொஞ்சம் மெதுவாக பேசும்
    window.speechSynthesis.speak(utterance);
  };

  // 4. வாய்ஸ் இன்புட் (பேச்சை கேட்கும்)
  const startListening = () => {
    if (isListening) return;
    
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice input not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US'; // தமிங்கிலீஷ் புரிய இது போதும்
    recognition.start();
    setIsListening(true);
    setStatus("Listening... (Speak now) 🎤");

    recognition.onresult = async (event: any) => {
      const transcript = event.results[0][0].transcript;
      setStatus(`You asked: "${transcript}"`);
      setIsListening(false);
      await analyzeImage(transcript); // கேள்வியுடன் படத்தை அனுப்பு
    };

    recognition.onerror = () => {
      setStatus("Didn't catch that. Tap & try again.");
      setIsListening(false);
    };
  };

  // 5. AI-யிடம் கேள்வி கேட்டல்
  const analyzeImage = async (query: string) => {
    const imageBase64 = captureImage();
    setStatus("Analyzing...");
    
    try {
      const response = await fetch('http://localhost:5000/api/ai/describe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            imageBase64, 
            // இங்கு தான் மேஜிக் நடக்கிறது (Tanglish Support)
            prompt: `User asked: "${query}". Look at the image and answer in Tanglish (Tamil mixed English) or English appropriately. Keep it short and helpful for a blind person.` 
        }),
      });

      const data = await response.json();
      const reply = data.description || "Sorry, I couldn't verify that.";
      setStatus(reply);
      speak(reply); // பதிலை சத்தமாக படிக்கும்

    } catch (error) {
      setStatus("Error connecting to AI.");
      speak("Error connecting to AI.");
>>>>>>> Stashed changes
    }
  };

  return (
<<<<<<< Updated upstream
    <div className="vim-container">
      <header className="vim-header">
        <h1 className="vim-header-title">IRIS</h1>
        <div className="vim-header-icons">
          <span>🔋</span> {/* Battery Icon */}
          <button onClick={() => setPage(Page.SETTINGS)}>
            <Icon name="settings" className="vim-icon-settings"/>
          </button>
          <span>📶</span> {/* Wifi Icon */}
=======
    // இந்த 'vim-container' முழுவதும் இப்போது ஒரு பட்டன் போல செயல்படும்
    <div className="vim-container" onClick={startListening}>
      <header className="vim-header">
        <h1 className="vim-header-title">IRIS Vision</h1>
        <div onClick={(e) => e.stopPropagation()}> {/* Settings பட்டனை அழுத்தினால் வாய்ஸ் ஆன் ஆகாது */}
            <button onClick={() => setPage(Page.SETTINGS)}><Icon name="settings" className="vim-icon-settings"/></button>
>>>>>>> Stashed changes
        </div>
      </header>

      <div className="vision-active-container">
<<<<<<< Updated upstream
        <img src="https://picsum.photos/400/300?blur=2" alt="Blurred background" className="vision-active-bg-img"/>
        <div className="vision-active-overlay">
            <div className="vision-active-pulse-container">
                <div className="vision-active-pulse-ring vision-active-pulse-ring-1"></div>
                <div className="vision-active-pulse-ring vision-active-pulse-ring-2"></div>
                <Icon name="eye" className="vision-active-eye-icon" />
            </div>
            <p className="vision-active-text">AI Vision Active</p>
        </div>
      </div>
      
      <main className="chat-container">
        {messages.map((msg, index) => (
          <div key={index} className={`chat-message-row ${msg.sender === 'You' ? 'chat-message-row-user' : ''}`}>
             {msg.sender === 'IRIS' && (
                <div className="chat-avatar-iris">
                    <Icon name="logo" className="chat-avatar-iris-icon"/>
                </div>
             )}
             <div className={`chat-message-content ${msg.sender === 'You' ? 'chat-message-content-user' : ''}`}>
                <div className={`chat-message-header ${msg.sender === 'You' ? 'chat-message-header-user' : ''}`}>
                    <p className="chat-sender-name">{msg.sender}</p>
                    <p className="chat-timestamp">{msg.timestamp}</p>
                </div>
                 <p className={`chat-bubble ${msg.sender === 'You' ? 'chat-bubble-user' : 'chat-bubble-iris'}`}>{msg.text}</p>
             </div>
             {msg.sender === 'You' && (
                 <img src="https://picsum.photos/seed/user/40/40" alt="User avatar" className="chat-avatar-user"/>
             )}
          </div>
        ))}
        <div ref={chatEndRef} />
      </main>

      <footer className="vim-footer">
        <div className="footer-content">
            <button
                onClick={handleSpeak}
                disabled={isListening}
                className={`speak-button ${isListening ? 'speak-button-listening' : 'speak-button-default'}`}
            >
                <Icon name="microphone" className="speak-button-icon" />
            </button>
            <p className="speak-button-label">Tap to Speak</p>
            <button onClick={() => setPage(Page.EMERGENCY_ALERT)} className="sos-button">
                SOS
            </button>
=======
        <video ref={videoRef} autoPlay playsInline muted className="vision-active-bg-img" />
        
        {/* Status Overlay */}
        <div className="vim-status-box">
            <p>{status}</p>
        </div>

        {isListening && (
            <div className="vision-active-overlay">
                <div className="vision-active-pulse-container">
                    <div className="vision-active-pulse-ring vision-active-pulse-ring-1"></div>
                    <Icon name="microphone" className="vision-active-eye-icon" />
                </div>
                <p className="vision-active-text">Listening...</p>
            </div>
        )}
      </div>
      
      <footer className="vim-footer">
        <div className="footer-content">
            {/* பெரிய பட்டன் (Optional Visual Aid) */}
            <button className={`speak-button ${isListening ? 'speak-button-listening' : 'speak-button-default'}`}>
                <Icon name="microphone" className="speak-button-icon" />
            </button>
            <p className="speak-button-label">Tap Anywhere to Ask</p>
>>>>>>> Stashed changes
        </div>
      </footer>
    </div>
  );
};