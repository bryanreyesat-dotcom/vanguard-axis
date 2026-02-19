import { useState } from 'react'
import { analyzeUrl } from './services/aiService'

function App() {
  const [url, setUrl] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleCheck = async () => {
    setLoading(true)
    const data = await analyzeUrl(url)
    setResult(data)
    setLoading(false)
  }

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>Vanguard Axis: Sentinel</h1>
      <p>Prueba nuestro algoritmo de seguridad (Fase 1)</p>
      
      <input 
        type="text" 
        placeholder="Pega un link sospechoso aquí..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ padding: '10px', width: '300px', borderRadius: '8px', border: '1px solid #ccc' }}
      />
      
      <button 
        onClick={handleCheck}
        disabled={loading}
        style={{ marginLeft: '10px', padding: '10px 20px', cursor: 'pointer' }}
      >
        {loading ? 'Analizando...' : 'Escanear'}
      </button>

      {result && (
        <div style={{ marginTop: '20px', padding: '20px', border: '1px solid #000', borderRadius: '10px' }}>
          <h3>Resultado del Algoritmo:</h3>
          <p>Confianza: <strong>{result.score}%</strong></p>
          <p>Estado: {result.isSafe ? '✅ Seguro' : '❌ Sospechoso'}</p>
          <ul>
            {result.redFlags.map((flag, i) => <li key={i}>{flag}</li>)}
          </ul>
        </div>
      )}
    </div>
  )
}

export default App