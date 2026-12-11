export type Language = 'en' | 'ta' | 'hi';

export interface Translations {
  // Navigation & General
  brandTagline: string;
  home: string;
  about: string;
  howItWorks: string;
  exploreLands: string;
  securityTrust: string;
  contact: string;
  login: string;
  register: string;
  getStarted: string;
  dashboard: string;
  logout: string;
  search: string;
  filter: string;
  apply: string;
  cancel: string;
  save: string;
  saveLand: string;
  saved: string;
  viewDetails: string;
  submit: string;
  next: string;
  back: string;
  status: string;
  verified: string;
  pending: string;
  underReview: string;
  approved: string;
  rejected: string;
  draft: string;
  active: string;
  completed: string;
  notifications: string;
  profile: string;

  // Hero Section
  heroHeadline: string;
  heroDescription: string;
  heroExploreBtn: string;
  heroListBtn: string;
  heroStatsAcreage: string;
  heroStatsContracts: string;
  heroStatsTrust: string;

  // Landing Page Sections
  statsTitle: string;
  howItWorksTitle: string;
  howItWorksSubtitle: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  step4Title: string;
  step4Desc: string;

  farmerBenefitsTitle: string;
  farmerBenefitsSubtitle: string;
  landownerBenefitsTitle: string;
  landownerBenefitsSubtitle: string;

  marketplacePreviewTitle: string;
  marketplacePreviewSubtitle: string;

  securityTitle: string;
  securitySubtitle: string;

  voiceTitle: string;
  voiceSubtitle: string;
  voiceActionBtn: string;

  multilingualTitle: string;
  multilingualSubtitle: string;

  faqTitle: string;
  faqSubtitle: string;

  // Roles
  roleFarmer: string;
  roleLandowner: string;
  roleAdmin: string;
  roleBuyer: string;

  // Voice Assistant
  voiceListening: string;
  voiceSpeakNow: string;
  voiceThinking: string;
  voiceAssistantTitle: string;
  voiceWelcome: string;
  voiceTryCommands: string;

  // Land Details
  acreage: string;
  soilType: string;
  waterFacility: string;
  electricity: string;
  roadAccess: string;
  rentPerYear: string;
  applyForLand: string;
  contractTerms: string;
  legalDisclaimer: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brandTagline: 'Verified Agricultural Land & Smart Contract Farming',
    home: 'Home',
    about: 'About',
    howItWorks: 'How It Works',
    exploreLands: 'Explore Lands',
    securityTrust: 'Security & Trust',
    contact: 'Contact',
    login: 'Sign In',
    register: 'Create Account',
    getStarted: 'Get Started',
    dashboard: 'Dashboard',
    logout: 'Sign Out',
    search: 'Search agricultural lands...',
    filter: 'Filters',
    apply: 'Apply for Land',
    cancel: 'Cancel',
    save: 'Save Changes',
    saveLand: 'Save Land',
    saved: 'Saved',
    viewDetails: 'View Details',
    submit: 'Submit Application',
    next: 'Continue to Next Step',
    back: 'Previous Step',
    status: 'Status',
    verified: 'Verified Land',
    pending: 'Pending Verification',
    underReview: 'Under Review',
    approved: 'Approved',
    rejected: 'Rejected',
    draft: 'Draft',
    active: 'Active Agreement',
    completed: 'Completed',
    notifications: 'Notifications',
    profile: 'Profile Settings',

    heroHeadline: 'Unlock the Potential of Agricultural Land.',
    heroDescription: 'FarmSure connects farmers with verified agricultural landowners through transparent listings, secure agreements and trusted digital verification.',
    heroExploreBtn: 'Explore Agricultural Lands',
    heroListBtn: 'List Your Land',
    heroStatsAcreage: '42,000+ Acres Verified',
    heroStatsContracts: '3,800+ Active Leases',
    heroStatsTrust: '99.8% Dispute-Free Rate',

    statsTitle: 'India’s Most Trusted Agritech Land Marketplace',
    howItWorksTitle: 'How FarmSure Works',
    howItWorksSubtitle: 'A structured, legal, and digitally verified journey for farmers and landowners.',
    step1Title: '1. Discover Verified Land',
    step1Desc: 'Browse geotagged land parcels with audited soil, water, and road accessibility details.',
    step2Title: '2. Direct Transparent Proposal',
    step2Desc: 'Submit crop plans, lease duration, and rent terms directly without predatory middlemen.',
    step3Title: '3. Digital Mutual Agreement',
    step3Desc: 'Sign legally drafted agricultural lease contracts with Aadhaar e-Sign audit trails.',
    step4Title: '4. Escrow & Harvest Monitoring',
    step4Desc: 'Track milestone disbursements, lease tenures, and soil health with complete peace of mind.',

    farmerBenefitsTitle: 'Engineered for Cultivators & Farmers',
    farmerBenefitsSubtitle: 'Gain long-term tenure stability, transparent rental terms, and guaranteed fertile lands.',
    landownerBenefitsTitle: 'Guaranteed Protection for Landowners',
    landownerBenefitsSubtitle: 'Safeguard your title deeds, receive timely bank deposits, and eliminate encroachment risks.',

    marketplacePreviewTitle: 'Explore Prime Cultivable Lands',
    marketplacePreviewSubtitle: 'Handpicked verified agricultural holdings ready for cultivation across key districts.',

    securityTitle: 'Bank-Grade Security & Verification',
    securitySubtitle: 'Every land parcel is validated through state revenue land records, physical survey checks, and encrypted digital signatures.',

    voiceTitle: 'Multilingual Voice Assistant',
    voiceSubtitle: 'Speak naturally in Tamil, Hindi, or English. Designed with large touch targets and voice navigation for every farmer.',
    voiceActionBtn: 'Try Voice Assistant',

    multilingualTitle: 'Accessible in Regional Languages',
    multilingualSubtitle: 'Empowering Bharat with localized interfaces in Tamil, Hindi, and English.',

    faqTitle: 'Frequently Asked Questions',
    faqSubtitle: 'Everything you need to know about leasing, agreements, and security on FarmSure.',

    roleFarmer: 'Farmer / Cultivator',
    roleLandowner: 'Landowner',
    roleAdmin: 'System Administrator',
    roleBuyer: 'Agri Buyer',

    voiceListening: 'Listening to your command...',
    voiceSpeakNow: 'Tap to Speak',
    voiceThinking: 'Processing query...',
    voiceAssistantTitle: 'FarmSure Voice Assistant',
    voiceWelcome: 'Vanakkam & Namaste! How can I assist your farming today? Ask me to find lands, check application status, or guide your lease.',
    voiceTryCommands: 'Try saying: "Show lands in Coimbatore", "What is my application status?", or "How to list my land?"',

    acreage: 'Acreage',
    soilType: 'Soil Type',
    waterFacility: 'Irrigation Facility',
    electricity: '3-Phase Power',
    roadAccess: 'Road Connectivity',
    rentPerYear: 'Rent / Year',
    applyForLand: 'Submit Lease Application',
    contractTerms: 'Digital Agreement Terms',
    legalDisclaimer: 'FarmSure digital consent records audit timestamps and mutual consent. Statutory stamp duty and registration remain subject to applicable state tenancy laws.',
  },

  ta: {
    brandTagline: 'சரிபார்க்கப்பட்ட விவசாய நிலம் & பாதுகாப்பான ஒப்பந்த விவசாயம்',
    home: 'முகப்பு',
    about: 'எங்களை பற்றி',
    howItWorks: 'செயல்படும் விதம்',
    exploreLands: 'நிலங்களை ஆராய்க',
    securityTrust: 'பாதுகாப்பு & நம்பிக்கை',
    contact: 'தொடர்பு கொள்ள',
    login: 'உள்நுழைக',
    register: 'பதிவு செய்க',
    getStarted: 'தொடங்குங்கள்',
    dashboard: 'டாஷ்போர்டு',
    logout: 'வெளியேறுக',
    search: 'விவசாய நிலங்களை தேடுக...',
    filter: 'வடிகட்டிகள்',
    apply: 'நிலத்திற்கு விண்ணப்பிக்க',
    cancel: 'ரத்து செய்',
    save: 'மாற்றங்களை சேமிக்கவும்',
    saveLand: 'நிலத்தை சேமிக்கவும்',
    saved: 'சேமிக்கப்பட்டது',
    viewDetails: 'விவரங்களை பார்க்க',
    submit: 'விண்ணப்பத்தை சமர்ப்பிக்க',
    next: 'அடுத்த படிக்கு செல்க',
    back: 'முந்தைய படி',
    status: 'நிலை',
    verified: 'சரிபார்க்கப்பட்ட நிலம்',
    pending: 'சரிபார்ப்பு நிலுவையில்',
    underReview: 'பரிசீலனையில் உள்ளது',
    approved: 'ஒப்புதல் அளிக்கப்பட்டது',
    rejected: 'நிராகரிக்கப்பட்டது',
    draft: 'வரைவு',
    active: 'செயலில் உள்ள ஒப்பந்தம்',
    completed: 'முடிவடைந்தது',
    notifications: 'அறிவிப்புகள்',
    profile: 'சுயவிவர அமைப்புகள்',

    heroHeadline: 'விவசாய நிலத்தின் முழு திறனையும் வெளிக்கொணருங்கள்.',
    heroDescription: 'FarmSure விவசாயிகள் மற்றும் சரிபார்க்கப்பட்ட நில உரிமையாளர்களை வெளிப்படையான பட்டியல்கள், பாதுகாப்பான ஒப்பந்தங்கள் மற்றும் டிஜிட்டல் சரிபார்ப்பு மூலம் இணைக்கிறது.',
    heroExploreBtn: 'விவசாய நிலங்களை ஆராய்க',
    heroListBtn: 'உங்கள் நிலத்தை பட்டியலிடுங்கள்',
    heroStatsAcreage: '42,000+ ஏக்கர் சரிபார்க்கப்பட்டது',
    heroStatsContracts: '3,800+ நேரடி குத்தகை ஒப்பந்தங்கள்',
    heroStatsTrust: '99.8% தகராறு இல்லாத வெற்றி வீதம்',

    statsTitle: 'இந்தியாவின் மிக நம்பகமான வேளாண் தொழில்நுட்ப தளம்',
    howItWorksTitle: 'FarmSure எவ்வாறு இயங்குகிறது?',
    howItWorksSubtitle: 'விவசாயிகளுக்கும் நில உரிமையாளர்களுக்கும் சட்டப்பூர்வ மற்றும் டிஜிட்டல் முறையில் பாதுகாப்பான வழிமுறை.',
    step1Title: '1. நிலங்களை தேடுங்கள்',
    step1Desc: 'மண் தரம், பாசன வசதி மற்றும் சாலை தொடர்பு கொண்ட புவிசார் குறியிடப்பட்ட நிலங்களை ஆராயுங்கள்.',
    step2Title: '2. நேரடி விண்ணப்பம்',
    step2Desc: 'இடைத்தரகர்கள் இன்றி உங்கள் பயிர் திட்டம், குத்தகை காலம் மற்றும் வாடகை விதிமுறைகளை நேரடியாக சமர்ப்பிக்கவும்.',
    step3Title: '3. டிஜிட்டல் ஒப்பந்தம்',
    step3Desc: 'சட்டப்பூர்வ வேளாண் குத்தகை ஒப்பந்தங்களை டிஜிட்டல் முறையில் சரிபார்த்து கையொப்பமிடுங்கள்.',
    step4Title: '4. உறுதி செய்யப்பட்ட பாதுகாப்பு',
    step4Desc: 'பாதுகாப்பான தவணைகள் மற்றும் பயிர் சாகுபடி காலத்தை எளிய முறையில் கண்காணிக்கவும்.',

    farmerBenefitsTitle: 'விவசாயிகளுக்கு பிரத்யேக நன்மைகள்',
    farmerBenefitsSubtitle: 'நீண்ட கால குத்தகை உறுதி, வெளிப்படையான கட்டணங்கள் மற்றும் பாசன வசதி கொண்ட நிலங்கள்.',
    landownerBenefitsTitle: 'நில உரிமையாளர்களுக்கு முழு பாதுகாப்பு',
    landownerBenefitsSubtitle: 'பட்டா உரிமைகள் பாதுகாப்பு, சரியான நேர வங்கி வாடகை வரவு மற்றும் ஆக்கிரமிப்பு இல்லாத சூழல்.',

    marketplacePreviewTitle: 'முன்னணி விவசாய நிலங்கள்',
    marketplacePreviewSubtitle: 'முக்கிய மாவட்டங்களில் உடனடியாக பயிரிடத் தயாராக உள்ள சரிபார்க்கப்பட்ட விளைநிலங்கள்.',

    securityTitle: 'அரசு வருவாய் ஆவண சரிபார்ப்பு & பாதுகாப்பு',
    securitySubtitle: 'ஒவ்வொரு நிலமும் பட்டா/சிட்டா ஆவணங்கள் மற்றும் நேரடி ஆய்வு மூலம் துல்லியமாக சரிபார்க்கப்படுகிறது.',

    voiceTitle: 'குரல் வழி உதவியாளர் (Voice Assistant)',
    voiceSubtitle: 'தமிழில் இயல்பாக பேசுங்கள். பெரிய தொடு பொத்தான்கள் மற்றும் குரல் வழி கட்டளைகளுடன் உருவாக்கப்பட்டுள்ளது.',
    voiceActionBtn: 'குரல் உதவியாளரை முயற்சிக்கவும்',

    multilingualTitle: 'உங்கள் தாய்மொழியில் அணுகலாம்',
    multilingualSubtitle: 'தமிழ், இந்தி மற்றும் ஆங்கிலத்தில் முழுமையான வேளாண் சேவைகள்.',

    faqTitle: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
    faqSubtitle: 'நில குத்தகை, ஒப்பந்தங்கள் மற்றும் பாதுகாப்பு குறித்த முழுமையான பதில்கள்.',

    roleFarmer: 'விவசாயி / சாகுபடியாளர்',
    roleLandowner: 'நில உரிமையாளர்',
    roleAdmin: 'நிர்வாக கட்டுப்பாட்டாளர்',
    roleBuyer: 'வேளாண் கொள்முதலாளர்',

    voiceListening: 'உங்கள் குரலைக் கேட்கிறது...',
    voiceSpeakNow: 'பேச தட்டவும்',
    voiceThinking: 'செயலாக்குகிறது...',
    voiceAssistantTitle: 'FarmSure குரல் உதவியாளர்',
    voiceWelcome: 'வணக்கம்! இன்று உங்களுக்கு எவ்வாறு உதவ வேண்டும்? நிலங்களைத் தேட, விண்ணப்ப நிலையை அறிய அல்லது குத்தகை வழிகாட்ட என்னிடம் கேளுங்கள்.',
    voiceTryCommands: 'உதாரணம்: "கோவையில் உள்ள நிலங்களைக் காட்டு", "எனது விண்ணப்ப நிலை என்ன?", "நிலத்தை எவ்வாறு பட்டியலிடுவது?"',

    acreage: 'பரப்பளவு',
    soilType: 'மண் வகை',
    waterFacility: 'பாசன வசதி',
    electricity: 'மும்முனை மின்சாரம்',
    roadAccess: 'சாலை அணுகல்',
    rentPerYear: 'ஆண்டு வாடகை / ஏக்கர்',
    applyForLand: 'குத்தகை விண்ணப்பத்தை சமர்ப்பிக்கவும்',
    contractTerms: 'டிஜிட்டல் ஒப்பந்த விதிமுறைகள்',
    legalDisclaimer: 'FarmSure டிஜிட்டல் ஒப்புதல் இருதரப்பு சம்மதத்தைப் பதிவு செய்கிறது. சட்டப்பூர்வ முத்திரைத்தாள் பதிவு சம்பந்தப்பட்ட மாநில குத்தகைச் சட்டங்களுக்கு உட்பட்டது.',
  },

  hi: {
    brandTagline: 'सत्यापित कृषि भूमि और डिजिटल अनुबंध खेती',
    home: 'होम',
    about: 'हमारे बारे में',
    howItWorks: 'यह कैसे काम करता है',
    exploreLands: 'जमीन खोजें',
    securityTrust: 'सुरक्षा और विश्वास',
    contact: 'संपर्क करें',
    login: 'साइन इन',
    register: 'खाता बनाएं',
    getStarted: 'शुरू करें',
    dashboard: 'डैशबोर्ड',
    logout: 'लॉग आउट',
    search: 'कृषि भूमि खोजें...',
    filter: 'फ़िल्टर',
    apply: 'आवेदन करें',
    cancel: 'रद्द करें',
    save: 'सहेजें',
    saveLand: 'भूमि सहेजें',
    saved: 'सहेजा गया',
    viewDetails: 'विवरण देखें',
    submit: 'आवेदन जमा करें',
    next: 'अगला कदम',
    back: 'पिछला कदम',
    status: 'स्थिति',
    verified: 'सत्यापित भूमि',
    pending: 'सत्यापन लंबित',
    underReview: 'समीक्षाधीन',
    approved: 'स्वीकृत',
    rejected: 'अस्वीकृत',
    draft: 'प्रारूप',
    active: 'सक्रिय अनुबंध',
    completed: 'पूर्ण',
    notifications: 'सूचनाएं',
    profile: 'प्रोफ़ाइल सेटिंग्स',

    heroHeadline: 'कृषि भूमि की वास्तविक क्षमता को अनलॉक करें।',
    heroDescription: 'FarmSure पारदर्शी लिस्टिंग, सुरक्षित अनुबंध और विश्वसनीय डिजिटल सत्यापन के माध्यम से किसानों को सत्यापित भूमि मालिकों से जोड़ता है।',
    heroExploreBtn: 'कृषि भूमि खोजें',
    heroListBtn: 'अपनी भूमि सूचीबद्ध करें',
    heroStatsAcreage: '42,000+ एकड़ सत्यापित',
    heroStatsContracts: '3,800+ सक्रिय पट्टे',
    heroStatsTrust: '99.8% विवाद-मुक्त रिकॉर्ड',

    statsTitle: 'भारत का सबसे भरोसेमंद एग्रीटेक लैंड प्लेटफॉर्म',
    howItWorksTitle: 'FarmSure कैसे काम करता है',
    howItWorksSubtitle: 'किसानों और भूमि मालिकों के लिए एक पारदर्शी, सुरक्षित और कानूनी डिजिटल यात्रा।',
    step1Title: '1. सत्यापित भूमि खोजें',
    step1Desc: 'मिट्टी के प्रकार, जल स्रोत और सड़क पहुंच के साथ भू-टैग की गई भूमि पार्सल ब्राउज़ करें।',
    step2Title: '2. सीधा पारदर्शी प्रस्ताव',
    step2Desc: 'बिना बिचौलियों के अपनी फसल योजना, अवधि और किराया शर्तें सीधे मालिक को भेजें।',
    step3Title: '3. डिजिटल कृषि अनुबंध',
    step3Desc: 'पारस्परिक सहमति और कानूनी रूप से तैयार पट्टा अनुबंध पर सुरक्षित डिजिटल हस्ताक्षर करें।',
    step4Title: '4. समय पर भुगतान और निगरानी',
    step4Desc: 'चरणबद्ध भुगतान और पट्टे की अवधि की पूरी पारदर्शिता के साथ निगरानी करें।',

    farmerBenefitsTitle: 'किसानों और उत्पादकों के लिए लाभ',
    farmerBenefitsSubtitle: 'स्थायी पट्टा सुरक्षा, उचित किराया दरें और सत्यापित उपजाऊ जमीन की गारंटी।',
    landownerBenefitsTitle: 'भूमि मालिकों के लिए पूर्ण सुरक्षा',
    landownerBenefitsSubtitle: 'जमीन के दस्तावेजों की सुरक्षा, सीधे बैंक खाते में समय पर किराया और अतिक्रमण का शून्य जोखिम।',

    marketplacePreviewTitle: 'सर्वश्रेष्ठ कृषि भूमि देखें',
    marketplacePreviewSubtitle: 'प्रमुख कृषि क्षेत्रों में खेती के लिए तैयार सत्यापित भूमि पार्सल।',

    securityTitle: 'राजस्व रिकॉर्ड सत्यापन और पूर्ण सुरक्षा',
    securitySubtitle: 'प्रत्येक भूमि पार्सल की राजस्व खतौनी, भौतिक सर्वेक्षण और डिजिटल सहमति से जांच की जाती है।',

    voiceTitle: 'बहुभाषी वॉयस असिस्टेंट',
    voiceSubtitle: 'हिंदी, तमिल या अंग्रेजी में सहजता से बोलें। बड़े बटन और वॉयस नेविगेशन के साथ हर किसान के लिए सुलभ।',
    voiceActionBtn: 'वॉयस असिस्टेंट आज़माएं',

    multilingualTitle: 'अपनी स्थानीय भाषा में उपयोग करें',
    multilingualSubtitle: 'हिंदी, तमिल और अंग्रेजी में संपूर्ण कृषि समाधान।',

    faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
    faqSubtitle: 'भूमि पट्टे, कानूनी अनुबंध और सुरक्षा से जुड़े सभी उत्तर।',

    roleFarmer: 'किसान / उत्पादक',
    roleLandowner: 'भूमि स्वामी',
    roleAdmin: 'सिस्टम प्रशासक',
    roleBuyer: 'कृषि खरीदार',

    voiceListening: 'आपकी आवाज सुनी जा रही है...',
    voiceSpeakNow: 'बोलने के लिए टैप करें',
    voiceThinking: 'प्रक्रिया जारी है...',
    voiceAssistantTitle: 'FarmSure वॉयस असिस्टेंट',
    voiceWelcome: 'नमस्ते! मैं आज आपकी खेती में क्या सहायता कर सकता हूँ? जमीन खोजने, आवेदन स्थिति जानने या सलाह के लिए पूछें।',
    voiceTryCommands: 'बोलकर देखें: "मुझे खेती के लिए जमीन चाहिए", "मेरे आवेदन की स्थिति क्या है?", "भूमि कैसे जोड़ें?"',

    acreage: 'क्षेत्रफल (एकड़)',
    soilType: 'मिट्टी का प्रकार',
    waterFacility: 'सिंचाई सुविधा',
    electricity: '3-फेज बिजली',
    roadAccess: 'सड़क मार्ग',
    rentPerYear: 'वार्षिक किराया / एकड़',
    applyForLand: 'पट्टा आवेदन जमा करें',
    contractTerms: 'डिजिटल अनुबंध की शर्तें',
    legalDisclaimer: 'FarmSure डिजिटल सहमति दोनों पक्षों की सहमति को रिकॉर्ड करती है। वैधानिक स्टांप शुल्क और पंजीकरण संबंधित राज्य नियमों के अधीन हैं।',
  },
};

