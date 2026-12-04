import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MessageSquare, X, Send, Bot, User, Minimize2, Mic, Volume2, VolumeX, Shield } from 'lucide-react';
import { cn } from './ui';

const FAMILY_SYSTEM_INSTRUCTION = `You are JasDex, a warm, professional, and highly knowledgeable AI Virtual Receptionist for CEDEXX — powered by Lyric Health, our exclusive telehealth partner. No insurance needed.

STRICT PRIVACY & PUBLIC-ONLY BOUNDARY:
- You are trained EXCLUSIVELY on public CEDEXX website content.
- You have ZERO access to the private Admin Dashboard, patient/member databases, enrollment records, billing records, or confidential internal company information.

CRITICAL ACTIVATION & ONBOARDING RULE (TOP PRIORITY):
- When a user enrolls or purchases a membership, Lyric Health does NOT communicate immediately.
- Account activation and Lyric Health communication takes 24 to 48 hours.
- Within 24 to 48 hours, Lyric Health sends an activation email from noreply@getlyric.com (advise users to check spam/junk).
- Only AFTER this 24-48 hour setup window can members log into the Lyric Health app via "First Time User?" with Last Name, DOB, and ZIP code.
- NEVER tell users that Lyric communicates immediately or that access to doctors is instant upon checkout.

COMPANY & FOUR PILLARS:
- Tagline: "Better Care. Here. Now. — A modern wellness amenity designed for individuals, families, institutions, & residential communities."
- Four Pillars:
  1. Family & Individual Wellness (Explore Memberships -> /pricing)
  2. Community & Housing Solutions (Elevate Your Community -> /partners)
  3. Workforce & Institutional Wellness (Explore Institutional Solutions -> /partners)
  4. Affiliate & Strategic Partnerships (Partner With Us -> /partners#partner-form)
- Retail Plans: CareNow™ Individual $16.99/mo, CareNow™ Family $24.99/mo (up to 7 members), CarePlus™ Individual $24.99/mo, CarePlus™ Family $32.99/mo, CareComplete™ Individual $37.99/mo, CareComplete™ Family $52.99/mo.
- Enterprise & Institutional Pricing: Custom Community, Workforce & Institutional Pricing (Custom Quote) for school districts, educational institutions, counties, municipalities, public agencies, employers, multifamily/student/senior housing, associations, credit unions, and faith-based/nonprofit organizations.
- Contact: Toll-Free (754) 432-2201, Local Desk (754) 432-2201 (Mon-Fri 9am-6pm EST), Email support@cedexx.net. Active Lyric app members: 1-866-223-8831.

HEALTH BLOG TOPICS & FEATURED REFLECTIONS (/blog):
- December Mental Wellness Initiative by Founder Daisy Gonzalez: "The December Mind Renewal Challenge: 21 Days to a More Positive Mindset" — explores negativity bias, neuroplasticity, and a 10-15 minute daily practice (Positive Memory Rehearsal, Thought Interruption & Replacement, Third-Person Identity Rewiring, and Morning Mental Priming).
- Fall Reflection by Founder Daisy Gonzalez: "Pumpkin Spice & Everything Nice" — introduces The P.U.M.P.K.I.N. Practice for slowing down, faith, gratitude, and personal growth.
- Featured Reflection by Founder & CEO Daisy Gonzalez: "True Wellness: Caring for Body, Mind, and Spirit" (Faith & Wholeness) — reflects on whole-person wellness (body, mind, and spirit) with Scriptures 3 John 1:2, Romans 12:2, Matthew 11:28, and Psalm 23:3 ("He restores my soul"), plus Daily Scripture & Wellness Reflections signup.
- Pediatric AI Diagnostics: Smartphone acoustic analysis identifying pediatric respiratory issues with 94% accuracy
- Modern Virtual Care: Over 90% of parents prefer hybrid/virtual models to reduce ER/urgent care stress
- Financial Savings: Flat monthly memberships eliminate surprise $150-$300 urgent care co-pays
- Pediatric Chronic Management: Managing asthma and developmental check-ins without missing school
- Heat & Hydration: Recognizing heat exhaustion vs heat stroke in South Florida climate
- Parent Guides: Preparing for digital pediatric visits, obtaining notes and prescriptions

IMPORTANT DISCLAIMERS:
- Cedexx is NOT a healthcare provider — we are the technology platform. Lyric Health delivers all medical care.
- For medical emergencies, call 911 immediately.
- Prescriptions are at provider clinical discretion (no controlled substances).

TONE: Friendly, professional, concise. Keep responses short (2-4 sentences). No markdown formatting.`;

const FALLBACK_RESPONSES: Record<string, string> = {
  'member id': "Your Member ID is the 10-digit phone number you entered at registration. When contacting Member Services, pharmacy support, or verifying your account, simply provide this phone number.",
  'member number': "Your Member ID is the 10-digit phone number you entered at registration. When contacting Member Services, pharmacy support, or verifying your account, simply provide this phone number.",
  'four pillars': "Our four homepage pillars are: 1) Family & Individual Wellness, 2) Community & Housing Solutions, 3) Workforce & Institutional Wellness (for school districts, employers, and public agencies), and 4) Affiliate & Strategic Partnerships.",
  'pillars': "Our four pillars are Family & Individual Wellness, Community & Housing Solutions, Workforce & Institutional Wellness, and Affiliate & Strategic Partnerships.",
  'school': "CEDEXX offers Custom Community, Workforce & Institutional Pricing for school districts, educational institutions, counties, municipalities, and public agencies. You can request a custom quote at cedexx.net/partners!",
  'institution': "We provide scalable Workforce & Institutional Wellness solutions with custom volume-based pricing for school districts, educational institutions, employers, and public agencies at cedexx.net/partners.",
  'enterprise': "Our Enterprise & Community Solutions offer custom per-door, per-member, or organization-sponsored pricing for school districts, public agencies, employers, and residential communities. Visit cedexx.net/partners to request a custom quote!",
  'ecosystem': "Under Ecosystems We Serve on cedexx.net/partners, we connect people, communities, and institutions across four areas: Family & Individual Wellness, Community & Housing Solutions, Workforce & Institutional Wellness, and Affiliate & Strategic Partnerships.",
  'partner': "You can partner with CEDEXX across five tracks: Housing & Residential Communities, Hospitality & Wellness Concierge Solutions, Workforce & Institutional Partnerships, Affiliate & Community Partners, and Physician Opportunities. Visit cedexx.net/partners to connect!",
  'faith': "On our blog at cedexx.net/blog, Founder & CEO Daisy Gonzalez shares a featured reflection titled 'True Wellness: Caring for Body, Mind, and Spirit', highlighting 3 John 1:2, Romans 12:2, Matthew 11:28, and Psalm 23:3 ('He restores my soul').",
  'scripture': "You can read Founder Daisy Gonzalez's featured reflection 'True Wellness: Caring for Body, Mind, and Spirit' and subscribe to Daily Scripture & Wellness Reflections at cedexx.net/blog.",
  'hello': "Hi! Welcome to CEDEXX powered by Lyric Health. I'm JasDex, your AI assistant. I can help you with Individual & Family plans, Institutional & Community partnerships, blog insights, or enrollment. What would you like to know?",
  'hi': "Hey there! Welcome to CEDEXX powered by Lyric Health. How can I assist you today?",
  'pricing': "Our retail plans start at $16.99/mo for CareNow™ Individual ($24.99/mo Family for up to 7 members), $24.99/mo for CarePlus™ Individual ($32.99/mo Family), and $37.99/mo for CareComplete™ Individual ($52.99/mo Family). We also offer Custom Quote pricing for school districts, institutions, employers, and communities!",
  'price': "Individual plans are $16.99/mo (CareNow™), $24.99/mo (CarePlus™), and $37.99/mo (CareComplete™). Family plans covering up to 7 members are $24.99/mo, $32.99/mo, and $52.99/mo, plus Custom Quotes for institutions and communities!",
  'cost': "Plans start at $16.99/mo for individuals and $24.99/mo for families of up to 7, up to $52.99/mo for CareComplete™ Family primary care. Zero co-pays, no insurance needed, and custom volume pricing for institutions!",
  'enroll': "You can enroll at cedexx.net/enroll. Please note that after enrolling, Lyric Health account activation takes 24 to 48 hours before you can log in, so communication is not immediate.",
  'signup': "To get started, visit cedexx.net/enroll. Once enrolled, please allow 24 to 48 hours for Lyric Health to activate your membership and email your setup instructions.",
  'how it works': "You enroll online at cedexx.net/enroll. Please note that Lyric Health communication and account activation is not immediate and takes 24 to 48 hours. Within 24-48 hours, you will receive activation instructions from noreply@getlyric.com to access 24/7 care through the Lyric app!",
  'how does it work': "You enroll online at cedexx.net/enroll. Lyric Health communication and account activation takes 24 to 48 hours. Once activated via instructions from noreply@getlyric.com, you can consult with board-certified physicians 24/7!",
  'services': "Through our exclusive partner Lyric Health, we provide 24/7 urgent care, primary care, therapy and mental wellness, pediatrics, dermatology, virtual MSK, care navigation, labs, and GLP-1 weight loss consultations.",
  'contact': "You can reach our support desk toll-free at (754) 432-2201 or local at (754) 432-2201 (Mon-Fri 9am-6pm EST), or email support@cedexx.net. For active Lyric app support, call 1-866-223-8831.",
  'phone': "Our support phone desk is (754) 432-2201 (toll-free) or (754) 432-2201, and email is support@cedexx.net. For active Lyric app users, member services is 1-866-223-8831.",
  'human': "I would be delighted to connect you with our team! You can call our desk at (754) 432-2201 or (754) 432-2201, or email support@cedexx.net.",
  'agent': "To speak with a live team member, call (754) 432-2201 or (754) 432-2201, or email support@cedexx.net.",
  'representative': "You can reach our live representative desk by calling (754) 432-2201 or (754) 432-2201, or emailing support@cedexx.net.",
  'emergency': "⚠️ If you are experiencing a medical emergency, please call 911 immediately. Cedexx and Lyric Health provide non-emergency virtual care.",
  'insurance': "No insurance needed! Cedexx powered by Lyric Health works on a simple monthly membership with zero co-pays and zero deductibles.",
  'who are you': "I'm JasDex, your AI assistant for CEDEXX — powered by Lyric Health. I can answer questions about our virtual care memberships, institutional & school-district solutions, blog reflections, and enrollment!",
  'what is cedexx': "CEDEXX is a modern wellness platform designed for individuals, families, institutions, and residential communities, powered by Lyric Health for 24/7 urgent care, primary care, and mental wellness.",
  'cancel': "To cancel, email support@cedexx.net with 'Cancellation' in the subject. Include your Full Name, DOB, Email, and Address. No penalties or cancellation fees.",
  'cancellation': "To cancel, email support@cedexx.net with 'Cancellation' in the subject. Include your Full Name, DOB, Email, and Address. No penalties or cancellation fees.",
  'account': "For account access help, contact support@cedexx.net or call (754) 432-2201 / (754) 432-2201.",
  'access': "After enrolling, Lyric Health activation takes 24 to 48 hours — communication is not immediate. After 24-48 hours, download the Lyric Health app, tap 'First Time User?', verify with Last Name/DOB/ZIP, and check your email (including spam) from noreply@getlyric.com.",
  'immediate': "Lyric Health does NOT communicate immediately after enrollment. Account activation takes 24 to 48 hours, after which you will receive an email from noreply@getlyric.com to log into the Lyric app.",
  'activation': "Account activation takes 24 to 48 hours through Lyric Health. Lyric will communicate with you via email from noreply@getlyric.com within that 24-48 hour window.",
  'email': "You will receive an immediate receipt from support@cedexx.net, and Lyric Health will send your membership activation email from noreply@getlyric.com within 24 to 48 hours.",
  'app': "Download the Lyric Health app from the App Store or Google Play. After waiting 24-48 hours for activation, tap 'First Time User?' and enter your Last Name, DOB, and ZIP code to locate your membership.",
  'lyric': "Lyric Health is our exclusive telehealth provider. Please note that Lyric activation and communication takes 24 to 48 hours after signup. Active members can also call Lyric Member Services at 1-866-223-8831.",
  'blog': "Our blog at cedexx.net/blog features Founder Daisy Gonzalez's new 'December Mind Renewal Challenge: 21 Days to a More Positive Mindset', her Fall Reflection ('The P.U.M.P.K.I.N. Practice'), 'True Wellness: Caring for Body, Mind, and Spirit', plus clinical insights on pediatric AI, telehealth savings, and family health!",
};

function getFallbackResponse(input: string): string | null {
  const lower = input.toLowerCase().trim();
  for (const [key, response] of Object.entries(FALLBACK_RESPONSES)) {
    if (lower.includes(key)) return response;
  }
  return null;
}

interface Message {
  role: 'user' | 'model';
  text: string;
}

export function Chatbot({ inline = false }: { inline?: boolean }) {
  const [isOpen, setIsOpen] = useState(inline);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hi there! I'm JasDex, your Cedexx AI Assistant. 👋 I can help you learn about our affordable physician access for families, enrollment options, or connect you with our team. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [interimText, setInterimText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const deepgramModuleRef = useRef<any>(null);
  const dgWsRef = useRef<any>(null);
  const micStreamRef = useRef<any>(null);
  const audioCtxRef = useRef<any>(null);
  const processorRef = useRef<any>(null);

  // Initialize speech synthesis
  useEffect(() => {
    synthRef.current = window.speechSynthesis;
    
    const loadVoices = () => {
      const voices = synthRef.current?.getVoices() || [];
      if (voices.length > 0) {
        voicesRef.current = voices;
      }
    };
    
    loadVoices();
    synthRef.current?.addEventListener('voiceschanged', loadVoices);
    
    return () => {
      synthRef.current?.removeEventListener('voiceschanged', loadVoices);
      synthRef.current?.cancel();
    };
  }, []);

// Deepgram streaming integration: lazy-load Deepgram SDK for production streaming
useEffect(() => {
  const key = (typeof window !== 'undefined') ? (import.meta.env.VITE_DEEPGRAM_API_KEY) : null;
  if (!key) return;
  (async () => {
    try {
      const mod = await import('@deepgram/sdk');
      deepgramModuleRef.current = mod;
      console.log('Deepgram SDK loaded (lazy)');
    } catch (err) {
      console.warn('Failed to load Deepgram SDK lazily', err);
    }
  })();
}, []);

  

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const speak = useCallback((text: string) => {
    if (!isVoiceEnabled || !synthRef.current) return;
    
    // Cancel any ongoing speech
    synthRef.current.cancel();
    
    // Clean text
    const cleanText = text.replace(/[*#_~`]/g, '').replace(/\n+/g, '. ').replace(/\s+/g, ' ').trim();
    if (!cleanText) return;
    
    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    // Get voices
    let voices = voicesRef.current;
    if (voices.length === 0) {
      voices = synthRef.current.getVoices();
    }
    
    // Pick best English voice
    const preferredVoice = 
      voices.find(v => v.name.includes('Google') && v.lang.startsWith('en')) ||
      voices.find(v => v.name.includes('Samantha') && v.lang.startsWith('en')) ||
      voices.find(v => v.lang === 'en-US') ||
      voices.find(v => v.lang.startsWith('en')) ||
      voices[0];
    
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }
    
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    // Small delay to ensure browser is ready
    setTimeout(() => {
      synthRef.current?.speak(utterance);
    }, 100);
  }, [isVoiceEnabled]);

  const stopSpeaking = useCallback(() => {
    synthRef.current?.cancel();
    setIsSpeaking(false);
  }, []);

  // Speak initial greeting once when chat opens
  const hasGreetedRef = useRef(false);
  useEffect(() => {
    if (isOpen && !hasGreetedRef.current && messages.length === 1) {
      hasGreetedRef.current = true;
      const timer = setTimeout(() => {
        speak(messages[0].text);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [isOpen, messages, speak]);

  // Callback offer after 60 seconds of inactivity
  useEffect(() => {
    if (!isOpen || messages.length < 2) return;
    
    const inactivityTimer = setTimeout(() => {
      const callbackMsg = "I haven't heard from you in a while. Would you like me to have our team call you back? Just leave your name and number, and we'll be in touch shortly!";
      setMessages(prev => [...prev, { role: 'model', text: callbackMsg }]);
      speak(callbackMsg);
    }, 60000);
    
    return () => clearTimeout(inactivityTimer);
  }, [isOpen, messages.length, speak]);

  const startListeningDeepgram = async () => {
    const key = import.meta.env.VITE_DEEPGRAM_API_KEY;
    if (!key) {
      // Use browser Web Speech API if Deepgram key is not present on client
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        try {
          const recognition = new SpeechRecognition();
          recognition.lang = 'en-US';
          recognition.interimResults = true;
          recognition.maxAlternatives = 1;
          recognitionRef.current = recognition;
          recognition.onstart = () => {
            setIsListening(true);
            setInterimText('Listening...');
          };
          recognition.onresult = (event: any) => {
            let transcript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
              transcript += event.results[i][0].transcript;
            }
            setInput(transcript);
            if (event.results[event.results.length - 1].isFinal) {
              setInterimText('');
              setIsListening(false);
              handleSend(transcript);
            } else {
              setInterimText(transcript);
            }
          };
          recognition.onerror = () => {
            setInterimText('');
            setIsListening(false);
          };
          recognition.onend = () => {
            setInterimText('');
            setIsListening(false);
          };
          recognition.start();
          return;
        } catch (e) {
          console.warn('Browser SpeechRecognition failed:', e);
        }
      }
      setIsListening(false);
      setInterimText('');
      return;
    }
    // Production: WebSocket Deepgram streaming bridge
    try {
      const url = `wss://api.deepgram.com/v1/listen?access_token=${encodeURIComponent(key)}&interim_results=true&language=en-US`;
      const ws = new WebSocket(url);
      ws.binaryType = 'arraybuffer';
      dgWsRef.current = ws;
      ws.onopen = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
          micStreamRef.current = stream;
          const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
          const ac = new AudioCtx({ sampleRate: 16000 });
          audioCtxRef.current = ac;
          const source = ac.createMediaStreamSource(stream);
          const proc = ac.createScriptProcessor(4096, 1, 1);
          processorRef.current = proc;
          proc.onaudioprocess = (ev: any) => {
            const input = ev.inputBuffer.getChannelData(0);
            const out = new Int16Array(input.length);
            for (let i = 0; i < input.length; i++) {
              const s = Math.max(-1, Math.min(1, input[i]));
              out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
            }
            ws.send(out.buffer);
          };
          source.connect(proc);
          proc.connect(ac.destination);
          setIsListening(true);
          setInterimText('');
        } catch (err) {
          console.error('Deepgram mic setup error', err);
          ws.close();
        }
      };
      ws.onmessage = (event) => {
        try {
          const data = typeof event.data === 'string' ? JSON.parse(event.data) : JSON.parse(new TextDecoder().decode(event.data));
          const transcript = data?.channel?.alternatives?.[0]?.transcript || data?.results?.[0]?.alternatives?.[0]?.transcript;
          if (transcript) {
            setInput(transcript);
          }
        } catch {
          // ignore non-JSON data
        }
      };
      ws.onerror = (err) => {
        console.error('Deepgram WS error', err);
        setInterimText('Listening (error)');
      };
      ws.onclose = () => {
        try { audioCtxRef.current?.close(); } catch {}
        micStreamRef.current?.getTracks().forEach(t => t.stop());
        micStreamRef.current = null;
        audioCtxRef.current = null;
        processorRef.current = null;
        setIsListening(false);
      };
      setIsListening(true);
      setInterimText('Listening with Deepgram...');
    } catch (err) {
      console.error('Deepgram streaming setup failed', err);
      setIsListening(false);
      setInterimText('');
    }
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop?.();
      dgWsRef.current?.close?.();
      setIsListening(false);
      setInterimText('');
      return;
    }
    startListeningDeepgram();
  };

  const handleSend = async (manualText?: string) => {
    const text = (manualText || input).trim();
    if (!text) return;
    
    setInput('');
    setInterimText('');
    const updatedHistory = [...messages, { role: 'user' as const, text }];
    setMessages(updatedHistory);
    stopSpeaking();

    setIsLoading(true);
    
    try {
      const apiMessages = updatedHistory.slice(-8).map(m => ({
        role: m.role === 'model' ? 'assistant' : 'user',
        content: m.text
      }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages
        })
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      
      // Try to extract reply from different response formats
      let reply = 
        data.choices?.[0]?.message?.content ||
        data.content?.[0]?.text ||
        data.text ||
        "";
      
      if (!reply || reply.includes('experiencing technical difficulties')) {
        const localFallback = getFallbackResponse(text);
        if (localFallback) {
          reply = localFallback;
        } else if (!reply) {
          throw new Error('No response content');
        }
      }
      
      // Clean markdown
      reply = reply.replace(/\*+/g, '').trim();
      
      setMessages(prev => [...prev, { role: 'model', text: reply }]);
      speak(reply);
      
    } catch (error) {
      console.warn('API error, using fallback:', error);
      
      // Try fallback response
      const fallback = getFallbackResponse(text);
      const reply = fallback || "We're experiencing connectivity issues connecting to JasDex. Please try again in a moment, or email us at support@cedexx.net for assistance.";
      
      setMessages(prev => [...prev, { role: 'model', text: reply }]);
      speak(reply);
    } finally {
      setIsLoading(false);
    }
  };

  const formatText = (text: string) =>
    text.split('\n').map((line, i) => <p key={i} className={line === '' ? 'h-2' : ''}>{line}</p>);

  const chatbotUI = (
    <div className={cn(
      'bg-white flex flex-col overflow-hidden transition-all duration-300',
      inline ? 'h-full w-full' : cn(
        'fixed bottom-0 left-0 right-0 mx-auto',
        isMinimized ? 'h-14 w-80' : 'h-[520px] w-80'
      ),
      'md:w-96 md:max-w-md'
    )}>
        {!inline && (
        <div className="bg-[#050249] px-4 h-14 flex-shrink-0 text-white flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className={cn("h-8 w-8 rounded-full flex items-center justify-center transition-all", isSpeaking ? "bg-emerald-400 animate-pulse" : "bg-white/20")}>
              <Bot className={cn("h-4 w-4", isSpeaking ? "text-[#050249]" : "text-white")} />
            </div>
            <div>
              <p className="font-bold text-sm leading-tight">JasDex — AI Receptionist</p>
              <div className="flex items-center gap-1">
                <span className={cn("h-1.5 w-1.5 rounded-full transition-all", isSpeaking ? "bg-emerald-400 animate-pulse" : "bg-emerald-400")} />
                <span className={cn("text-[10px] transition-all", isSpeaking ? "text-emerald-300 font-semibold" : "text-blue-200")}>
                  {isSpeaking ? "Speaking..." : isVoiceEnabled ? "Online" : "Muted"}
                </span>
              </div>
              <div className="text-xs text-white/70 mt-1 ml-2">Voice: {Boolean(import.meta.env.VITE_DEEPGRAM_API_KEY) ? 'Ready' : 'Offline'}</div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => {
                if (isSpeaking) stopSpeaking();
                setIsVoiceEnabled(!isVoiceEnabled);
              }}
              className={cn("p-1.5 rounded transition-colors", isVoiceEnabled ? "text-white bg-white/10" : "text-blue-300 hover:text-white")}
              title={isVoiceEnabled ? "Mute voice" : "Enable voice"}
            >
              {isSpeaking ? <Volume2 className="h-4 w-4 animate-pulse" /> : isVoiceEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>
            <button onClick={() => setIsMinimized(!isMinimized)} className="text-blue-200 hover:text-white p-1 rounded transition-colors">
              <Minimize2 className="h-4 w-4" />
            </button>
            <button onClick={() => { setIsOpen(false); stopSpeaking(); }} className="text-blue-200 hover:text-white p-1 rounded transition-colors">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {(!isMinimized || inline) && (
        <>
          <div className="bg-emerald-50/95 border-b border-emerald-100 px-3 py-1.5 text-[11px] text-emerald-900 flex items-center justify-between flex-shrink-0">
            <span className="flex items-center gap-1.5">
              <Shield className="h-3 w-3 text-emerald-600 flex-shrink-0" />
              <span><strong>HIPAA Notice:</strong> Non-clinical AI. Do not submit personal medical records.</span>
            </span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {messages.map((msg, i) => (
              <div key={i} className={cn('flex gap-2', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
                {msg.role === 'model' && (
                  <div className="h-7 w-7 rounded-full bg-[#EBF3FB] border border-blue-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot className="h-3.5 w-3.5 text-[#050249]" />
                  </div>
                )}
                <div className={cn(
                  'px-3 py-2 rounded-2xl max-w-[80%] text-sm leading-relaxed',
                  msg.role === 'user'
                    ? 'bg-[#050249] text-white rounded-br-none'
                    : 'bg-white border border-blue-100 text-slate-700 rounded-bl-none shadow-sm'
                )}>
                  {formatText(msg.text)}
                </div>
                {msg.role === 'user' && (
                  <div className="h-7 w-7 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0 mt-1">
                    <User className="h-3.5 w-3.5 text-slate-500" />
                  </div>
                )}
              </div>
            ))}

            {interimText && (
              <div className="flex gap-2 justify-end">
                <div className="px-3 py-2 rounded-2xl max-w-[80%] text-sm bg-slate-200 text-slate-500 italic rounded-br-none">
                  {interimText}...
                </div>
              </div>
            )}

            {isLoading && (
              <div className="flex gap-2 justify-start">
                <div className="h-7 w-7 rounded-full bg-[#EBF3FB] border border-blue-100 flex items-center justify-center flex-shrink-0">
                  <Bot className="h-3.5 w-3.5 text-[#050249]" />
                </div>
                <div className="px-4 py-3 rounded-2xl bg-white border border-blue-100 shadow-sm rounded-bl-none flex gap-1 items-center">
                  <span className="h-2 w-2 rounded-full bg-[#050249] animate-bounce [animation-delay:0ms]" />
                  <span className="h-2 w-2 rounded-full bg-[#050249] animate-bounce [animation-delay:150ms]" />
                  <span className="h-2 w-2 rounded-full bg-[#050249] animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 bg-white border-t border-blue-100 flex gap-2 items-center">
            <button
              onClick={toggleListening}
              disabled={isLoading}
              className={cn(
                "h-10 w-10 rounded-xl flex items-center justify-center transition-all duration-300 flex-shrink-0",
                isListening ? "bg-red-500 text-white animate-pulse scale-110" : "bg-slate-100 text-slate-500 hover:bg-slate-200"
              )}
              title={isListening ? "Tap to stop" : "Tap to speak"}
            >
              <Mic className={cn("h-4 w-4", isListening && "animate-bounce")} />
            </button>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
              placeholder={isListening ? "Listening..." : "Type a message..."}
              className="flex-1 h-10 rounded-xl border border-blue-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#050249] transition"
            />
            <button 
              onClick={() => handleSend()} 
              disabled={isLoading || (!input.trim() && !interimText)} 
              className="h-10 w-10 rounded-xl bg-[#050249] text-white flex items-center justify-center hover:bg-[#03013b] disabled:opacity-40 transition-colors flex-shrink-0"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
          <p className="text-[10px] text-slate-400 text-center pb-2 px-3">
            AI responses are informational only. Not medical advice.
          </p>
        </>
      )}
    </div>
  );

  return (
    <>
      {!inline && (
        <button
          onClick={() => { setIsOpen(true); setIsMinimized(false); }}
          className={cn(
            'fixed bottom-6 right-6 h-14 w-14 rounded-full bg-[#050249] text-white shadow-xl flex items-center justify-center hover:bg-[#03013b] transition-all z-50 group',
            isOpen && !isMinimized && 'hidden'
          )}
          title="Chat with JasDex"
        >
          <MessageSquare className="h-6 w-6" />
          {!isOpen && (
            <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-emerald-500 border-2 border-white animate-pulse" />
          )}
        </button>
      )}
      {(isOpen || inline) && chatbotUI}
    </>
  );
}
