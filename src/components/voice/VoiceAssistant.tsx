import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  X,
  Sparkles,
  HelpCircle,
  ArrowRight,
  Compass,
  FileText,
  Search,
  MessageSquare,
  Globe,
  Radio,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { Language } from '../../i18n/translations';

interface VoiceMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  actionRoute?: string;
  actionLabel?: string;
  timestamp: string;
}

export const VoiceAssistant: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { landListings, landRequests, currentRole } = useApp();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [audioFeedback, setAudioFeedback] = useState(true);
  const [transcript, setTranscript] = useState('');
  const [manualInput, setManualInput] = useState('');
  const [messages, setMessages] = useState<VoiceMessage[]>([
    {
      id: 'welcome-1',
      sender: 'assistant',
      text: t.voiceWelcome,
      timestamp: 'Just now',
    },
  ]);

  const recognitionRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isListening]);

  // Update initial message when language changes
  useEffect(() => {
    setMessages(prev => [
      {
        id: `welcome-${language}`,
        sender: 'assistant',
        text: t.voiceWelcome,
        timestamp: 'Just now',
      },
      ...prev.slice(1),
    ]);
  }, [language]);

  // Initialize Web Speech Recognition
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;

    // Set recognition language
    recognition.lang = language === 'ta' ? 'ta-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';

    recognition.onstart = () => {
      setIsListening(true);
      setTranscript('');
    };

    recognition.onresult = (event: any) => {
      let current = '';
      for (let i = 0; i < event.results.length; i++) {
        current += event.results[i][0].transcript;
      }
      setTranscript(current);

      if (event.results[0].isFinal) {
        handleUserQuery(current);
      }
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      try {
        recognition.stop();
      } catch (e) {
        // Ignore
      }
    };
  }, [language]);

  // Text to Speech synthesis helper
  const speakText = (text: string) => {
    if (!audioFeedback || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      utterance.lang = language === 'ta' ? 'ta-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('Speech synthesis not permitted or unsupported', e);
    }
  };

  const startListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.lang = language === 'ta' ? 'ta-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
        recognitionRef.current.start();
        setIsListening(true);
      } catch (e) {
        // If already started or blocked
        console.warn('Speech recognition error', e);
      }
    } else {
      // Simulation for unsupported browsers
      setIsListening(true);
      setTimeout(() => {
        setIsListening(false);
        const sampleQuery =
          language === 'ta'
            ? 'எனக்கு விவசாய நிலம் வேண்டும்'
            : language === 'hi'
            ? 'मुझे खेती के लिए जमीन चाहिए'
            : 'Show available lands near me';
        handleUserQuery(sampleQuery);
      }, 2500);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        // Ignore
      }
    }
    setIsListening(false);
  };

  const handleUserQuery = (query: string) => {
    if (!query.trim()) return;

    const userMsg: VoiceMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setTranscript('');
    setManualInput('');

    // Process Intent & Natural Language Response
    const qLower = query.toLowerCase();
    let replyText = '';
    let actionRoute: string | undefined = undefined;
    let actionLabel: string | undefined = undefined;

    // 1. Explore Lands / Search
    if (
      qLower.includes('land') ||
      qLower.includes('நிலம்') ||
      qLower.includes('விவசாய நிலம்') ||
      qLower.includes('जमीन') ||
      qLower.includes('खेती') ||
      qLower.includes('explore')
    ) {
      const count = landListings.length;
      if (language === 'ta') {
        replyText = `தற்போது FarmSure இல் ${count} சரிபார்க்கப்பட்ட விவசாய நிலங்கள் கிடைக்கின்றன. கோயம்புத்தூர், ஈரோடு மற்றும் தஞ்சாவூரில் புதிய பட்டியல்கள் உள்ளன.`;
      } else if (language === 'hi') {
        replyText = `वर्तमान में FarmSure पर ${count} सत्यापित कृषि भूमि पार्सल उपलब्ध हैं। आप सीधे पट्टा शर्तों की जांच कर सकते हैं।`;
      } else {
        replyText = `There are currently ${count} verified agricultural lands available across key districts with verified water and soil records.`;
      }
      actionRoute = '/farmland';
      actionLabel = language === 'ta' ? 'நிலங்களை பார்க்கவும்' : language === 'hi' ? 'जमीन सूची देखें' : 'View Lands Directory';
    }
    // 2. Application Status
    else if (
      qLower.includes('status') ||
      qLower.includes('application') ||
      qLower.includes('நிலை') ||
      qLower.includes('விண்ணப்ப') ||
      qLower.includes('स्थिति') ||
      qLower.includes('आवेदन')
    ) {
      const pendingCount = landRequests.filter(r => r.status === 'Pending').length;
      if (language === 'ta') {
        replyText = `உங்களிடம் ${pendingCount} நிலுவையில் உள்ள விண்ணப்பங்கள் உள்ளன. நில உரிமையாளர் பரிசீலித்தவுடன் அறிவிப்பு வரும்.`;
      } else if (language === 'hi') {
        replyText = `आपके पास ${pendingCount} सक्रिय आवेदन हैं। भूमि मालिक द्वारा समीक्षा के तुरंत बाद आपको सूचना मिलेगी।`;
      } else {
        replyText = `You have ${pendingCount} pending applications currently under landowner review. Track progress in your dashboard.`;
      }
      actionRoute = currentRole === 'landowner' ? '/land-requests' : '/farmland';
      actionLabel = language === 'ta' ? 'விண்ணப்பங்களை பார்க்க' : language === 'hi' ? 'आवेदन देखें' : 'View Applications';
    }
    // 3. Contracts / Agreements
    else if (
      qLower.includes('contract') ||
      qLower.includes('agreement') ||
      qLower.includes('ஒப்பந்தம்') ||
      qLower.includes('अनुबंध') ||
      qLower.includes('पट्टा')
    ) {
      if (language === 'ta') {
        replyText = 'உங்கள் டிஜிட்டல் ஒப்பந்தங்கள் சட்டப்பூர்வ சரிபார்ப்புடன் தயாராக உள்ளன. விதிமுறைகளை மதிப்பாய்வு செய்து உறுதிப்படுத்தவும்.';
      } else if (language === 'hi') {
        replyText = 'आपके सभी डिजिटल कृषि समझौते सुरक्षित रूप से सहेजे गए हैं। आप नियम देखकर पुष्टि कर सकते हैं।';
      } else {
        replyText = 'All FarmSure digital agreements feature legally drafted terms, milestones, and mutual verification.';
      }
      actionRoute = '/contracts';
      actionLabel = language === 'ta' ? 'ஒப்பந்தங்கள்' : language === 'hi' ? 'अनुबंध पृष्ठ' : 'Go to Contracts';
    }
    // 4. How to list land
    else if (
      qLower.includes('list') ||
      qLower.includes('add land') ||
      qLower.includes('பதிவேற்ற') ||
      qLower.includes('பட்டியலிடு') ||
      qLower.includes('जोड़ें')
    ) {
      if (language === 'ta') {
        replyText = 'நிலத்தை பட்டியலிட 6-படி படிவத்தை பூர்த்தி செய்து பட்டா/சிட்டா ஆவணங்களை பதிவேற்றவும். நிர்வாக குழு 24 மணி நேரத்தில் சரிபார்க்கும்.';
      } else if (language === 'hi') {
        replyText = 'अपनी भूमि सूचीबद्ध करने के लिए 6-चरणीय विज़ार्ड पूरा करें और खतौनी दस्तावेज अपलोड करें। टीम 24 घंटे में सत्यापन करेगी।';
      } else {
        replyText = 'To list agricultural land, complete the 6-step wizard and upload ownership deeds (Patta/Extract). Admin verification takes 24 hours.';
      }
      actionRoute = '/land-listings';
      actionLabel = language === 'ta' ? 'நிலம் சேர்க்க' : language === 'hi' ? 'भूमि जोड़ें' : 'Add Land Listing';
    }
    // Default fallback
    else {
      if (language === 'ta') {
        replyText = `நான் உங்கள் கேள்விக்கு பதிலளிக்க முயல்கிறேன்: "${query}". நீங்கள் விவசாய நிலங்களை தேட, விண்ணப்பங்களை அறிய அல்லது ஒப்பந்தங்களை சரிபார்க்க கட்டளைகளை கூறலாம்.`;
      } else if (language === 'hi') {
        replyText = `मैंने आपका प्रश्न समझा: "${query}". आप जमीन खोजने, आवेदन स्थिति जानने या पट्टा अनुबंध के लिए पूछ सकते हैं।`;
      } else {
        replyText = `I heard: "${query}". I can help you search verified lands, check lease statuses, review digital contracts, or navigate the platform.`;
      }
      actionRoute = '/dashboard';
      actionLabel = language === 'ta' ? 'டாஷ்போர்டிற்கு செல்ல' : language === 'hi' ? 'डैशबोर्ड पर जाएं' : 'Open Dashboard';
    }

    const assistantMsg: VoiceMessage = {
      id: `bot-${Date.now()}`,
      sender: 'assistant',
      text: replyText,
      actionRoute,
      actionLabel,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, assistantMsg]);
    speakText(replyText);
  };

  const sampleCommands =
    language === 'ta'
      ? [
          { text: 'எனக்கு விவசாய நிலம் வேண்டும்', label: 'நிலங்களை காட்டு' },
          { text: 'எனது விண்ணப்ப நிலையை காட்டு', label: 'விண்ணப்ப நிலை' },
          { text: 'நிலத்தை எவ்வாறு பட்டியலிடுவது?', label: 'நிலம் பட்டியலிட' },
        ]
      : language === 'hi'
      ? [
          { text: 'मुझे खेती के लिए जमीन चाहिए', label: 'उपलब्ध जमीन' },
          { text: 'मेरे आवेदन की स्थिति क्या है?', label: 'आवेदन स्थिति' },
          { text: 'भूमि कैसे सूचीबद्ध करें?', label: 'भूमि जोड़ें' },
        ]
      : [
          { text: 'Show available lands near me', label: 'Find Lands' },
          { text: 'Check my application status', label: 'Application Status' },
          { text: 'How do digital agreements work?', label: 'Agreements Guide' },
        ];

  return (
    <>
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => {
            setIsOpen(true);
            speakText(t.voiceWelcome);
          }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#245C36] hover:bg-[#1D4A2B] text-white px-4 py-3.5 rounded-full shadow-premium transition-all duration-300 hover:scale-105 active:scale-95 group border-2 border-white/20 cursor-pointer"
          aria-label="Open Voice Assistant"
        >
          <div className="relative">
            <Mic className="w-6 h-6 text-[#8DBF69] group-hover:scale-110 transition-transform" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full" />
          </div>
          <div className="text-left hidden sm:block">
            <span className="block text-xs font-semibold tracking-wide uppercase text-emerald-200">
              {language === 'ta' ? 'குரல் உதவியாளர்' : language === 'hi' ? 'वॉयस असिस्टेंट' : 'Voice Assistant'}
            </span>
            <span className="block text-sm font-bold text-white">
              {language === 'ta' ? 'தமிழில் பேசலாம்' : language === 'hi' ? 'हिंदी में बोलें' : 'Speak or Listen'}
            </span>
          </div>
        </button>
      )}

      {/* Expanded Voice Assistant Dialog */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[92vw] max-w-md bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[85vh] animate-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#245C36] to-[#367C4B] p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-xs border border-white/20">
                <Sparkles className="w-5 h-5 text-[#8DBF69]" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-base text-white leading-tight">
                  {t.voiceAssistantTitle}
                </h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-emerald-100">
                    {language === 'ta' ? 'தமிழ் குரல் முறை' : language === 'hi' ? 'हिंदी वॉयस मोड' : 'Voice Enabled'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Audio feedback mute toggle */}
              <button
                type="button"
                onClick={() => setAudioFeedback(!audioFeedback)}
                className={`p-2 rounded-xl transition cursor-pointer ${
                  audioFeedback ? 'bg-white/20 text-white' : 'bg-black/20 text-gray-300'
                }`}
                title={audioFeedback ? 'Mute Speech Output' : 'Enable Speech Output'}
              >
                {audioFeedback ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              {/* Close */}
              <button
                type="button"
                onClick={() => {
                  stopListening();
                  setIsOpen(false);
                }}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
                aria-label="Close Voice Assistant"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Language Selector Strip */}
          <div className="bg-[#F7F8F4] px-4 py-2 border-b border-gray-200 flex items-center justify-between text-xs">
            <span className="text-gray-500 font-medium flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-[#245C36]" />
              Language:
            </span>
            <div className="flex items-center gap-1">
              {(['en', 'ta', 'hi'] as Language[]).map(l => (
                <button
                  key={l}
                  onClick={() => setLanguage(l)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    language === l
                      ? 'bg-[#245C36] text-white shadow-xs'
                      : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {l === 'en' ? 'English' : l === 'ta' ? 'தமிழ்' : 'हिन्दी'}
                </button>
              ))}
            </div>
          </div>

          {/* Conversation Transcript Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 min-h-[220px] max-h-[340px] bg-white">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#245C36] text-white rounded-br-xs'
                      : 'bg-[#F7F8F4] text-[#1F2937] border border-gray-200 rounded-bl-xs'
                  }`}
                >
                  <p>{msg.text}</p>

                  {/* Optional Action Button Link */}
                  {msg.actionRoute && (
                    <button
                      onClick={() => {
                        navigate(msg.actionRoute!);
                        setIsOpen(false);
                      }}
                      className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#245C36] text-white font-medium text-xs hover:bg-[#1D4A2B] transition cursor-pointer shadow-subtle"
                    >
                      <span>{msg.actionLabel || 'Proceed'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <span className="text-[10px] text-gray-400 mt-1 px-1">{msg.timestamp}</span>
              </div>
            ))}

            {/* Listening Live Transcript Indicator */}
            {isListening && (
              <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-2xl border border-emerald-200 animate-pulse">
                <Radio className="w-5 h-5 text-[#245C36] animate-spin" />
                <div className="flex-1">
                  <span className="text-xs font-semibold text-[#245C36] block">
                    {t.voiceListening}
                  </span>
                  <p className="text-xs text-gray-600 italic">
                    {transcript || (language === 'ta' ? 'பேசுங்கள்...' : language === 'hi' ? 'बोलिए...' : 'Listening now...')}
                  </p>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Clickable Suggestions (Rural & Low-literacy accessible) */}
          <div className="p-3 bg-[#F7F8F4] border-t border-gray-200">
            <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400 block mb-1.5">
              {language === 'ta' ? 'விரைவு கட்டளைகள் (தட்டவும்)' : language === 'hi' ? 'त्वरित निर्देश (टैप करें)' : 'Quick Voice Prompts (Tap)'}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {sampleCommands.map((cmd, idx) => (
                <button
                  key={idx}
                  onClick={() => handleUserQuery(cmd.text)}
                  className="px-2.5 py-1 rounded-xl bg-white border border-gray-200 hover:border-[#245C36] hover:bg-emerald-50 text-[#1F2937] text-xs font-medium transition cursor-pointer shadow-subtle"
                >
                  {cmd.label}
                </button>
              ))}
            </div>
          </div>

          {/* Voice Input & Controls */}
          <div className="p-4 bg-white border-t border-gray-200 flex flex-col gap-3">
            {/* Primary Large Microphone Button */}
            <div className="flex items-center justify-center">
              <button
                type="button"
                onClick={isListening ? stopListening : startListening}
                className={`relative p-5 rounded-full shadow-elevation transition-all transform active:scale-95 cursor-pointer flex items-center justify-center ${
                  isListening
                    ? 'bg-red-500 text-white ring-8 ring-red-100 animate-pulse'
                    : 'bg-[#245C36] hover:bg-[#1D4A2B] text-white ring-4 ring-emerald-50'
                }`}
                aria-label={isListening ? 'Stop Listening' : 'Start Voice Input'}
              >
                {isListening ? (
                  <MicOff className="w-8 h-8 text-white" />
                ) : (
                  <Mic className="w-8 h-8 text-[#8DBF69]" />
                )}
              </button>
            </div>

            <p className="text-center text-xs font-medium text-gray-500">
              {isListening
                ? language === 'ta'
                  ? 'நிறுத்த மீண்டும் தட்டவும்'
                  : language === 'hi'
                  ? 'रोकने के लिए दोबारा दबाएं'
                  : 'Tap to stop listening'
                : language === 'ta'
                ? 'பேச பெரிய மைக்ரோஃபோனை தட்டவும்'
                : language === 'hi'
                ? 'बोलने के लिए माइक बटन दबाएं'
                : 'Tap microphone to speak'}
            </p>

            {/* Alternative Text Input for noisy environments or low-bandwidth */}
            <form
              onSubmit={e => {
                e.preventDefault();
                handleUserQuery(manualInput);
              }}
              className="flex items-center gap-2 mt-1"
            >
              <input
                type="text"
                value={manualInput}
                onChange={e => setManualInput(e.target.value)}
                placeholder={
                  language === 'ta'
                    ? 'அல்லது தட்டச்சு செய்து அனுப்பவும்...'
                    : language === 'hi'
                    ? 'या लिखकर पूछें...'
                    : 'Or type your question...'
                }
                className="flex-1 px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 bg-gray-50"
              />
              <button
                type="submit"
                disabled={!manualInput.trim()}
                className="px-3 py-2 bg-[#245C36] disabled:opacity-40 text-white text-xs font-semibold rounded-xl hover:bg-[#1D4A2B] transition cursor-pointer"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

