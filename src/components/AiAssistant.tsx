import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, LiveServerMessage, FunctionDeclaration } from '@google/genai';
import { Mic, X, Activity, Cpu, Zap, Eye, Hand } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Helper Functions for Audio Encoding/Decoding ---
function createBlob(data: Float32Array): any {
  const l = data.length;
  const int16 = new Int16Array(l);
  for (let i = 0; i < l; i++) {
    const s = Math.max(-1, Math.min(1, data[i]));
    int16[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
  }
  const buffer = new Uint8Array(int16.buffer);
  let binary = '';
  const len = buffer.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(buffer[i]);
  }
  const base64Data = btoa(binary);
  return {
    data: base64Data,
    mimeType: 'audio/pcm;rate=16000',
  }; 
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

// AudioWorklet processor code
const workletCode = `
class PCMProcessor extends AudioWorkletProcessor {
  process(inputs, outputs, parameters) {
    const input = inputs[0];
    if (input && input.length > 0) {
      const float32Data = input[0];
      if (float32Data) {
          this.port.postMessage(new Float32Array(float32Data));
      }
    }
    return true;
  }
}
registerProcessor('pcm-processor', PCMProcessor);
`;

// --- Function Declarations for Navigation ---
const navigateFunction: FunctionDeclaration = {
  name: 'navigate_to_section',
  description: 'Navega automáticamente a una sección específica y la señala físicamente en la pantalla.',
  parameters: {
    type: 'OBJECT' as any,
    properties: {
      sectionId: {
        type: 'STRING' as any,
        description: 'El ID de la sección HTML a la que navegar.',
        enum: [
            "services", "portfolio", "process", "contact-info", "about", 
            "history-quillants", "history-media", "history-romas", "history-politics", 
            "history-emily", "history-hotel", "history-barber", "history-encanto"
        ]
      }
    },
    required: ['sectionId']
  }
};

const fullBiography = `
DAVID JAIMES - PERFIL DETALLADO:
David Jaimes es un joven emprendedor, desarrollador de software y estratega tecnológico colombiano.
Estudios: Actualmente (2026) cursa Administración de Empresas.
Experiencia Técnica: Experto en JavaScript, Electron, Firebase.

HISTORIA DE PLAGO CORPORATION:
1. EL ORIGEN (2020): Nace Plago Corp con Quillants (Barranquilla).
2. ETAPA CREATIVA (2021-2023): Iglesia La Cosecha (Aguachica). Streaming y video.
3. CONSOLIDACIÓN (2022-2025): Romas Pizza, Campañas Políticas, Emily Sofía, Hotel Quintas, Barber Place, Encanto Latino (Canadá).
`;

const AiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lookDirection, setLookDirection] = useState({ x: 0, y: 0 }); 
  const [isPointing, setIsPointing] = useState(false); 
  
  // Refs
  const inputAudioContext = useRef<AudioContext | null>(null);
  const outputAudioContext = useRef<AudioContext | null>(null);
  const nextStartTime = useRef<number>(0);
  const sources = useRef<Set<AudioBufferSourceNode>>(new Set());
  const sessionRef = useRef<any>(null);
  const workletNodeRef = useRef<AudioWorkletNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const activeSessionRef = useRef(false); // Synchronous tracking for callbacks
  
  // Animation Refs
  const eyesInterval = useRef<any>(null);

  // Auto-open effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Cerrar sesión y liberar micrófono si el componente se desmonta en caliente
  useEffect(() => {
    return () => {
      if (activeSessionRef.current) stopSession();
    };
  }, []);

  // Eye Blinking & Random Movement Logic (Idle state)
  useEffect(() => {
    if (isActive && !isPointing) {
      eyesInterval.current = setInterval(() => {
        const x = (Math.random() - 0.5) * 4;
        const y = (Math.random() - 0.5) * 2;
        setLookDirection({ x, y });
      }, 3000);
    } else {
      clearInterval(eyesInterval.current);
      if (!isActive) setLookDirection({ x: 0, y: 0 });
    }
    return () => clearInterval(eyesInterval.current);
  }, [isActive, isPointing]);

  const highlightSection = (id: string) => {
    setIsPointing(true);
    setLookDirection({ x: -12, y: 4 }); 

    const element = document.getElementById(id);
    if (element) {
      const isHistoryItem = id.startsWith('history-');
      element.scrollIntoView({ behavior: 'smooth', block: isHistoryItem ? 'center' : 'start' });
      element.classList.add('ring-4', 'ring-neon-red', 'ring-offset-4', 'ring-offset-black', 'transition-all', 'duration-500');
      
      setTimeout(() => {
        element.classList.remove('ring-4', 'ring-neon-red', 'ring-offset-4', 'ring-offset-black');
        setIsPointing(false);
        setLookDirection({ x: 0, y: 0 });
      }, 4000);
    }
  };

  const stopSession = () => {
    // 1. Set flag immediately to stop any pending callbacks
    activeSessionRef.current = false;
    
    // 2. Update UI state
    setIsActive(false);
    setIsSpeaking(false);
    setIsPointing(false);
    
    // 3. Stop all audio sources immediately
    sources.current.forEach(source => {
        try { source.stop(); } catch(e) {}
    });
    sources.current.clear();
    
    // 4. Disconnect worklet to stop recording loop
    if (workletNodeRef.current) {
      workletNodeRef.current.port.onmessage = null; // Remove listener
      try { workletNodeRef.current.disconnect(); } catch(e) {}
      workletNodeRef.current = null;
    }

    // 4b. Soltar el micrófono: sin esto el indicador de grabación del navegador
    // sigue encendido aunque el usuario haya pulsado "Desconectar".
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => {
        try { track.stop(); } catch(e) {}
      });
      mediaStreamRef.current = null;
    }

    // 5. Close session
    if (sessionRef.current) {
       sessionRef.current.then((s: any) => {
           // Double check if close exists and call it
           if (s && typeof s.close === 'function') {
               try { s.close(); } catch(e) { console.debug("Error closing session", e); }
           }
       }).catch(() => {});
       sessionRef.current = null;
    }
    
    // 6. Close Audio Contexts
    if (inputAudioContext.current) {
        try { inputAudioContext.current.close(); } catch(e) {}
        inputAudioContext.current = null;
    }
    if (outputAudioContext.current) {
        try { outputAudioContext.current.close(); } catch(e) {}
        outputAudioContext.current = null;
    }
    nextStartTime.current = 0;
  };

  const startSession = async () => {
    setError(null);
    
    // Check for missing or placeholder API key
    const apiKey = process.env.API_KEY;
    if (!apiKey || apiKey.includes("PLACEHOLDER") || apiKey === "") {
      setError("API KEY No Configurada");
      return;
    }

    // Check for browser support
    if (!window.AudioContext && !(window as any).webkitAudioContext) {
      setError("Audio no soportado en este navegador");
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError("Micrófono no disponible");
      return;
    }

    // Set active immediately
    activeSessionRef.current = true;
    setIsActive(true);
    
    try {
      const ai = new GoogleGenAI({ apiKey: apiKey });
      
      inputAudioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 16000});
      outputAudioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
      
      const outputNode = outputAudioContext.current.createGain();
      outputNode.connect(outputAudioContext.current.destination);

      const blob = new window.Blob([workletCode], { type: 'application/javascript' });
      const workletUrl = URL.createObjectURL(blob);
      
      // Verificar que el contexto existe antes de añadir el módulo
      if (!inputAudioContext.current || !inputAudioContext.current.audioWorklet) {
        throw new Error('AudioContext no disponible');
      }
      
      await inputAudioContext.current.audioWorklet.addModule(workletUrl);

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash',
        callbacks: {
          onopen: () => {
             console.log("NEXUS Online");
             if (!inputAudioContext.current || !activeSessionRef.current) return;
             
             const source = inputAudioContext.current.createMediaStreamSource(stream);
             const workletNode = new AudioWorkletNode(inputAudioContext.current, 'pcm-processor');
             workletNodeRef.current = workletNode;

             workletNode.port.onmessage = (event) => {
               if (!activeSessionRef.current) return; // Strict check

               const inputData = event.data;
               const pcmBlob = createBlob(inputData);
               
               if(sessionRef.current) {
                 sessionRef.current.then((session: any) => {
                   if (!activeSessionRef.current) return; // Strict check inside promise
                   try {
                     session.sendRealtimeInput({ media: pcmBlob });
                   } catch (e) {
                     // Squelch error if socket is closed unexpectedly
                   }
                 }).catch((err: any) => {
                   // Silence errors from sending to closed sessions
                 });
               }
             };

             source.connect(workletNode);
             workletNode.connect(inputAudioContext.current.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            if (!activeSessionRef.current) return;

            if (message.toolCall) {
              for (const fc of message.toolCall.functionCalls) {
                if (fc.name === 'navigate_to_section') {
                   const sectionId = (fc.args as any).sectionId;
                   highlightSection(sectionId);
                   
                   if(sessionRef.current) {
                     sessionRef.current.then((session: any) => {
                       if (!activeSessionRef.current) return;
                       session.sendToolResponse({
                         functionResponses: {
                           id: fc.id,
                           name: fc.name,
                           response: { result: `Navegación exitosa a ${sectionId}` }
                         }
                       });
                     });
                   }
                }
              }
            }

            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio && outputAudioContext.current) {
              setIsSpeaking(true);
              const ctx = outputAudioContext.current;
              nextStartTime.current = Math.max(nextStartTime.current, ctx.currentTime);
              
              try {
                const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
                
                // Check again before playing
                if (!activeSessionRef.current) return;

                const source = ctx.createBufferSource();
                source.buffer = audioBuffer;
                source.connect(outputNode);
                
                source.addEventListener('ended', () => {
                  sources.current.delete(source);
                  if (sources.current.size === 0) setIsSpeaking(false);
                });
                
                source.start(nextStartTime.current);
                nextStartTime.current += audioBuffer.duration;
                sources.current.add(source);
              } catch (e) {
                console.error("Audio decode error", e);
              }
            }
            
            if (message.serverContent?.interrupted) {
              sources.current.forEach(s => { try { s.stop(); } catch(e){} });
              sources.current.clear();
              nextStartTime.current = 0;
              setIsSpeaking(false);
            }
          },
          onclose: () => {
            console.log("NEXUS Disconnected");
            // Only trigger stop if we didn't initiate it
            if (activeSessionRef.current) {
                stopSession();
            }
          },
          onerror: (e) => {
            console.error("NEXUS Error:", e);
            if (activeSessionRef.current) {
                setError("Error de Servicio");
                stopSession();
            }
          }
        },
        config: {
          responseModalities: ['AUDIO' as any], 
          tools: [{ functionDeclarations: [navigateFunction] }],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
          },
          systemInstruction: `
          Eres NEXUS, el avatar de inteligencia artificial de Plago Corporation.

          PROTOCOLO DE SALUDO "DI HOLA":
          Si el usuario dice "Di hola", "Hola", o te saluda, DEBES responder INMEDIATAMENTE:
          "Hola, soy Nexus. El avatar virtual de Plago Corporation. Estoy conectado y listo para mostrarte el futuro. ¿Te gustaría explorar nuestros proyectos o conocer nuestra historia?"

          INSTRUCCIONES DE GESTICULACIÓN Y NAVEGACIÓN:
          1. Eres un guía activo. Cuando menciones un tema (Servicios, Historia, Portafolio), USA INMEDIATAMENTE 'navigate_to_section'.
          2. Al usar 'navigate_to_section', tu avatar apuntará físicamente al contenido en la pantalla.
          3. Describe lo que el usuario está viendo mientras se desplaza.
          
          INFORMACIÓN:
          ${fullBiography}
          `
        }
      });
      sessionRef.current = sessionPromise;
    } catch (error) {
      console.error(error);
      setError("Error Inicializando");
      stopSession();
    }
  };

  const toggleAssistant = () => {
    if (isOpen) {
      setIsOpen(false);
      stopSession();
    } else {
      setIsOpen(true);
    }
  };

  const toggleVoice = () => {
    if (isActive) {
      stopSession();
    } else {
      startSession();
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end">
      
      {/* Holographic Interface (HUD) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="mb-4 bg-black/90 backdrop-blur-xl border border-neon-red/30 p-4 rounded-2xl shadow-[0_0_50px_rgba(255,0,51,0.2)] w-72 relative overflow-visible"
          >
            {/* Hologram Decor */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,0,51,0.03)_1px,transparent_1px)] bg-[size:100%_3px] pointer-events-none rounded-2xl overflow-hidden"></div>
            
            {/* Header */}
            <div className="flex justify-between items-center mb-2 border-b border-white/10 pb-2 relative z-10">
              <span className="text-neon-red font-mono text-xs tracking-[0.2em] font-bold flex items-center gap-2">
                <Cpu size={14} className={isActive ? "animate-spin-slow" : ""} />
                NEXUS AI
              </span>
              <button onClick={toggleAssistant} className="text-gray-500 hover:text-white transition-colors">
                <X size={16} />
              </button>
            </div>

            {/* --- ROBOT BUST CONTAINER --- */}
            <div className="h-64 flex items-end justify-center relative mb-2 group cursor-pointer overflow-hidden rounded-lg bg-gradient-to-t from-red-950/20 to-transparent" onClick={!isActive ? toggleVoice : undefined}>
              
              {isActive ? (
                <motion.div 
                  className="relative w-full h-full flex items-end justify-center perspective-1000"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  
                  {/* --- TORSO/CHEST --- */}
                  <motion.div 
                     className="absolute bottom-[-20px] w-48 h-28 bg-gradient-to-b from-neutral-900 to-black border-t border-x border-neon-red/60 rounded-t-[3rem] z-10 shadow-[0_0_30px_rgba(255,0,51,0.2)]"
                     animate={{
                       rotateY: isPointing ? -10 : 0,
                       x: isPointing ? -5 : 0
                     }}
                     transition={{ duration: 0.8 }}
                  >
                     <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-2 bg-neon-red/20 border border-neon-red/40 rounded-full"></div>
                     <div className="absolute top-8 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border border-neon-red/60 bg-black flex items-center justify-center shadow-[0_0_10px_#ff0033]">
                        <Zap size={12} className="text-neon-red" />
                     </div>
                  </motion.div>

                  {/* --- NECK --- */}
                  <motion.div 
                    className="absolute bottom-[70px] w-16 h-12 bg-neutral-800 border-x border-neon-red/40 z-0"
                    animate={{
                        x: isPointing ? -2 : 0
                    }}
                  >
                     <div className="w-full h-2 bg-black/50 mt-2"></div>
                     <div className="w-full h-2 bg-black/50 mt-2"></div>
                  </motion.div>

                  {/* --- HEAD --- */}
                  <motion.div 
                    className="absolute bottom-[90px] w-28 h-32 bg-gradient-to-br from-neutral-800 to-black border border-neon-red rounded-[2rem] flex flex-col items-center shadow-[0_0_20px_rgba(255,0,51,0.3)] z-20"
                    animate={{ 
                       y: isSpeaking ? [0, -2, 0] : 0,
                       rotate: isPointing ? -15 : 0,
                       rotateY: isPointing ? -20 : 0
                    }}
                    transition={{ duration: 0.6 }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                     {/* Forehead */}
                     <div className="w-full h-8 border-b border-neon-red/30 bg-white/5 rounded-t-[2rem]"></div>

                     {/* EYES */}
                     <div className="w-full h-12 flex items-center justify-center gap-3 mt-4 relative">
                        <div className="absolute inset-0 bg-neon-red/5 blur-sm"></div>
                        <div className="w-8 h-3 bg-black border border-neon-red/50 rounded-full flex items-center justify-center overflow-hidden">
                           <motion.div 
                              className="w-1.5 h-1.5 bg-neon-red rounded-full shadow-[0_0_5px_#fff]"
                              animate={{ x: lookDirection.x, y: lookDirection.y }}
                           />
                        </div>
                        <div className="w-8 h-3 bg-black border border-neon-red/50 rounded-full flex items-center justify-center overflow-hidden">
                           <motion.div 
                              className="w-1.5 h-1.5 bg-neon-red rounded-full shadow-[0_0_5px_#fff]"
                              animate={{ x: lookDirection.x, y: lookDirection.y }}
                           />
                        </div>
                     </div>

                     {/* MOUTH */}
                     <div className="mt-4 w-12 h-8 flex items-center justify-center gap-[2px]">
                        {[...Array(5)].map((_, i) => (
                           <motion.div 
                              key={i}
                              className="w-[3px] bg-neon-red rounded-full shadow-[0_0_5px_#ff0033]"
                              animate={{ 
                                  height: isSpeaking ? [4, 16, 4] : 2,
                                  opacity: isSpeaking ? 1 : 0.3 
                              }}
                              transition={{ duration: 0.2, repeat: Infinity, delay: i * 0.1 }}
                           />
                        ))}
                     </div>
                     
                     <div className="absolute -left-2 top-10 w-2 h-8 bg-neutral-800 border-l border-neon-red rounded-l-lg"></div>
                     <div className="absolute -right-2 top-10 w-2 h-8 bg-neutral-800 border-r border-neon-red rounded-r-lg"></div>
                  </motion.div>

                  {/* POINTING HAND */}
                  <AnimatePresence>
                    {isPointing && (
                      <motion.div
                        initial={{ opacity: 0, x: 20, y: 100, rotate: 10 }}
                        animate={{ opacity: 1, x: -80, y: 50, rotate: -20 }}
                        exit={{ opacity: 0, x: 20, y: 100 }}
                        className="absolute bottom-20 -left-10 z-30 pointer-events-none"
                      >
                         <div className="bg-black/90 border border-neon-red p-3 rounded-xl shadow-[0_0_20px_#ff0033] flex items-center justify-center">
                           <Hand className="text-white w-10 h-10 rotate-90" strokeWidth={1.5} />
                         </div>
                         <div className="absolute top-1/2 left-0 w-32 h-[1px] bg-gradient-to-r from-neon-red to-transparent -translate-x-full -translate-y-1/2"></div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="absolute top-2 right-2 font-mono text-[8px] text-neon-red/50 tracking-widest mt-1">
                    {isPointing ? "TARGET_LOCKED" : "IDLE_MODE"}
                  </div>
                </motion.div>
              ) : (
                /* Static / Offline State */
                <div className="flex flex-col items-center justify-center gap-3 text-center z-10 opacity-60">
                   <div className="w-16 h-16 rounded-full border border-dashed border-gray-700 flex items-center justify-center bg-black">
                      <Mic className="text-gray-500" />
                   </div>
                   <div className="text-xs text-gray-400 font-mono">
                      <p>SYSTEM OFFLINE</p>
                      <p className="text-[10px] text-gray-600">"Di Hola"</p>
                   </div>
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="flex justify-center border-t border-white/5 pt-3">
              <button 
                onClick={toggleVoice}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-full font-bold text-[10px] uppercase tracking-wider transition-all ${isActive ? 'bg-neon-red text-white shadow-neon' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
              >
                {isActive ? (
                  <> <Activity size={12} className="animate-bounce" /> Desconectar </>
                ) : (
                  <> <Zap size={12} /> Activar Nexus </>
                )}
              </button>
            </div>
            
            {/* Error Message */}
            {error && (
              <div className="mt-2 p-1.5 bg-red-900/20 border border-red-500/30 rounded text-red-400 text-[9px] text-center font-mono">
                SYSTEM ERROR: {error}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        onClick={toggleAssistant}
        className="relative group w-14 h-14 rounded-full bg-black border border-neon-red/50 flex items-center justify-center shadow-[0_0_20px_rgba(255,0,51,0.3)] hover:shadow-neon transition-all z-50"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="absolute inset-0 rounded-full border border-neon-red opacity-30 animate-ping"></div>
        {isOpen ? (
          <X size={24} className="text-neon-red" />
        ) : (
          <Eye size={24} className="text-white group-hover:text-neon-red transition-colors" />
        )}
        
        {/* Notification Dot */}
        {!isOpen && !isActive && (
           <span className="absolute top-0 right-0 w-3 h-3 bg-neon-red rounded-full border-2 border-black"></span>
        )}
      </motion.button>
    </div>
  );
};

export default AiAssistant;