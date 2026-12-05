import type { Lang } from "./prefs";
export type Tr = Record<Lang, string>;
const T = (en: string, ta: string, hi: string): Tr => ({ en, ta, hi });

export const COMPANY = "Code Arrival Tech";
export const CONTACT = { email: "hello@codearrival.tech", phone: "+91 63695 46516", address: "Tambaram, Chennai, Tamil Nadu, India" };

export const ui = {
  nav: [
    { id: "work", l: T("Work", "பணிகள்", "काम") },
    { id: "services", l: T("Services", "சேவைகள்", "सेवाएँ") },
    { id: "pricing", l: T("Pricing", "விலை", "प्राइसिंग") },
    { id: "about", l: T("About", "எங்களை பற்றி", "हमारे बारे में") },
    { id: "contact", l: T("Contact", "தொடர்பு", "संपर्क") },
  ],
  cta: T("Book a free call", "இலவச அழைப்பை பதிவு செய்யுங்கள்", "फ्री कॉल बुक करें"),
  seeWork: T("See our work", "எங்கள் பணிகளை பாருங்கள்", "हमारा काम देखें"),
  badge: T("Software studio in Chennai", "சென்னையில் மென்பொருள் ஸ்டுடியோ", "चेन्नई में सॉफ्टवेयर स्टूडियो"),
  spots: T("2 spots open in January", "ஜனவரியில் 2 இடங்கள் காலி", "जनवरी में 2 स्लॉट खाली"),
  h1a: T("We build websites and apps that", "இணையதளங்கள், செயலிகளை உருவாக்குகிறோம்,", "हम वेबसाइट और ऐप बनाते हैं जो"),
  h1b: T("bring you", "உங்களுக்கு", "आपको दिलाएँ"),
  h1c: T("clients", "வாடிக்கையாளர்கள்", "क्लाइंट"),
  heroSub: T("Fast, modern software for growing businesses. Most projects go live in five weeks, and you stay in control of your content.",
    "வளரும் வணிகங்களுக்கான வேகமான, நவீன மென்பொருள். பெரும்பாலான திட்டங்கள் ஐந்து வாரங்களில் தொடங்கும்; உள்ளடக்கம் உங்கள் கட்டுப்பாட்டில்.",
    "बढ़ते व्यवसायों के लिए तेज़, आधुनिक सॉफ्टवेयर। ज़्यादातर प्रोजेक्ट पाँच हफ्तों में लाइव हो जाते हैं, और कंटेंट आपके नियंत्रण में रहता है।"),
  noPitch: T("free 20 minute call, no pitch", "இலவச 20 நிமிட அழைப்பு, விற்பனை பேச்சு இல்லை", "फ्री 20 मिनट की कॉल, कोई पिच नहीं"),
  rating: T("4.9 from 62 reviews", "62 மதிப்புரைகளில் 4.9", "62 रिव्यू में 4.9"),
  intro: T("We’re a small team in Chennai building websites, web apps and business software for restaurants, clinics, firms and startups. Every project is fast, secure and easy to manage.",
    "நாங்கள் சென்னையில் உள்ள சிறிய குழு. உணவகங்கள், மருத்துவமனைகள், நிறுவனங்கள், ஸ்டார்ட்அப்களுக்கு இணையதளங்கள், வெப் செயலிகள், வணிக மென்பொருள் உருவாக்குகிறோம். ஒவ்வொன்றும் வேகமானது, பாதுகாப்பானது, நிர்வகிக்க எளிது.",
    "हम चेन्नई की एक छोटी टीम हैं जो रेस्टोरेंट, क्लिनिक, फर्म और स्टार्टअप के लिए वेबसाइट, वेब ऐप और बिज़नेस सॉफ्टवेयर बनाती है। हर प्रोजेक्ट तेज़, सुरक्षित और संभालने में आसान।"),
  work: T("Recent work", "சமீபத்திய பணிகள்", "हाल का काम"),
  all: T("All projects", "அனைத்து திட்டங்கள்", "सभी प्रोजेक्ट"),
  what: T("What we do", "நாங்கள் செய்வது", "हम क्या करते हैं"),
  whatSub: T("Six services, one small team. Fixed prices you see before you book.", "ஆறு சேவைகள், ஒரே சிறிய குழு. பதிவு செய்யும் முன் நிலையான விலை.", "छह सेवाएँ, एक छोटी टीम। बुक करने से पहले तय कीमत।"),
  from: T("From", "தொடக்கம்", "शुरुआत"),
  tools: T("Integrations we build with", "நாங்கள் இணைக்கும் கருவிகள்", "जिन इंटीग्रेशन के साथ हम बनाते हैं"),
  toolsSub: T("Every project comes with its own logins for these, so nothing is locked to us.", "ஒவ்வொரு திட்டத்திலும் இவற்றுக்கான உங்கள் சொந்த உள்நுழைவு உண்டு; எதுவும் எங்களிடம் பூட்டப்படாது.", "हर प्रोजेक्ट में इनके अपने लॉगिन मिलते हैं, कुछ भी हमारे पास लॉक नहीं रहता।"),
  steps: T("Five weeks, start to launch", "தொடக்கம் முதல் வெளியீடு வரை ஐந்து வாரங்கள்", "शुरुआत से लॉन्च तक पाँच हफ्ते"),
  stepsSub: T("The same four steps on every project, with a call at the end of each.", "ஒவ்வொரு திட்டத்திலும் அதே நான்கு படிகள், ஒவ்வொன்றின் முடிவிலும் ஒரு அழைப்பு.", "हर प्रोजेक्ट में वही चार चरण, हर चरण के अंत में एक कॉल।"),
  meetH: T("Meet the team behind Code Arrival Tech", "Code Arrival Tech குழுவை சந்தியுங்கள்", "Code Arrival Tech की टीम से मिलें"),
  meetP: T("We started Code Arrival Tech because most software projects take months and clients can’t change a word without a ticket. Today a founder sits in on every project.",
    "பெரும்பாலான மென்பொருள் திட்டங்கள் மாதக்கணக்கில் ஆகின்றன, ஒரு வார்த்தையை மாற்றவும் டிக்கெட் வேண்டும் என்பதால் Code Arrival Tech-ஐ தொடங்கினோம். இன்று ஒவ்வொரு திட்டத்திலும் நிறுவனர் இருக்கிறார்.",
    "ज़्यादातर सॉफ्टवेयर प्रोजेक्ट महीनों लेते हैं और क्लाइंट एक शब्द भी टिकट के बिना नहीं बदल पाते, इसलिए हमने Code Arrival Tech शुरू किया। आज हर प्रोजेक्ट में फाउंडर शामिल रहता है।"),
  meetPts: [
    T("We’re on your first call", "முதல் அழைப்பில் நாங்கள் இருப்போம்", "पहली कॉल में हम होंगे"),
    T("We design your first screen ourselves", "முதல் திரையை நாங்களே வடிவமைப்போம்", "पहली स्क्रीन हम खुद डिज़ाइन करते हैं"),
    T("You get a phone number, not a ticket queue", "டிக்கெட் வரிசை அல்ல, தொலைபேசி எண் கிடைக்கும்", "टिकट कतार नहीं, फोन नंबर मिलता है"),
  ],
  founder: T("Founder and lead", "நிறுவனர், தலைமை", "फाउंडर और लीड"),
  bookTeam: T("Book a call with us", "எங்களுடன் அழைப்பு பதிவு செய்யுங்கள்", "हमसे कॉल बुक करें"),
  quote: T("“Our old site was a PDF menu and a phone number. Now people book a table from Instagram in two taps, and Tuesday nights are full.”",
    "“எங்கள் பழைய தளம் ஒரு PDF மெனுவும் தொலைபேசி எண்ணும் மட்டுமே. இப்போது இன்ஸ்டாகிராமிலிருந்து இரண்டு தட்டலில் மேசை பதிவு செய்கிறார்கள்; செவ்வாய் இரவுகள் நிரம்புகின்றன.”",
    "“हमारी पुरानी साइट बस एक PDF मेन्यू और फोन नंबर थी। अब लोग इंस्टाग्राम से दो टैप में टेबल बुक करते हैं, और मंगलवार की रातें भरी रहती हैं।”"),
  quoteBy: T("Owner, Olmo", "உரிமையாளர், Olmo", "ओनर, Olmo"),
  pricing: T("Prices on the page", "பக்கத்திலேயே விலைகள்", "कीमतें सीधे पेज पर"),
  pricingSub: T("Every plan is a fixed price in writing. No hourly bills.", "ஒவ்வொரு திட்டமும் எழுத்தில் நிலையான விலை. மணிநேர கட்டணம் இல்லை.", "हर प्लान लिखित में तय कीमत पर। घंटे के बिल नहीं।"),
  monthly: T("Monthly", "மாதம்", "मासिक"), yearly: T("Yearly", "ஆண்டு", "वार्षिक"),
  free2: T("2 months free", "2 மாதம் இலவசம்", "2 महीने फ्री"),
  perMonth: T("a month", "மாதத்திற்கு", "प्रति माह"),
  picked: T("most picked", "அதிகம் தேர்வு", "सबसे पसंदीदा"),
  oncePay: T("Rather pay once?", "ஒரே முறை செலுத்த விரும்புகிறீர்களா?", "एक बार में पेमेंट करना है?"),
  oncePayP: T("Fixed-price builds start at ₹1,20,000 for up to five pages. Half to start, half at launch, and the site is yours.", "நிலையான விலை திட்டங்கள் ஐந்து பக்கங்களுக்கு ₹1,20,000 முதல். பாதி தொடக்கத்தில், பாதி வெளியீட்டில்; தளம் உங்களுடையது.", "फिक्स्ड-प्राइस बिल्ड पाँच पेज तक ₹1,20,000 से शुरू। आधा शुरू में, आधा लॉन्च पर, और साइट आपकी।"),
  quote2: T("Get a quote", "விலை மதிப்பீடு பெறுங்கள்", "कोटेशन पाएँ"),
  faq: T("Questions", "கேள்விகள்", "सवाल"),
  faqSub: T("Still unsure? Ask us on a free call.", "இன்னும் சந்தேகமா? இலவச அழைப்பில் கேளுங்கள்.", "अब भी असमंजस में हैं? फ्री कॉल पर पूछें।"),
  talk: T("let’s talk", "பேசலாம்", "बात करते हैं"),
  talkSub: T("Tell us about your business on a free 20-minute call.", "இலவச 20 நிமிட அழைப்பில் உங்கள் வணிகத்தை பற்றி சொல்லுங்கள்.", "फ्री 20 मिनट की कॉल पर अपने बिज़नेस के बारे में बताएँ।"),
  reply: T("we reply within 4 hours", "4 மணி நேரத்தில் பதில்", "हम 4 घंटे में जवाब देते हैं"),
  form: { name: T("Your name", "உங்கள் பெயர்", "आपका नाम"), email: T("Email", "மின்னஞ்சல்", "ईमेल"), phone: T("Phone", "தொலைபேசி", "फोन"),
    msg: T("Tell us about your project", "உங்கள் திட்டத்தை பற்றி சொல்லுங்கள்", "अपने प्रोजेक्ट के बारे में बताएँ"),
    send: T("Book my free call", "என் இலவச அழைப்பை பதிவு செய்", "मेरी फ्री कॉल बुक करें"), sending: T("Sending…", "அனுப்புகிறது…", "भेज रहे हैं…"),
    ok: T("Thanks! We’ll reply within 4 hours.", "நன்றி! 4 மணி நேரத்தில் பதிலளிப்போம்.", "धन्यवाद! हम 4 घंटे में जवाब देंगे।"),
    err: T("Something went wrong. Please email us instead.", "ஏதோ தவறு. தயவுசெய்து மின்னஞ்சல் அனுப்புங்கள்.", "कुछ गड़बड़ हुई। कृपया हमें ईमेल करें।") },
  footer: T("A small Chennai studio that designs and builds fast websites and software for growing businesses.", "வளரும் வணிகங்களுக்கு வேகமான இணையதளங்கள், மென்பொருள் உருவாக்கும் சென்னை சிறிய ஸ்டுடியோ.", "चेन्नई का छोटा स्टूडियो जो बढ़ते व्यवसायों के लिए तेज़ वेबसाइट और सॉफ्टवेयर बनाता है।"),
  tips: T("Tech tips, once a month", "மாதம் ஒருமுறை தொழில்நுட்ப குறிப்புகள்", "महीने में एक बार टेक टिप्स"),
  subscribe: T("Subscribe", "சந்தா", "सब्सक्राइब"),
  rights: T("All rights reserved.", "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.", "सर्वाधिकार सुरक्षित।"),
};

export const stats = ["+27% direct bookings", "+32% qualified leads", "+41% online bookings", "3x trip enquiries", "+56% booked calls", "+64% valuation requests", "18k waitlist sign-ups"];

export const projects = [
  { name: "Olmo", result: "+41% online bookings", d: T("A booking-first website for a wood-fire restaurant", "மரநெருப்பு உணவகத்துக்கான முன்பதிவு-முதல் இணையதளம்", "वुड-फायर रेस्टोरेंट के लिए बुकिंग-फर्स्ट वेबसाइट"), g: "from-emerald-300 to-emerald-700" },
  { name: "Saltway", result: "3x trip enquiries", d: T("Small-group trips that sell themselves", "தாமே விற்கும் சிறிய குழு பயணங்கள்", "छोटे ग्रुप ट्रिप जो खुद बिकते हैं"), g: "from-teal-200 to-emerald-600" },
  { name: "Hale & Finch", result: "+56% booked calls", d: T("A CPA firm site that shows prices upfront", "விலைகளை முன்பே காட்டும் CPA நிறுவன தளம்", "कीमतें पहले दिखाने वाली CPA फर्म साइट"), g: "from-emerald-100 to-teal-500" },
  { name: "Keel Partners", result: "+32% qualified leads", d: T("A consulting site built around results", "முடிவுகளை மையமாகக் கொண்ட ஆலோசனை தளம்", "नतीजों पर बनी कंसल्टिंग साइट"), g: "from-green-300 to-emerald-800" },
];

export const services = [
  { t: T("Website design", "இணையதள வடிவமைப்பு", "वेबसाइट डिज़ाइन"), d: T("Custom pages in your brand, planned around the questions your customers ask before they buy.", "உங்கள் பிராண்டில் பக்கங்கள், வாங்கும் முன் வாடிக்கையாளர்கள் கேட்கும் கேள்விகளை மையமாக வைத்து.", "आपके ब्रांड में कस्टम पेज, ग्राहकों के खरीदने से पहले के सवालों के आधार पर।"), p: "₹1,20,000" },
  { t: T("Web app development", "வெப் செயலி உருவாக்கம்", "वेब ऐप डेवलपमेंट"), d: T("React and TypeScript apps that load fast, scale well and are easy to hand over.", "வேகமாக ஏற்றும், எளிதில் விரிவாகும் React, TypeScript செயலிகள்.", "React और TypeScript ऐप जो तेज़ लोड होते हैं और आसानी से स्केल होते हैं।"), p: "₹2,00,000" },
  { t: T("Brand identity", "பிராண்ட் அடையாளம்", "ब्रांड आइडेंटिटी"), d: T("A logo, colours and type that look right on your site, your signs and your socials.", "உங்கள் தளம், பலகைகள், சமூக ஊடகங்களில் பொருந்தும் லோகோ, நிறங்கள், எழுத்துரு.", "लोगो, रंग और टाइप जो साइट, साइनबोर्ड और सोशल पर सही दिखें।"), p: "₹90,000" },
  { t: T("SEO and copy", "SEO மற்றும் உள்ளடக்கம்", "SEO और कॉपी"), d: T("Pages written for your customers and set up to show on Google from the day you launch.", "வாடிக்கையாளர்களுக்காக எழுதப்பட்டு, தொடக்கம் முதலே கூகுளில் தெரியும் பக்கங்கள்.", "ग्राहकों के लिए लिखे पेज जो लॉन्च के दिन से Google पर दिखें।"), p: "₹45,000" },
  { t: T("Landing pages", "லேண்டிங் பக்கங்கள்", "लैंडिंग पेज"), d: T("One focused page for a launch, an ad campaign or a new offer, live in days.", "வெளியீடு, விளம்பரம், புதிய சலுகைக்கான ஒரு பக்கம், சில நாட்களில் தயார்.", "लॉन्च, ऐड कैंपेन या नए ऑफर के लिए एक फोकस्ड पेज, कुछ दिनों में लाइव।"), p: "₹50,000" },
  { t: T("Website care", "இணையதள பராமரிப்பு", "वेबसाइट केयर"), d: T("Monthly edits, new pages and speed checks, so your site keeps up with your business.", "மாதாந்திர திருத்தங்கள், புதிய பக்கங்கள், வேக சோதனை; தளம் வணிகத்துடன் வளரும்.", "मासिक एडिट, नए पेज और स्पीड चेक, ताकि साइट आपके बिज़नेस के साथ चले।"), p: "₹15,000 / mo" },
];

export const tools: [string, string][] = [
  ["Google Sheets", "Lead capture"], ["WhatsApp", "Customer chat"], ["Razorpay", "Payments"], ["Stripe", "Global payments"],
  ["Google Analytics", "Traffic reports"], ["Search Console", "Google rankings"], ["HubSpot", "Leads and CRM"], ["Mailchimp", "Newsletters"],
  ["Slack", "Daily updates"], ["Notion", "Project hub"], ["Figma", "Wireframes"], ["GitHub", "Code and deploys"], ["Calendly", "Booking calls"], ["Shopify", "Online stores"],
];

export const steps = [
  { t: T("Discover", "கண்டறிதல்", "डिस्कवर"), w: T("Week 1", "வாரம் 1", "हफ्ता 1"), d: T("A 60-minute workshop about your customers, your offer and the sites you like. You get a sitemap and a plan for every page.", "உங்கள் வாடிக்கையாளர்கள், சலுகை, பிடித்த தளங்கள் பற்றிய 60 நிமிட பயிலரங்கு. தள வரைபடமும் ஒவ்வொரு பக்கத்துக்கான திட்டமும் கிடைக்கும்.", "आपके ग्राहकों, ऑफर और पसंदीदा साइट्स पर 60 मिनट की वर्कशॉप। साइटमैप और हर पेज का प्लान मिलता है।") },
  { t: T("Design", "வடிவமைப்பு", "डिज़ाइन"), w: T("Weeks 2 to 3", "வாரங்கள் 2 – 3", "हफ्ते 2 से 3"), d: T("Wireframes first, then full designs for desktop and phone. You comment right on the designs, and we refine over two rounds.", "முதலில் வயர்ஃப்ரேம், பிறகு டெஸ்க்டாப், போனுக்கான முழு வடிவமைப்பு. நேரடியாக கருத்து சொல்லலாம்; இரண்டு சுற்றுகளில் மேம்படுத்துவோம்.", "पहले वायरफ्रेम, फिर डेस्कटॉप और फोन के पूरे डिज़ाइन। आप सीधे कमेंट करें, हम दो राउंड में सुधारेंगे।") },
  { t: T("Build", "உருவாக்கம்", "बिल्ड"), w: T("Week 4", "வாரம் 4", "हफ्ता 4"), d: T("We build every page, set up your CMS and forms, and test on real phones, tablets and browsers.", "ஒவ்வொரு பக்கத்தையும் உருவாக்கி, CMS, படிவங்களை அமைத்து, உண்மையான போன், டேப்லெட், உலாவிகளில் சோதிப்போம்.", "हम हर पेज बनाते हैं, CMS और फॉर्म सेट करते हैं, और असली फोन, टैबलेट और ब्राउज़र पर टेस्ट करते हैं।") },
  { t: T("Launch", "வெளியீடு", "लॉन्च"), w: T("Week 5", "வாரம் 5", "हफ्ता 5"), d: T("We connect your domain, set up analytics and search, and show your team how to edit everything.", "டொமைன் இணைத்து, அனலிட்டிக்ஸ், தேடலை அமைத்து, அனைத்தையும் திருத்த உங்கள் குழுவுக்கு கற்றுத் தருவோம்.", "हम आपका डोमेन जोड़ते हैं, एनालिटिक्स और सर्च सेट करते हैं, और टीम को सब एडिट करना सिखाते हैं।") },
];

export const plans = [
  { n: T("Launch", "லான்ச்", "लॉन्च"), m: 39000, desc: T("For a new business that needs a clear, fast site.", "தெளிவான, வேகமான தளம் தேவைப்படும் புதிய வணிகத்துக்கு.", "नए बिज़नेस के लिए जिसे साफ, तेज़ साइट चाहिए।"), min: T("12-month minimum", "குறைந்தது 12 மாதம்", "न्यूनतम 12 महीने"),
    f: [T("Up to 5 pages", "5 பக்கங்கள் வரை", "5 पेज तक"), T("Copy help on every page", "ஒவ்வொரு பக்கத்துக்கும் உள்ளடக்க உதவி", "हर पेज पर कॉपी मदद"), T("React build with CMS", "CMS உடன் React உருவாக்கம்", "CMS के साथ React बिल्ड"), T("2 hours of edits a month", "மாதம் 2 மணி நேர திருத்தம்", "महीने में 2 घंटे एडिट"), T("Live in 3 weeks", "3 வாரங்களில் தொடக்கம்", "3 हफ्तों में लाइव")] },
  { n: T("Growth", "க்ரோத்", "ग्रोथ"), m: 79000, hot: true, desc: T("For businesses ready to win more enquiries online.", "ஆன்லைனில் அதிக விசாரணைகள் பெற தயாரான வணிகங்களுக்கு.", "ऑनलाइन ज़्यादा पूछताछ जीतने को तैयार बिज़नेस के लिए।"), min: T("12-month minimum", "குறைந்தது 12 மாதம்", "न्यूनतम 12 महीने"),
    f: [T("Up to 12 pages", "12 பக்கங்கள் வரை", "12 पेज तक"), T("Brand refresh and page copy", "பிராண்ட் புதுப்பிப்பு, பக்க உள்ளடக்கம்", "ब्रांड रिफ्रेश और पेज कॉपी"), T("SEO setup and blog CMS", "SEO அமைப்பு, வலைப்பதிவு CMS", "SEO सेटअप और ब्लॉग CMS"), T("5 hours of edits a month", "மாதம் 5 மணி நேர திருத்தம்", "महीने में 5 घंटे एडिट"), T("Live in 5 weeks", "5 வாரங்களில் தொடக்கம்", "5 हफ्तों में लाइव")] },
  { n: T("Care", "கேர்", "केयर"), m: 15000, desc: T("For a site you already have that needs regular updates.", "ஏற்கனவே உள்ள தளத்துக்கு தொடர் புதுப்பிப்பு தேவைப்பட்டால்.", "मौजूदा साइट के लिए जिसे नियमित अपडेट चाहिए।"), min: T("No minimum, cancel any time", "குறைந்தபட்சம் இல்லை, எப்போதும் ரத்து", "कोई न्यूनतम नहीं, कभी भी रद्द करें"),
    f: [T("Unlimited small edits", "வரம்பற்ற சிறிய திருத்தங்கள்", "अनलिमिटेड छोटे एडिट"), T("One new page a month", "மாதம் ஒரு புதிய பக்கம்", "महीने में एक नया पेज"), T("Monthly speed and SEO report", "மாதாந்திர வேகம், SEO அறிக்கை", "मासिक स्पीड और SEO रिपोर्ट"), T("Replies within 4 hours", "4 மணி நேரத்தில் பதில்", "4 घंटे में जवाब"), T("Works on any website", "எந்த தளத்திலும் செயல்படும்", "किसी भी वेबसाइट पर काम")] },
];

export const faqs = [
  { q: T("How long does a website take?", "இணையதளத்துக்கு எவ்வளவு நேரம் ஆகும்?", "वेबसाइट में कितना समय लगता है?"), a: T("Most sites go live in three to five weeks, depending on the number of pages and how fast we get your feedback.", "பெரும்பாலான தளங்கள் மூன்று முதல் ஐந்து வாரங்களில் தொடங்கும்; பக்கங்களின் எண்ணிக்கை, உங்கள் கருத்து வேகத்தை பொறுத்தது.", "ज़्यादातर साइट तीन से पाँच हफ्तों में लाइव हो जाती हैं, पेज की संख्या और आपके फीडबैक की गति पर निर्भर।") },
  { q: T("How much does a website cost?", "இணையதளத்துக்கு எவ்வளவு செலவு?", "वेबसाइट की कीमत क्या है?"), a: T("Fixed-price builds start at ₹1,20,000, and monthly plans start at ₹39,000. You see the price in writing before you book.", "நிலையான விலை திட்டங்கள் ₹1,20,000 முதல்; மாதாந்திர திட்டங்கள் ₹39,000 முதல். பதிவுக்கு முன் எழுத்தில் விலை.", "फिक्स्ड-प्राइस बिल्ड ₹1,20,000 से और मासिक प्लान ₹39,000 से शुरू। बुक करने से पहले कीमत लिखित में।") },
  { q: T("Why do you build in React?", "ஏன் React-ல் உருவாக்குகிறீர்கள்?", "आप React में क्यों बनाते हैं?"), a: T("React and TypeScript give you fast pages, clean code and a large talent pool, so any developer can pick up the project later.", "React, TypeScript வேகமான பக்கங்கள், சுத்தமான குறியீடு, பெரிய திறமையாளர் குழுவை தருகின்றன; எந்த டெவலப்பரும் பின்னர் தொடரலாம்.", "React और TypeScript तेज़ पेज, साफ कोड और बड़ा टैलेंट पूल देते हैं, इसलिए कोई भी डेवलपर बाद में प्रोजेक्ट संभाल सकता है।") },
  { q: T("Can I edit the site myself?", "தளத்தை நானே திருத்தலாமா?", "क्या मैं साइट खुद एडिट कर सकता हूँ?"), a: T("Yes. We set up a simple CMS and show your team how to change text, images and pages.", "ஆம். எளிய CMS அமைத்து, எழுத்து, படங்கள், பக்கங்களை மாற்ற உங்கள் குழுவுக்கு கற்றுத் தருவோம்.", "हाँ। हम सरल CMS सेट करते हैं और आपकी टीम को टेक्स्ट, इमेज और पेज बदलना सिखाते हैं।") },
  { q: T("Do you write the copy?", "உள்ளடக்கத்தை நீங்களே எழுதுவீர்களா?", "क्या आप कॉपी लिखते हैं?"), a: T("Yes, in English, Tamil and Hindi. Every plan includes copy help.", "ஆம், ஆங்கிலம், தமிழ், இந்தியில். ஒவ்வொரு திட்டத்திலும் உள்ளடக்க உதவி உண்டு.", "हाँ, अंग्रेज़ी, तमिल और हिंदी में। हर प्लान में कॉपी मदद शामिल है।") },
  { q: T("What do you need from me to start?", "தொடங்க என்னிடமிருந்து என்ன தேவை?", "शुरू करने के लिए मुझसे क्या चाहिए?"), a: T("Your logo, a few photos and a 20-minute call. We handle the rest and tell you what is missing.", "உங்கள் லோகோ, சில புகைப்படங்கள், 20 நிமிட அழைப்பு. மீதியை நாங்கள் பார்த்துக்கொள்வோம்.", "आपका लोगो, कुछ फोटो और 20 मिनट की कॉल। बाकी हम संभालते हैं और बताते हैं क्या कम है।") },
];
