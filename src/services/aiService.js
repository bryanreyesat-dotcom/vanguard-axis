// src/services/aiService.js

/**
 * Simulador de análisis de seguridad
 * Paso 1: Recibe la URL
 * Paso 2: Simula un proceso de pensamiento
 * Paso 3: Devuelve una respuesta estructurada
 */
export const analyzeUrl = async (url) => {
    console.log("Iniciando algoritmo para:", url);

    // Simulamos una espera de red de 2 segundos
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Por ahora, devolvemos un objeto de prueba
    // Esto es lo que luego nos dará la IA de Gemini
    return {
        score: Math.floor(Math.random() * 100), // Puntuación aleatoria 0-100
        isSafe: url.includes("https"),
        message: "Análisis preliminar completado: Verificando protocolos SSL.",
        redFlags: ["Dominio nuevo", "Falta certificado EV"]
    };
};