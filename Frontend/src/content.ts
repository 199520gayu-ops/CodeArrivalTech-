import type { Lang } from "./prefs";
export type Tr = Record<Lang, string>;
const T = (en: string, hi: string): Tr => ({ en, hi });

export const COMPANY = "Code Arrival Tech";
export const CONTACT = { email: "hello@codearrival.tech", phone: "+91 63695 46516", address: "Tambaram, Chennai, India" };

export const ui = {
  nav: [
    { id: "work", l: T("Work", "काम") },
    { id: "services", l: T("Services", "सेवाएँ") },
    { id: "pricing", l: T("Pricing", "प्राइसिंग") },
    { id: "about", l: T("About", "हमारे बारे में") },
    { id: "contact", l: T("Contact", "संपर्क") },
  ],
  cta: T("Book a free call", "फ्री कॉल बुक करें"),
  seeWork: T("See our work", "हमारा काम देखें"),
  badge: T("Software studio in Chennai", "चेन्नई में सॉफ्टवेयर स्टूडियो"),
  spots: T("2 spots open in January", "जनवरी में 2 स्लॉट खाली"),
  h1a: T("We build websites and apps that", "हम वेबसाइट और ऐप बनाते हैं जो"),
  h1b: T("bring you", "आपको दिलाएँ"),
  h1c: T("clients", "क्लाइंट"),
  heroSub: T("Fast, modern software for growing businesses. Most projects go live in five weeks, and you stay in control of your content.",
    "बढ़ते व्यवसायों के लिए तेज़, आधुनिक सॉफ्टवेयर। ज़्यादातर प्रोजेक्ट पाँच हफ्तों में लाइव हो जाते हैं, और कंटेंट आपके नियंत्रण में रहता है।"),
  noPitch: T("free 20 minute call, no pitch", "फ्री 20 मिनट की कॉल, कोई पिच नहीं"),
  rating: T("4.9 from 62 reviews", "62 रिव्यू में 4.9"),
  intro: T("We’re a small team in Chennai building websites, web apps and business software for restaurants, clinics, firms and startups. Every project is fast, secure and easy to manage.",
    "हम चेन्नई की एक छोटी टीम हैं जो रेस्टोरेंट, क्लिनिक, फर्म और स्टार्टअप के लिए वेबसाइट, वेब ऐप और बिज़नेस सॉफ्टवेयर बनाती है। हर प्रोजेक्ट तेज़, सुरक्षित और संभालने में आसान।"),
  work: T("Recent work", "हाल का काम"),
  workSub: T("Explore this project and browse a few more of our recent builds.", "इस प्रोजेक्ट को देखें और हमारे कुछ अन्य हालिया काम भी देखें।"),
  playReel: T("Watch featured reel", "फीचर्ड रील देखें"),
  featuredProject: T("Featured project", "चुनिंदा प्रोजेक्ट"),
  nowPlaying: T("Now playing", "अभी चल रहा है"),
  what: T("What we do", "हम क्या करते हैं"),
  whatSub: T("Six services, one small team. Fixed prices you see before you book.", "छह सेवाएँ, एक छोटी टीम। बुक करने से पहले तय कीमत।"),
  from: T("From", "शुरुआत"),
  tools: T("Integrations we build with", "जिन इंटीग्रेशन के साथ हम बनाते हैं"),
  toolsSub: T("Every project comes with its own logins for these, so nothing is locked to us.", "हर प्रोजेक्ट में इनके अपने लॉगिन मिलते हैं, कुछ भी हमारे पास लॉक नहीं रहता।"),
  steps: T("Five weeks, start to launch", "शुरुआत से लॉन्च तक पाँच हफ्ते"),
  stepsSub: T("The same four steps on every project, with a call at the end of each.", "हर प्रोजेक्ट में वही चार चरण, हर चरण के अंत में एक कॉल।"),
  meetH: T("Meet the team behind Code Arrival Tech", "Code Arrival Tech की टीम से मिलें"),
  meetP: T("We started Code Arrival Tech because most software projects take months and clients can’t change a word without a ticket. Today a founder sits in on every project.",
    "ज़्यादातर सॉफ्टवेयर प्रोजेक्ट महीनों लेते हैं और क्लाइंट एक शब्द भी टिकट के बिना नहीं बदल पाते, इसलिए हमने Code Arrival Tech शुरू किया। आज हर प्रोजेक्ट में फाउंडर शामिल रहता है।"),
  meetPts: [
    T("We’re on your first call", "पहली कॉल में हम होंगे"),
    T("We design your first screen ourselves", "पहली स्क्रीन हम खुद डिज़ाइन करते हैं"),
    T("You get a phone number, not a ticket queue", "टिकट कतार नहीं, फोन नंबर मिलता है"),
  ],
  founder: T("Founder and lead", "फाउंडर और लीड"),
  bookTeam: T("Book a call with us", "हमसे कॉल बुक करें"),
  quote: T("“Our old site was a PDF menu and a phone number. Now people book a table from Instagram in two taps, and Tuesday nights are full.”",
    "“हमारी पुरानी साइट बस एक PDF मेन्यू और फोन नंबर थी। अब लोग इंस्टाग्राम से दो टैप में टेबल बुक करते हैं, और मंगलवार की रातें भरी रहती हैं।”"),
  quoteBy: T("Owner, Olmo", "ओनर, Olmo"),
  pricing: T("Prices on the page", "कीमतें सीधे पेज पर"),
  pricingSub: T("Every plan is a fixed price in writing. No hourly bills.", "हर प्लान लिखित में तय कीमत पर। घंटे के बिल नहीं।"),
  monthly: T("Monthly", "मासिक"), yearly: T("Yearly", "वार्षिक"),
  free2: T("2 months free", "2 महीने फ्री"),
  perMonth: T("a month", "प्रति माह"),
  picked: T("most picked", "सबसे पसंदीदा"),
  oncePay: T("Rather pay once?", "एक बार में पेमेंट करना है?"),
  oncePayP: T("Fixed-price builds start at ₹1,20,000 for up to five pages. Half to start, half at launch, and the site is yours.", "फिक्स्ड-प्राइस बिल्ड पाँच पेज तक ₹1,20,000 से शुरू। आधा शुरू में, आधा लॉन्च पर, और साइट आपकी।"),
  quote2: T("Get a quote", "कोटेशन पाएँ"),
  faq: T("Questions", "सवाल"),
  faqSub: T("Still unsure? Ask us on a free call.", "अब भी असमंजस में हैं? फ्री कॉल पर पूछें।"),
  talk: T("let’s talk", "बात करते हैं"),
  talkSub: T("Tell us about your business on a free 20-minute call.", "फ्री 20 मिनट की कॉल पर अपने बिज़नेस के बारे में बताएँ।"),
  reply: T("we reply within 4 hours", "हम 4 घंटे में जवाब देते हैं"),
  form: { name: T("Your name", "आपका नाम"), email: T("Email", "ईमेल"), phone: T("Phone", "फोन"),
    msg: T("Tell us about your project", "अपने प्रोजेक्ट के बारे में बताएँ"),
    send: T("Book my free call", "मेरी फ्री कॉल बुक करें"), sending: T("Sending…", "भेज रहे हैं…"),
    ok: T("Thanks! We’ll reply within 4 hours.", "धन्यवाद! हम 4 घंटे में जवाब देंगे।"),
    err: T("Something went wrong. Please email us instead.", "कुछ गड़बड़ हुई। कृपया हमें ईमेल करें।") },
  footer: T("A small Chennai studio that designs and builds fast websites and software for growing businesses.", "चेन्नई का छोटा स्टूडियो जो बढ़ते व्यवसायों के लिए तेज़ वेबसाइट और सॉफ्टवेयर बनाता है।"),
  tips: T("Tech tips, once a month", "महीने में एक बार टेक टिप्स"),
  subscribe: T("Subscribe", "सब्सक्राइब"),
  rights: T("All rights reserved.", "सर्वाधिकार सुरक्षित।"),
};

export const stats = ["+27% direct bookings", "+32% qualified leads", "+41% online bookings", "3x trip enquiries", "+56% booked calls", "+64% valuation requests", "18k waitlist sign-ups"];

export const projects = [
  { name: "Olmo", result: "+41% online bookings", d: T("A booking-first website for a wood-fire restaurant", "वुड-फायर रेस्टोरेंट के लिए बुकिंग-फर्स्ट वेबसाइट"), g: "from-emerald-300 to-emerald-700" },
  { name: "Saltway", result: "3x trip enquiries", d: T("Small-group trips that sell themselves", "छोटे ग्रुप ट्रिप जो खुद बिकते हैं"), g: "from-teal-200 to-emerald-600" },
  { name: "Hale & Finch", result: "+56% booked calls", d: T("A CPA firm site that shows prices upfront", "कीमतें पहले दिखाने वाली CPA फर्म साइट"), g: "from-emerald-100 to-teal-500" },
  { name: "Keel Partners", result: "+32% qualified leads", d: T("A consulting site built around results", "नतीजों पर बनी कंसल्टिंग साइट"), g: "from-green-300 to-emerald-800" },
];

export const services = [
  { t: T("Website design", "वेबसाइट डिज़ाइन"), d: T("Custom pages in your brand, planned around the questions your customers ask before they buy.", "आपके ब्रांड में कस्टम पेज, ग्राहकों के खरीदने से पहले के सवालों के आधार पर।"), p: "₹1,20,000" },
  { t: T("Web app development", "वेब ऐप डेवलपमेंट"), d: T("React and TypeScript apps that load fast, scale well and are easy to hand over.", "React और TypeScript ऐप जो तेज़ लोड होते हैं और आसानी से स्केल होते हैं।"), p: "₹2,00,000" },
  { t: T("Brand identity", "ब्रांड आइडेंटिटी"), d: T("A logo, colours and type that look right on your site, your signs and your socials.", "लोगो, रंग और टाइप जो साइट, साइनबोर्ड और सोशल पर सही दिखें।"), p: "₹90,000" },
  { t: T("SEO and copy", "SEO और कॉपी"), d: T("Pages written for your customers and set up to show on Google from the day you launch.", "ग्राहकों के लिए लिखे पेज जो लॉन्च के दिन से Google पर दिखें।"), p: "₹45,000" },
  { t: T("Landing pages", "लैंडिंग पेज"), d: T("One focused page for a launch, an ad campaign or a new offer, live in days.", "लॉन्च, ऐड कैंपेन या नए ऑफर के लिए एक फोकस्ड पेज, कुछ दिनों में लाइव।"), p: "₹50,000" },
  { t: T("Website care", "वेबसाइट केयर"), d: T("Monthly edits, new pages and speed checks, so your site keeps up with your business.", "मासिक एडिट, नए पेज और स्पीड चेक, ताकि साइट आपके बिज़नेस के साथ चले।"), p: "₹15,000 / mo" },
];

export const tools: [string, string][] = [
  ["Google Sheets", "Lead capture"], ["WhatsApp", "Customer chat"], ["Razorpay", "Payments"], ["Stripe", "Global payments"],
  ["Google Analytics", "Traffic reports"], ["Search Console", "Google rankings"], ["HubSpot", "Leads and CRM"], ["Mailchimp", "Newsletters"],
  ["Slack", "Daily updates"], ["Notion", "Project hub"], ["Figma", "Wireframes"], ["GitHub", "Code and deploys"], ["Calendly", "Booking calls"], ["Shopify", "Online stores"],
];

export const steps = [
  { t: T("Discover", "डिस्कवर"), w: T("Week 1", "हफ्ता 1"), d: T("A 60-minute workshop about your customers, your offer and the sites you like. You get a sitemap and a plan for every page.", "आपके ग्राहकों, ऑफर और पसंदीदा साइट्स पर 60 मिनट की वर्कशॉप। साइटमैप और हर पेज का प्लान मिलता है।") },
  { t: T("Design", "डिज़ाइन"), w: T("Weeks 2 to 3", "हफ्ते 2 से 3"), d: T("Wireframes first, then full designs for desktop and phone. You comment right on the designs, and we refine over two rounds.", "पहले वायरफ्रेम, फिर डेस्कटॉप और फोन के पूरे डिज़ाइन। आप सीधे कमेंट करें, हम दो राउंड में सुधारेंगे।") },
  { t: T("Build", "बिल्ड"), w: T("Week 4", "हफ्ता 4"), d: T("We build every page, set up your CMS and forms, and test on real phones, tablets and browsers.", "हम हर पेज बनाते हैं, CMS और फॉर्म सेट करते हैं, और असली फोन, टैबलेट और ब्राउज़र पर टेस्ट करते हैं।") },
  { t: T("Launch", "लॉन्च"), w: T("Week 5", "हफ्ता 5"), d: T("We connect your domain, set up analytics and search, and show your team how to edit everything.", "हम आपका डोमेन जोड़ते हैं, एनालिटिक्स और सर्च सेट करते हैं, और टीम को सब एडिट करना सिखाते हैं।") },
];

export const plans = [
  { n: T("Launch", "लॉन्च"), m: 39000, desc: T("For a new business that needs a clear, fast site.", "नए बिज़नेस के लिए जिसे साफ, तेज़ साइट चाहिए।"), min: T("12-month minimum", "न्यूनतम 12 महीने"),
    f: [T("Up to 5 pages", "5 पेज तक"), T("Copy help on every page", "हर पेज पर कॉपी मदद"), T("React build with CMS", "CMS के साथ React बिल्ड"), T("2 hours of edits a month", "महीने में 2 घंटे एडिट"), T("Live in 3 weeks", "3 हफ्तों में लाइव")] },
  { n: T("Growth", "ग्रोथ"), m: 79000, hot: true, desc: T("For businesses ready to win more enquiries online.", "ऑनलाइन ज़्यादा पूछताछ जीतने को तैयार बिज़नेस के लिए।"), min: T("12-month minimum", "न्यूनतम 12 महीने"),
    f: [T("Up to 12 pages", "12 पेज तक"), T("Brand refresh and page copy", "ब्रांड रिफ्रेश और पेज कॉपी"), T("SEO setup and blog CMS", "SEO सेटअप और ब्लॉग CMS"), T("5 hours of edits a month", "महीने में 5 घंटे एडिट"), T("Live in 5 weeks", "5 हफ्तों में लाइव")] },
  { n: T("Care", "केयर"), m: 15000, desc: T("For a site you already have that needs regular updates.", "मौजूदा साइट के लिए जिसे नियमित अपडेट चाहिए।"), min: T("No minimum, cancel any time", "कोई न्यूनतम नहीं, कभी भी रद्द करें"),
    f: [T("Unlimited small edits", "अनलिमिटेड छोटे एडिट"), T("One new page a month", "महीने में एक नया पेज"), T("Monthly speed and SEO report", "मासिक स्पीड और SEO रिपोर्ट"), T("Replies within 4 hours", "4 घंटे में जवाब"), T("Works on any website", "किसी भी वेबसाइट पर काम")] },
];

export const faqs = [
  { q: T("How long does a website take?", "वेबसाइट में कितना समय लगता है?"), a: T("Most sites go live in three to five weeks, depending on the number of pages and how fast we get your feedback.", "ज़्यादातर साइट तीन से पाँच हफ्तों में लाइव हो जाती हैं, पेज की संख्या और आपके फीडबैक की गति पर निर्भर।") },
  { q: T("How much does a website cost?", "वेबसाइट की कीमत क्या है?"), a: T("Fixed-price builds start at ₹1,20,000, and monthly plans start at ₹39,000. You see the price in writing before you book.", "फिक्स्ड-प्राइस बिल्ड ₹1,20,000 से और मासिक प्लान ₹39,000 से शुरू। बुक करने से पहले कीमत लिखित में।") },
  { q: T("Why do you build in React?", "आप React में क्यों बनाते हैं?"), a: T("React and TypeScript give you fast pages, clean code and a large talent pool, so any developer can pick up the project later.", "React और TypeScript तेज़ पेज, साफ कोड और बड़ा टैलेंट पूल देते हैं, इसलिए कोई भी डेवलपर बाद में प्रोजेक्ट संभाल सकता है।") },
  { q: T("Can I edit the site myself?", "क्या मैं साइट खुद एडिट कर सकता हूँ?"), a: T("Yes. We set up a simple CMS and show your team how to change text, images and pages.", "हाँ। हम सरल CMS सेट करते हैं और आपकी टीम को टेक्स्ट, इमेज और पेज बदलना सिखाते हैं।") },
  { q: T("Do you write the copy?", "क्या आप कॉपी लिखते हैं?"), a: T("Yes, in English and Hindi. Every plan includes copy help.", "हाँ, अंग्रेज़ी और हिंदी में। हर प्लान में कॉपी मदद शामिल है।") },
  { q: T("What do you need from me to start?", "शुरू करने के लिए मुझसे क्या चाहिए?"), a: T("Your logo, a few photos and a 20-minute call. We handle the rest and tell you what is missing.", "आपका लोगो, कुछ फोटो और 20 मिनट की कॉल। बाकी हम संभालते हैं और बताते हैं क्या कम है।") },
];
