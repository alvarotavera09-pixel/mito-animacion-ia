// Código enfocado en Texto a Video
import React, { useState } from 'react';

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  return (
    <div style={{ backgroundColor: '#000', minHeight: '100vh', color: 'white', fontFamily: 'system-ui', padding: '20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '3rem', color: '#00ffcc' }}>Mito Video AI 🎬</h1>
        <p>Escribe tu idea y la IA creará el video del objeto</p>
      </header>

      <div style={{ maxWidth: '600px', margin: '0 auto', background: '#111', padding: '30px', borderRadius: '30px', border: '1px solid #222' }}>
        <label style={{ display: 'block', marginBottom: '15px', fontSize: '1.2rem' }}>Describe la escena:</label>
        <textarea 
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ej: Una almohada bailando salsa en una fiesta..."
          style={{ width: '100%', height: '120px', borderRadius: '15px', padding: '15px', backgroundColor: '#222', color: 'white', border: 'none', fontSize: '1rem' }}
        />

        <button 
          onClick={() => setIsGenerating(true)}
          style={{ width: '100%', marginTop: '20px', padding: '20px', borderRadius: '50px', border: 'none', backgroundColor: '#00ffcc', color: '#000', fontWeight: 'bold', fontSize: '1.2rem', cursor: 'pointer' }}
        >
          {isGenerating ? "Generando Video..." : "CREAR VIDEO MÁGICO"}
        </button>

        {isGenerating && (
          <div style={{ marginTop: '30px', textAlign: 'center', color: '#00ffcc' }}>
             <p>✨ La IA está dibujando tu video de: "{prompt}"</p>
             <div className="loader"></div> 
          </div>
        )}
      </div>
    </div>
  );
}
