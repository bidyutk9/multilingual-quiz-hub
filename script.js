
/* =========================================
   MULTILINGUAL QUIZ & LEARNING HUB
   Created by Bidyut
   bidyutscreations
========================================= */

const $ = id => document.getElementById(id);

const homeSection = $("homeSection");
const quizSection = $("quizSection");
const resultSection = $("resultSection");

const languageSelect = $("languageSelect");

let currentLanguage = "en";
let currentCategory = "general";
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let answered = false;
let lastResult = null;

const translations = {
  en: {
    heroTitle: "Challenge Your Knowledge!",
    heroSubtitle: "Explore exciting quizzes, learn new things and discover how much you know.",
    categoryTitle: "Choose Your Quiz Category",
    categorySubtitle: "Select a subject and start testing your knowledge.",
    general: "General Knowledge",
    generalDesc: "Explore the world around you.",
    science: "Science & Technology",
    scienceDesc: "Discover science and innovation.",
    history: "History & Geography",
    historyDesc: "Travel through time and places.",
    computer: "Computer Knowledge",
    computerDesc: "Test your digital knowledge.",
    featuresTitle: "Why QuizHub?",
    feature1: "Three Languages",
    feature1Desc: "Learn in your preferred language.",
    feature2: "Instant Results",
    feature2Desc: "See your score immediately.",
    feature3: "Learn More",
    feature3Desc: "Understand answers with explanations.",
    resultTitle: "Your Result",
    scoreLabel: "Your Score",
    correctLabel: "Correct",
    incorrectLabel: "Incorrect",
    totalLabel: "Total",
    footerNote: "Learn something new every day.",
    explore: "Explore Quizzes →",
    start: "Start Quiz →",
    next: "Next Question →",
    finish: "See Results →",
    back: "← Back",
    question: "Question",
    score: "Score",
    easy: "Easy",
    medium: "Medium",
    hard: "Hard",
    correct: "✓ Correct answer!",
    wrong: "✗ Incorrect answer!",
    explanation: "Explanation:",
    excellent: "Outstanding! Excellent work!",
    good: "Great job! Keep learning!",
    average: "Good effort! You can improve!",
    practice: "Keep practising. You are getting there!",
    tryAgain: "Try Again",
    home: "Back to Home",
    share: "Share Result",
    shareSuccess: "Result shared successfully!",
    shareCopied: "Result copied! You can paste it anywhere.",
    chooseAnswer: "Please select an answer.",
    completed: "Quiz completed",
    difficulty: "Difficulty",
    questionLabel: "QUESTION",
    shareText: "I scored",
    inQuiz: "in the Multilingual Quiz & Learning Hub!"
  },

  hi: {
    heroTitle: "अपने ज्ञान को चुनौती दें!",
    heroSubtitle: "रोचक क्विज़ खेलें, नई बातें सीखें और अपना ज्ञान परखें।",
    categoryTitle: "अपनी क्विज़ श्रेणी चुनें",
    categorySubtitle: "एक विषय चुनें और अपना ज्ञान परखना शुरू करें।",
    general: "सामान्य ज्ञान",
    generalDesc: "अपने आसपास की दुनिया जानें।",
    science: "विज्ञान और तकनीक",
    scienceDesc: "विज्ञान और नए आविष्कार जानें।",
    history: "इतिहास और भूगोल",
    historyDesc: "इतिहास और दुनिया की यात्रा करें।",
    computer: "कंप्यूटर ज्ञान",
    computerDesc: "अपना डिजिटल ज्ञान परखें।",
    featuresTitle: "QuizHub क्यों?",
    feature1: "तीन भाषाएँ",
    feature1Desc: "अपनी पसंदीदा भाषा में सीखें।",
    feature2: "तुरंत परिणाम",
    feature2Desc: "अपना स्कोर तुरंत देखें।",
    feature3: "अधिक सीखें",
    feature3Desc: "उत्तर के साथ स्पष्टीकरण पढ़ें।",
    resultTitle: "आपका परिणाम",
    scoreLabel: "आपका स्कोर",
    correctLabel: "सही",
    incorrectLabel: "गलत",
    totalLabel: "कुल",
    footerNote: "हर दिन कुछ नया सीखें।",
    explore: "क्विज़ देखें →",
    start: "क्विज़ शुरू करें →",
    next: "अगला प्रश्न →",
    finish: "परिणाम देखें →",
    back: "← वापस",
    question: "प्रश्न",
    score: "स्कोर",
    easy: "आसान",
    medium: "मध्यम",
    hard: "कठिन",
    correct: "✓ सही उत्तर!",
    wrong: "✗ गलत उत्तर!",
    explanation: "स्पष्टीकरण:",
    excellent: "शानदार! बहुत बढ़िया!",
    good: "बहुत अच्छा! सीखते रहें!",
    average: "अच्छा प्रयास! और बेहतर करें!",
    practice: "अभ्यास करते रहें!",
    tryAgain: "फिर से प्रयास करें",
    home: "होम पर वापस जाएँ",
    share: "परिणाम साझा करें",
    shareSuccess: "परिणाम साझा हो गया!",
    shareCopied: "परिणाम कॉपी हो गया!",
    chooseAnswer: "कृपया एक उत्तर चुनें।",
    completed: "क्विज़ पूरा हुआ",
    difficulty: "कठिनाई",
    questionLabel: "प्रश्न",
    shareText: "मेरा स्कोर",
    inQuiz: "Multilingual Quiz & Learning Hub में!"
  },

  as: {
    heroTitle: "আপোনাৰ জ্ঞানক প্ৰত্যাহ্বান জনাওক!",
    heroSubtitle: "আকৰ্ষণীয় কুইজ খেলক, নতুন কথা শিকক আৰু নিজৰ জ্ঞান পৰীক্ষা কৰক।",
    categoryTitle: "কুইজৰ শ্ৰেণী বাছনি কৰক",
    categorySubtitle: "এটা বিষয় বাছি লৈ নিজৰ জ্ঞান পৰীক্ষা কৰক।",
    general: "সাধাৰণ জ্ঞান",
    generalDesc: "চৌপাশৰ পৃথিৱীখন জানক।",
    science: "বিজ্ঞান আৰু প্ৰযুক্তি",
    scienceDesc: "বিজ্ঞান আৰু উদ্ভাৱন আৱিষ্কাৰ কৰক।",
    history: "বুৰঞ্জী আৰু ভূগোল",
    historyDesc: "সময় আৰু ঠাইৰ বিষয়ে জানক।",
    computer: "কম্পিউটাৰ জ্ঞান",
    computerDesc: "নিজৰ ডিজিটেল জ্ঞান পৰীক্ষা কৰক।",
    featuresTitle: "QuizHub কিয়?",
    feature1: "তিনিটা ভাষা",
    feature1Desc: "নিজৰ পছন্দৰ ভাষাত শিকক।",
    feature2: "তাৎক্ষণিক ফলাফল",
    feature2Desc: "লগে লগে নম্বৰ চাওক।",
    feature3: "অধিক শিকক",
    feature3Desc: "ব্যাখ্যাৰ সৈতে উত্তৰ বুজি লওক।",
    resultTitle: "আপোনাৰ ফলাফল",
    scoreLabel: "আপোনাৰ নম্বৰ",
    correctLabel: "শুদ্ধ",
    incorrectLabel: "ভুল",
    totalLabel: "মুঠ",
    footerNote: "প্ৰতিদিনে নতুন কিবা এটা শিকক।",
    explore: "কুইজ চাওক →",
    start: "কুইজ আৰম্ভ কৰক →",
    next: "পৰৱৰ্তী প্ৰশ্ন →",
    finish: "ফলাফল চাওক →",
    back: "← উভতি যাওক",
    question: "প্ৰশ্ন",
    score: "নম্বৰ",
    easy: "সহজ",
    medium: "মধ্যম",
    hard: "কঠিন",
    correct: "✓ শুদ্ধ উত্তৰ!",
    wrong: "✗ ভুল উত্তৰ!",
    explanation: "ব্যাখ্যা:",
    excellent: "অসাধাৰণ! বৰ ভাল!",
    good: "বৰ ভাল! শিকি থাকক!",
    average: "ভাল চেষ্টা! আৰু উন্নতি কৰক!",
    practice: "অনুশীলন কৰি থাকক!",
    tryAgain: "পুনৰ চেষ্টা কৰক",
    home: "মূল পৃষ্ঠালৈ উভতি যাওক",
    share: "ফলাফল শ্বেয়াৰ কৰক",
    shareSuccess: "ফলাফল শ্বেয়াৰ কৰা হ'ল!",
    shareCopied: "ফলাফল কপি কৰা হ'ল!",
    chooseAnswer: "অনুগ্ৰহ কৰি এটা উত্তৰ বাছনি কৰক।",
    completed: "কুইজ সম্পূৰ্ণ হ'ল",
    difficulty: "কঠিনতাৰ স্তৰ",
    questionLabel: "প্ৰশ্ন",
    shareText: "মোৰ নম্বৰ",
    inQuiz: "Multilingual Quiz & Learning Hub-ত!"
  }
};

// Questions are stored in all three languages.
// correct is the zero-based index of the correct option.

const quizData = {
  general: [
    {
      difficulty: "easy",
      correct: 1,
      q: {
        en: "What is the capital of India?",
        hi: "भारत की राजधानी क्या है?",
        as: "ভাৰতৰ ৰাজধানী কি?"
      },
      options: {
        en: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
        hi: ["मुंबई", "नई दिल्ली", "कोलकाता", "चेन्नई"],
        as: ["মুম্বাই", "নতুন দিল্লী", "কলকাতা", "চেন্নাই"]
      },
      explanation: {
        en: "New Delhi is the capital of India.",
        hi: "नई दिल्ली भारत की राजधानी है।",
        as: "নতুন দিল্লী ভাৰতৰ ৰাজধানী।"
      }
    },
    {
      difficulty: "easy",
      correct: 2,
      q: {
        en: "Which is the largest ocean?",
        hi: "सबसे बड़ा महासागर कौन सा है?",
        as: "পৃথিৱীৰ আটাইতকৈ ডাঙৰ মহাসাগৰ কোনখন?"
      },
      options: {
        en: ["Atlantic", "Indian", "Pacific", "Arctic"],
        hi: ["अटलांटिक", "हिंद", "प्रशांत", "आर्कटिक"],
        as: ["আটলাণ্টিক", "ভাৰত মহাসাগৰ", "প্ৰশান্ত", "আৰ্কটিক"]
      },
      explanation: {
        en: "The Pacific Ocean is the largest ocean on Earth.",
        hi: "प्रशांत महासागर पृथ्वी का सबसे बड़ा महासागर है।",
        as: "প্ৰশান্ত মহাসাগৰ পৃথিৱীৰ আটাইতকৈ ডাঙৰ মহাসাগৰ।"
      }
    },
    {
      difficulty: "easy",
      correct: 0,
      q: {
        en: "How many days are there in a leap year?",
        hi: "लीप वर्ष में कितने दिन होते हैं?",
        as: "অধিবৰ্ষত কিমান দিন থাকে?"
      },
      options: {
        en: ["366", "365", "364", "360"],
        hi: ["366", "365", "364", "360"],
        as: ["৩৬৬", "৩৬৫", "৩৬৪", "৩৬০"]
      },
      explanation: {
        en: "A leap year has 366 days.",
        hi: "लीप वर्ष में 366 दिन होते हैं।",
        as: "অধিবৰ্ষত ৩৬৬ দিন থাকে।"
      }
    },
    {
      difficulty: "medium",
      correct: 1,
      q: {
        en: "Which planet is known as the Red Planet?",
        hi: "किस ग्रह को लाल ग्रह कहा जाता है?",
        as: "কোনটো গ্ৰহক ৰঙা গ্ৰহ বুলি কোৱা হয়?"
      },
      options: {
        en: ["Venus", "Mars", "Jupiter", "Saturn"],
        hi: ["शुक्र", "मंगल", "बृहस्पति", "शनि"],
        as: ["শুক্ৰ", "মংগল", "বৃহস্পতি", "শনি"]
      },
      explanation: {
        en: "Mars appears reddish because of iron oxide on its surface.",
        hi: "मंगल की सतह पर आयरन ऑक्साइड के कारण यह लाल दिखाई देता है।",
        as: "মংগল গ্ৰহৰ পৃষ্ঠত আইৰণ অক্সাইড থকাৰ বাবে ইয়াক ৰঙা দেখা যায়।"
      }
    },
    {
      difficulty: "medium",
      correct: 2,
      q: {
        en: "What is the national animal of India?",
        hi: "भारत का राष्ट्रीय पशु कौन सा है?",
        as: "ভাৰতৰ ৰাষ্ট্ৰীয় জন্তু কি?"
      },
      options: {
        en: ["Lion", "Elephant", "Tiger", "Leopard"],
        hi: ["शेर", "हाथी", "बाघ", "तेंदुआ"],
        as: ["সিংহ", "হাতী", "বাঘ", "নাহৰফুটুকী"]
      },
      explanation: {
        en: "The Bengal tiger is India's national animal.",
        hi: "बंगाल टाइगर भारत का राष्ट्रीय पशु है।",
        as: "বংগৰ বাঘ ভাৰতৰ ৰাষ্ট্ৰীয় জন্তু।"
      }
    },
    {
      difficulty: "medium",
      correct: 0,
      q: {
        en: "Which continent is the Sahara Desert located in?",
        hi: "सहारा रेगिस्तान किस महाद्वीप में है?",
        as: "চাহাৰা মৰুভূমি কোনখন মহাদেশত অৱস্থিত?"
      },
      options: {
        en: ["Africa", "Asia", "Europe", "Australia"],
        hi: ["अफ्रीका", "एशिया", "यूरोप", "ऑस्ट्रेलिया"],
        as: ["আফ্ৰিকা", "এছিয়া", "ইউৰোপ", "অষ্ট্ৰেলিয়া"]
      },
      explanation: {
        en: "The Sahara Desert is in northern Africa.",
        hi: "सहारा रेगिस्तान उत्तरी अफ्रीका में स्थित है।",
        as: "চাহাৰা মৰুভূমি উত্তৰ আফ্ৰিকাত অৱস্থিত।"
      }
    },
    {
      difficulty: "hard",
      correct: 3,
      q: {
        en: "Which is the smallest continent by land area?",
        hi: "क्षेत्रफल के अनुसार सबसे छोटा महाद्वीप कौन सा है?",
        as: "মাটিকালিৰ হিচাপত আটাইতকৈ সৰু মহাদেশ কোনখন?"
      },
      options: {
        en: ["Europe", "Antarctica", "South America", "Australia"],
        hi: ["यूरोप", "अंटार्कटिका", "दक्षिण अमेरिका", "ऑस्ट्रेलिया"],
        as: ["ইউৰোপ", "এণ্টাৰ্কটিকা", "দক্ষিণ আমেৰিকা", "অষ্ট্ৰেলিয়া"]
      },
      explanation: {
        en: "Australia is the smallest continent by land area.",
        hi: "ऑस्ट्रेलिया क्षेत्रफल के अनुसार सबसे छोटा महाद्वीप है।",
        as: "অষ্ট্ৰেলিয়া মাটিকালিৰ হিচাপত আটাইতকৈ সৰু মহাদেশ।"
      }
    },
    {
      difficulty: "hard",
      correct: 1,
      q: {
        en: "Which country is known as the Land of the Rising Sun?",
        hi: "किस देश को उगते सूरज का देश कहा जाता है?",
        as: "কোনখন দেশক উদিত সূৰ্যৰ দেশ বুলি কোৱা হয়?"
      },
      options: {
        en: ["China", "Japan", "Thailand", "South Korea"],
        hi: ["चीन", "जापान", "थाईलैंड", "दक्षिण कोरिया"],
        as: ["চীন", "জাপান", "থাইলেণ্ড", "দক্ষিণ কোৰিয়া"]
      },
      explanation: {
        en: "Japan is traditionally called the Land of the Rising Sun.",
        hi: "जापान को पारंपरिक रूप से उगते सूरज का देश कहा जाता है।",
        as: "জাপানক পৰম্পৰাগতভাৱে উদিত সূৰ্যৰ দেশ বুলি কোৱা হয়।"
      }
    },
    {
      difficulty: "medium",
      correct: 0,
      q: {
        en: "Which is the currency of Japan?",
        hi: "जापान की मुद्रा क्या है?",
        as: "জাপানৰ মুদ্ৰাৰ নাম কি?"
      },
      options: {
        en: ["Yen", "Won", "Dollar", "Rupee"],
        hi: ["येन", "वॉन", "डॉलर", "रुपया"],
        as: ["ইয়েন", "ৱন", "ডলাৰ", "টকা"]
      },
      explanation: {
        en: "The Japanese yen is the official currency of Japan.",
        hi: "जापानी येन जापान की आधिकारिक मुद्रा है।",
        as: "জাপানৰ চৰকাৰী মুদ্ৰা হৈছে জাপানী ইয়েন।"
      }
    },
    {
      difficulty: "hard",
      correct: 2,
      q: {
        en: "Which is the largest planet in our solar system?",
        hi: "हमारे सौरमंडल का सबसे बड़ा ग्रह कौन सा है?",
        as: "আমাৰ সৌৰজগতৰ আটাইতকৈ ডাঙৰ গ্ৰহ কোনটো?"
      },
      options: {
        en: ["Earth", "Saturn", "Jupiter", "Neptune"],
        hi: ["पृथ्वी", "शनि", "बृहस्पति", "वरुण"],
        as: ["পৃথিৱী", "শনি", "বৃহস্পতি", "বৰুণ"]
      },
      explanation: {
        en: "Jupiter is the largest planet in our solar system.",
        hi: "बृहस्पति हमारे सौरमंडल का सबसे बड़ा ग्रह है।",
        as: "বৃহস্পতি আমাৰ সৌৰজগতৰ আটাইতকৈ ডাঙৰ গ্ৰহ।"
      }
    }
  ],

  science: [
    {
      difficulty: "easy",
      correct: 1,
      q: {
        en: "Which gas do plants absorb from the atmosphere?",
        hi: "पौधे वायुमंडल से कौन सी गैस अवशोषित करते हैं?",
        as: "উদ্ভিদে বায়ুমণ্ডলৰ পৰা কোনটো গেছ গ্ৰহণ কৰে?"
      },
      options: {
        en: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
        hi: ["ऑक्सीजन", "कार्बन डाइऑक्साइड", "नाइट्रोजन", "हाइड्रोजन"],
        as: ["অক্সিজেন", "কাৰ্বন ডাই অক্সাইড", "নাইট্ৰজেন", "হাইড্ৰজেন"]
      },
      explanation: {
        en: "Plants absorb carbon dioxide during photosynthesis.",
        hi: "पौधे प्रकाश संश्लेषण के दौरान कार्बन डाइऑक्साइड लेते हैं।",
        as: "উদ্ভিদে সালোক সংশ্লেষণৰ সময়ত কাৰ্বন ডাই অক্সাইড গ্ৰহণ কৰে।"
      }
    },
    {
      difficulty: "easy",
      correct: 0,
      q: {
        en: "What is the chemical formula of water?",
        hi: "पानी का रासायनिक सूत्र क्या है?",
        as: "পানীৰ ৰাসায়নিক সংকেত কি?"
      },
      options: {
        en: ["H₂O", "CO₂", "O₂", "NaCl"],
        hi: ["H₂O", "CO₂", "O₂", "NaCl"],
        as: ["H₂O", "CO₂", "O₂", "NaCl"]
      },
      explanation: {
        en: "A water molecule contains two hydrogen atoms and one oxygen atom.",
        hi: "पानी के एक अणु में दो हाइड्रोजन और एक ऑक्सीजन परमाणु होते हैं।",
        as: "পানীৰ এটা অণুত দুটা হাইড্ৰজেন আৰু এটা অক্সিজেন পৰমাণু থাকে।"
      }
    },
    {
      difficulty: "easy",
      correct: 2,
      q: {
        en: "Which organ pumps blood through the human body?",
        hi: "मानव शरीर में रक्त पंप करने वाला अंग कौन सा है?",
        as: "মানৱ শৰীৰত তেজ পাম্প কৰা অংগটো কি?"
      },
      options: {
        en: ["Lungs", "Brain", "Heart", "Kidney"],
        hi: ["फेफड़े", "मस्तिष्क", "हृदय", "गुर्दा"],
        as: ["হাওঁফাওঁ", "মগজু", "হৃদযন্ত্ৰ", "বৃক্ক"]
      },
      explanation: {
        en: "The heart pumps blood throughout the body.",
        hi: "हृदय पूरे शरीर में रक्त पंप करता है।",
        as: "হৃদযন্ত্ৰই সমগ্ৰ শৰীৰত তেজ সঞ্চালন কৰে।"
      }
    },
    {
      difficulty: "medium",
      correct: 1,
      q: {
        en: "What is the approximate speed of light in vacuum?",
        hi: "निर्वात में प्रकाश की लगभग गति कितनी है?",
        as: "শূন্যস্থানত পোহৰৰ আনুমানিক বেগ কিমান?"
      },
      options: {
        en: ["30,000 km/s", "300,000 km/s", "3,000 km/s", "150,000 km/s"],
        hi: ["30,000 किमी/सेकंड", "300,000 किमी/सेकंड", "3,000 किमी/सेकंड", "150,000 किमी/सेकंड"],
        as: ["৩০,০০০ কিমি/ছেকেণ্ড", "৩,০০,০০০ কিমি/ছেকেণ্ড", "৩,০০০ কিমি/ছেকেণ্ড", "১,৫০,০০০ কিমি/ছেকেণ্ড"]
      },
      explanation: {
        en: "Light travels at approximately 299,792 kilometres per second in vacuum.",
        hi: "निर्वात में प्रकाश की गति लगभग 299,792 किलोमीटर प्रति सेकंड है।",
        as: "শূন্যস্থানত পোহৰৰ বেগ প্ৰায় ২৯৯,৭৯২ কিলোমিটাৰ প্ৰতি ছেকেণ্ড।"
      }
    },
    {
      difficulty: "medium",
      correct: 0,
      q: {
        en: "What is the centre of an atom called?",
        hi: "परमाणु के केंद्र को क्या कहा जाता है?",
        as: "পৰমাণুৰ কেন্দ্ৰক কি বুলি কোৱা হয়?"
      },
      options: {
        en: ["Nucleus", "Electron", "Orbit", "Molecule"],
        hi: ["नाभिक", "इलेक्ट्रॉन", "कक्षा", "अणु"],
        as: ["নিউক্লিয়াছ", "ইলেক্ট্ৰন", "কক্ষপথ", "অণু"]
      },
      explanation: {
        en: "The nucleus contains protons and usually neutrons.",
        hi: "नाभिक में प्रोटॉन और सामान्यतः न्यूट्रॉन होते हैं।",
        as: "নিউক্লিয়াছত প্ৰ'টন আৰু সাধাৰণতে নিউট্ৰন থাকে।"
      }
    },
    {
      difficulty: "medium",
      correct: 3,
      q: {
        en: "Which vitamin is produced in the skin through sunlight exposure?",
        hi: "सूर्य के प्रकाश से त्वचा में कौन सा विटामिन बनता है?",
        as: "সূৰ্যৰ পোহৰৰ সহায়ত ছালত কোনটো ভিটামিন উৎপন্ন হয়?"
      },
      options: {
        en: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
        hi: ["विटामिन A", "विटामिन B12", "विटामिन C", "विटामिन D"],
        as: ["ভিটামিন A", "ভিটামিন B12", "ভিটামিন C", "ভিটামিন D"]
      },
      explanation: {
        en: "Sunlight helps the skin produce vitamin D.",
        hi: "सूर्य का प्रकाश त्वचा में विटामिन D बनने में मदद करता है।",
        as: "সূৰ্যৰ পোহৰে ছালত ভিটামিন D উৎপন্ন হোৱাত সহায় কৰে।"
      }
    },
    {
      difficulty: "hard",
      correct: 2,
      q: {
        en: "What is the SI unit of electric resistance?",
        hi: "विद्युत प्रतिरोध की SI इकाई क्या है?",
        as: "বৈদ্যুতিক ৰোধৰ SI একক কি?"
      },
      options: {
        en: ["Volt", "Ampere", "Ohm", "Watt"],
        hi: ["वोल्ट", "एम्पियर", "ओम", "वाट"],
        as: ["ভল্ট", "এম্পিয়াৰ", "ওম", "ৱাট"]
      },
      explanation: {
        en: "Electric resistance is measured in ohms.",
        hi: "विद्युत प्रतिरोध को ओम में मापा जाता है।",
        as: "বৈদ্যুতিক ৰোধ ওম এককত জোখা হয়।"
      }
    },
    {
      difficulty: "hard",
      correct: 0,
      q: {
        en: "Which particle has a negative electric charge?",
        hi: "किस कण पर ऋणात्मक विद्युत आवेश होता है?",
        as: "কোনটো কণাৰ ঋণাত্মক বৈদ্যুতিক আধান থাকে?"
      },
      options: {
        en: ["Electron", "Proton", "Neutron", "Photon"],
        hi: ["इलेक्ट्रॉन", "प्रोटॉन", "न्यूट्रॉन", "फोटॉन"],
        as: ["ইলেক্ট্ৰন", "প্ৰ'টন", "নিউট্ৰন", "ফ'টন"]
      },
      explanation: {
        en: "An electron carries a negative electric charge.",
        hi: "इलेक्ट्रॉन पर ऋणात्मक विद्युत आवेश होता है।",
        as: "ইলেক্ট্ৰনৰ ঋণাত্মক বৈদ্যুতিক আধান থাকে।"
      }
    },
    {
      difficulty: "hard",
      correct: 1,
      q: {
        en: "Which gas is most abundant in Earth's atmosphere?",
        hi: "पृथ्वी के वायुमंडल में सबसे अधिक कौन सी गैस है?",
        as: "পৃথিৱীৰ বায়ুমণ্ডলত আটাইতকৈ বেছি কোনটো গেছ আছে?"
      },
      options: {
        en: ["Oxygen", "Nitrogen", "Carbon dioxide", "Argon"],
        hi: ["ऑक्सीजन", "नाइट्रोजन", "कार्बन डाइऑक्साइड", "आर्गन"],
        as: ["অক্সিজেন", "নাইট্ৰজেন", "কাৰ্বন ডাই অক্সাইড", "আৰ্গন"]
      },
      explanation: {
        en: "Nitrogen makes up about 78% of Earth's atmosphere.",
        hi: "नाइट्रोजन पृथ्वी के वायुमंडल का लगभग 78% है।",
        as: "নাইট্ৰজেন পৃথিৱীৰ বায়ুমণ্ডলৰ প্ৰায় ৭৮ শতাংশ।"
      }
    },
    {
      difficulty: "medium",
      correct: 3,
      q: {
        en: "Which instrument measures atmospheric pressure?",
        hi: "वायुमंडलीय दबाव किस यंत्र से मापा जाता है?",
        as: "বায়ুমণ্ডলীয় চাপ কোনটো যন্ত্ৰৰে জোখা হয়?"
      },
      options: {
        en: ["Thermometer", "Hygrometer", "Anemometer", "Barometer"],
        hi: ["थर्मामीटर", "हाइग्रोमीटर", "एनीमोमीटर", "बैरोमीटर"],
        as: ["থাৰ্ম'মিটাৰ", "হাইগ্ৰ'মিটাৰ", "এনিম'মিটাৰ", "বেৰ'মিটাৰ"]
      },
      explanation: {
        en: "A barometer measures atmospheric pressure.",
        hi: "बैरोमीटर वायुमंडलीय दबाव मापता है।",
        as: "বেৰ'মিটাৰে বায়ুমণ্ডলীয় চাপ জোখে।"
      }
    }
  ],

  history: [
    {
      difficulty: "easy",
      correct: 1,
      q: {
        en: "Who was the first Prime Minister of India?",
        hi: "भारत के पहले प्रधानमंत्री कौन थे?",
        as: "ভাৰতৰ প্ৰথম প্ৰধানমন্ত্ৰী কোন আছিল?"
      },
      options: {
        en: ["Mahatma Gandhi", "Jawaharlal Nehru", "Sardar Patel", "Rajendra Prasad"],
        hi: ["महात्मा गांधी", "जवाहरलाल नेहरू", "सरदार पटेल", "राजेंद्र प्रसाद"],
        as: ["মহাত্মা গান্ধী", "জৱাহৰলাল নেহৰু", "চৰ্দাৰ পেটেল", "ৰাজেন্দ্ৰ প্ৰসাদ"]
      },
      explanation: {
        en: "Jawaharlal Nehru became India's first Prime Minister in 1947.",
        hi: "जवाहरलाल नेहरू 1947 में भारत के पहले प्रधानमंत्री बने।",
        as: "জৱাহৰলাল নেহৰু ১৯৪৭ চনত ভাৰতৰ প্ৰথম প্ৰধানমন্ত্ৰী হৈছিল।"
      }
    },
    {
      difficulty: "easy",
      correct: 0,
      q: {
        en: "In which year did India become independent?",
        hi: "भारत किस वर्ष स्वतंत्र हुआ?",
        as: "ভাৰতে কোন চনত স্বাধীনতা লাভ কৰিছিল?"
      },
      options: {
        en: ["1947", "1950", "1942", "1935"],
        hi: ["1947", "1950", "1942", "1935"],
        as: ["১৯৪৭", "১৯৫০", "১৯৪২", "১৯৩৫"]
      },
      explanation: {
        en: "India became independent on 15 August 1947.",
        hi: "भारत 15 अगस्त 1947 को स्वतंत्र हुआ।",
        as: "ভাৰতে ১৯৪৭ চনৰ ১৫ আগষ্টত স্বাধীনতা লাভ কৰিছিল।"
      }
    },
    {
      difficulty: "easy",
      correct: 2,
      q: {
        en: "Which river flows through Egypt?",
        hi: "मिस्र से होकर कौन सी नदी बहती है?",
        as: "মিচৰৰ মাজেৰে কোনখন নদী বৈ গৈছে?"
      },
      options: {
        en: ["Amazon", "Ganga", "Nile", "Yangtze"],
        hi: ["अमेज़न", "गंगा", "नील", "यांग्त्ज़ी"],
        as: ["আমাজন", "গংগা", "নীল", "য়াংজে"]
      },
      explanation: {
        en: "The Nile River flows through Egypt.",
        hi: "नील नदी मिस्र से होकर बहती है।",
        as: "নীল নদী মিচৰৰ মাজেৰে বৈ গৈছে।"
      }
    },
    {
      difficulty: "medium",
      correct: 1,
      q: {
        en: "Who was the first Mughal emperor in India?",
        hi: "भारत में पहला मुगल सम्राट कौन था?",
        as: "ভাৰতৰ প্ৰথম মোগল সম্ৰাট কোন আছিল?"
      },
      options: {
        en: ["Akbar", "Babur", "Humayun", "Shah Jahan"],
        hi: ["अकबर", "बाबर", "हुमायूँ", "शाहजहाँ"],
        as: ["আকবৰ", "বাবৰ", "হুমায়ুন", "শ্বাহজাহান"]
      },
      explanation: {
        en: "Babur founded the Mughal Empire in India after the First Battle of Panipat in 1526.",
        hi: "बाबर ने 1526 में पानीपत की पहली लड़ाई के बाद भारत में मुगल साम्राज्य की स्थापना की।",
        as: "১৫২৬ চনৰ প্ৰথম পানীপথৰ যুদ্ধৰ পিছত বাবৰে ভাৰতত মোগল সাম্ৰাজ্য প্ৰতিষ্ঠা কৰিছিল।"
      }
    },
    {
      difficulty: "medium",
      correct: 0,
      q: {
        en: "Which Indian state is famous for the Kaziranga National Park?",
        hi: "काजीरंगा राष्ट्रीय उद्यान किस भारतीय राज्य में है?",
        as: "কাজিৰঙা ৰাষ্ট্ৰীয় উদ্যান ভাৰতৰ কোনখন ৰাজ্যত অৱস্থিত?"
      },
      options: {
        en: ["Assam", "Meghalaya", "Arunachal Pradesh", "Manipur"],
        hi: ["असम", "मेघालय", "अरुणाचल प्रदेश", "मणिपुर"],
        as: ["অসম", "মেঘালয়", "অৰুণাচল প্ৰদেশ", "মণিপুৰ"]
      },
      explanation: {
        en: "Kaziranga National Park is located in Assam.",
        hi: "काजीरंगा राष्ट्रीय उद्यान असम में स्थित है।",
        as: "কাজিৰঙা ৰাষ্ট্ৰীয় উদ্যান অসমত অৱস্থিত।"
      }
    },
    {
      difficulty: "medium",
      correct: 2,
      q: {
        en: "Who wrote the Indian national anthem?",
        hi: "भारत का राष्ट्रगान किसने लिखा?",
        as: "ভাৰতৰ ৰাষ্ট্ৰীয় সংগীত কোনে ৰচনা কৰিছিল?"
      },
      options: {
        en: ["Bankim Chandra Chatterjee", "Sarojini Naidu", "Rabindranath Tagore", "Subhas Chandra Bose"],
        hi: ["बंकिम चंद्र चटर्जी", "सरोजिनी नायडू", "रवींद्रनाथ टैगोर", "सुभाष चंद्र बोस"],
        as: ["বংকিমচন্দ্ৰ চট্টোপাধ্যায়", "সৰোজিনী নাইডু", "ৰবীন্দ্ৰনাথ ঠাকুৰ", "সুভাষচন্দ্ৰ বসু"]
      },
      explanation: {
        en: "Rabindranath Tagore wrote Jana Gana Mana.",
        hi: "रवींद्रनाथ टैगोर ने जन गण मन लिखा था।",
        as: "ৰবীন্দ্ৰনাথ ঠাকুৰে জন গণ মন ৰচনা কৰিছিল।"
      }
    },
    {
      difficulty: "hard",
      correct: 1,
      q: {
        en: "In which year was the Battle of Plassey fought?",
        hi: "प्लासी का युद्ध किस वर्ष लड़ा गया था?",
        as: "পলাশীৰ যুদ্ধ কোন চনত হৈছিল?"
      },
      options: {
        en: ["1764", "1757", "1857", "1773"],
        hi: ["1764", "1757", "1857", "1773"],
        as: ["১৭৬৪", "১৭৫৭", "১৮৫৭", "১৭৭৩"]
      },
      explanation: {
        en: "The Battle of Plassey was fought in 1757.",
        hi: "प्लासी का युद्ध 1757 में लड़ा गया था।",
        as: "পলাশীৰ যুদ্ধ ১৭৫৭ চনত হৈছিল।"
      }
    },
    {
      difficulty: "hard",
      correct: 0,
      q: {
        en: "Which ancient civilization developed along the Nile River?",
        hi: "नील नदी के किनारे किस प्राचीन सभ्यता का विकास हुआ?",
        as: "নীল নদীৰ পাৰত কোনখন প্ৰাচীন সভ্যতাৰ বিকাশ হৈছিল?"
      },
      options: {
        en: ["Egyptian civilization", "Roman civilization", "Mayan civilization", "Chinese civilization"],
        hi: ["मिस्र की सभ्यता", "रोमन सभ्यता", "माया सभ्यता", "चीनी सभ्यता"],
        as: ["মিচৰীয়া সভ্যতা", "ৰোমান সভ্যতা", "মায়া সভ্যতা", "চীনা সভ্যতা"]
      },
      explanation: {
        en: "Ancient Egyptian civilization developed along the Nile.",
        hi: "प्राचीन मिस्र की सभ्यता नील नदी के किनारे विकसित हुई।",
        as: "প্ৰাচীন মিচৰীয়া সভ্যতা নীল নদীৰ পাৰত বিকশিত হৈছিল।"
      }
    },
    {
      difficulty: "medium",
      correct: 3,
      q: {
        en: "What is the capital of Assam?",
        hi: "असम की राजधानी क्या है?",
        as: "অসমৰ ৰাজধানী কি?"
      },
      options: {
        en: ["Guwahati", "Jorhat", "Dibrugarh", "Dispur"],
        hi: ["गुवाहाटी", "जोरहाट", "डिब्रूगढ़", "दिसपुर"],
        as: ["গুৱাহাটী", "যোৰহাট", "ডিব্ৰুগড়", "দিছপুৰ"]
      },
      explanation: {
        en: "Dispur is the capital of Assam.",
        hi: "दिसपुर असम की राजधानी है।",
        as: "দিছপুৰ অসমৰ ৰাজধানী।"
      }
    },
    {
      difficulty: "hard",
      correct: 2,
      q: {
        en: "Who was the first woman Prime Minister of India?",
        hi: "भारत की पहली महिला प्रधानमंत्री कौन थीं?",
        as: "ভাৰতৰ প্ৰথম মহিলা প্ৰধানমন্ত্ৰী কোন আছিল?"
      },
      options: {
        en: ["Sarojini Naidu", "Pratibha Patil", "Indira Gandhi", "Sushma Swaraj"],
        hi: ["सरोजिनी नायडू", "प्रतिभा पाटिल", "इंदिरा गांधी", "सुषमा स्वराज"],
        as: ["সৰোজিনী নাইডু", "প্ৰতিভা পাটিল", "ইন্দিৰা গান্ধী", "সুষমা স্বৰাজ"]
      },
      explanation: {
        en: "Indira Gandhi became India's first woman Prime Minister in 1966.",
        hi: "इंदिरा गांधी 1966 में भारत की पहली महिला प्रधानमंत्री बनीं।",
        as: "ইন্দিৰা গান্ধী ১৯৬৬ চনত ভাৰতৰ প্ৰথম মহিলা প্ৰধানমন্ত্ৰী হৈছিল।"
      }
    }
  ],

  computer: [
    {
      difficulty: "easy",
      correct: 1,
      q: {
        en: "What does CPU stand for?",
        hi: "CPU का पूरा नाम क्या है?",
        as: "CPU-ৰ সম্পূৰ্ণ অৰ্থ কি?"
      },
      options: {
        en: ["Central Program Unit", "Central Processing Unit", "Computer Processing Utility", "Central Power Unit"],
        hi: ["सेंट्रल प्रोग्राम यूनिट", "सेंट्रल प्रोसेसिंग यूनिट", "कंप्यूटर प्रोसेसिंग यूटिलिटी", "सेंट्रल पावर यूनिट"],
        as: ["চেণ্ট্ৰেল প্ৰগ্ৰাম ইউনিট", "চেণ্ট্ৰেল প্ৰচেছিং ইউনিট", "কম্পিউটাৰ প্ৰচেছিং ইউটিলিটি", "চেণ্ট্ৰেল পাৱাৰ ইউনিট"]
      },
      explanation: {
        en: "CPU stands for Central Processing Unit.",
        hi: "CPU का अर्थ Central Processing Unit है।",
        as: "CPU-ৰ অৰ্থ হৈছে Central Processing Unit।"
      }
    },
    {
      difficulty: "easy",
      correct: 0,
      q: {
        en: "Which device is used to type text into a computer?",
        hi: "कंप्यूटर में टेक्स्ट टाइप करने के लिए किस उपकरण का उपयोग होता है?",
        as: "কম্পিউটাৰত লিখিবলৈ কোনটো যন্ত্ৰ ব্যৱহাৰ কৰা হয়?"
      },
      options: {
        en: ["Keyboard", "Monitor", "Speaker", "Printer"],
        hi: ["कीबोर्ड", "मॉनिटर", "स्पीकर", "प्रिंटर"],
        as: ["কীব'ৰ্ড", "মনিটৰ", "স্পীকাৰ", "প্ৰিণ্টাৰ"]
      },
      explanation: {
        en: "A keyboard is an input device used to enter text.",
        hi: "कीबोर्ड टेक्स्ट दर्ज करने का इनपुट उपकरण है।",
        as: "কীব'ৰ্ড হৈছে লিখনি প্ৰৱেশ কৰোৱা ইনপুট যন্ত্ৰ।"
      }
    },
    {
      difficulty: "easy",
      correct: 2,
      q: {
        en: "Which of these is an operating system?",
        hi: "इनमें से कौन सा एक ऑपरेटिंग सिस्टम है?",
        as: "তলৰ কোনটো অপাৰেটিং চিষ্টেম?"
      },
      options: {
        en: ["Google Chrome", "Microsoft Word", "Linux", "Photoshop"],
        hi: ["गूगल क्रोम", "माइक्रोसॉफ्ट वर्ड", "लिनक्स", "फोटोशॉप"],
        as: ["গুগল ক্ৰ'ম", "মাইক্ৰছফ্ট ৱৰ্ড", "লিনাক্স", "ফটোশ্বপ"]
      },
      explanation: {
        en: "Linux is an operating system.",
        hi: "लिनक्स एक ऑपरेटिंग सिस्टम है।",
        as: "লিনাক্স এটা অপাৰেটিং চিষ্টেম।"
      }
    },
    {
      difficulty: "medium",
      correct: 1,
      q: {
        en: "What does URL stand for?",
        hi: "URL का पूरा नाम क्या है?",
        as: "URL-ৰ সম্পূৰ্ণ অৰ্থ কি?"
      },
      options: {
        en: ["Universal Record Link", "Uniform Resource Locator", "United Resource Location", "Uniform Reading Language"],
        hi: ["यूनिवर्सल रिकॉर्ड लिंक", "यूनिफॉर्म रिसोर्स लोकेटर", "यूनाइटेड रिसोर्स लोकेशन", "यूनिफॉर्म रीडिंग लैंग्वेज"],
        as: ["ইউনিভাৰ্ছেল ৰেকৰ্ড লিংক", "ইউনিফৰ্ম ৰিছ'ৰ্চ লোকেটৰ", "ইউনাইটেড ৰিছ'ৰ্চ লোকেশ্বন", "ইউনিফৰ্ম ৰিডিং লেংগুৱেজ"]
      },
      explanation: {
        en: "URL means Uniform Resource Locator, the address of an online resource.",
        hi: "URL का अर्थ Uniform Resource Locator है, जो ऑनलाइन संसाधन का पता होता है।",
        as: "URL-ৰ অৰ্থ Uniform Resource Locator, অৰ্থাৎ অনলাইন সম্পদৰ ঠিকনা।"
      }
    },
    {
      difficulty: "medium",
      correct: 0,
      q: {
        en: "Which language is primarily used to structure web pages?",
        hi: "वेब पेज की संरचना बनाने के लिए मुख्य रूप से किस भाषा का उपयोग होता है?",
        as: "ৱেব পৃষ্ঠাৰ গঠন তৈয়াৰ কৰিবলৈ মূলতঃ কোনটো ভাষা ব্যৱহাৰ কৰা হয়?"
      },
      options: {
        en: ["HTML", "Python", "SQL", "C++"],
        hi: ["HTML", "Python", "SQL", "C++"],
        as: ["HTML", "Python", "SQL", "C++"]
      },
      explanation: {
        en: "HTML defines the structure and content of web pages.",
        hi: "HTML वेब पेज की संरचना और सामग्री निर्धारित करता है।",
        as: "HTML-এ ৱেব পৃষ্ঠাৰ গঠন আৰু বিষয়বস্তু নিৰ্ধাৰণ কৰে।"
      }
    },
    {
      difficulty: "medium",
      correct: 3,
      q: {
        en: "Which of these is a spreadsheet application?",
        hi: "इनमें से कौन सा स्प्रेडशीट एप्लिकेशन है?",
        as: "তলৰ কোনটো স্প্ৰেডশ্বীট এপ্লিকেশ্যন?"
      },
      options: {
        en: ["Paint", "Notepad", "PowerPoint", "Microsoft Excel"],
        hi: ["पेंट", "नोटपैड", "पावरपॉइंट", "माइक्रोसॉफ्ट एक्सेल"],
        as: ["পেইণ্ট", "নোটপেড", "পাৱাৰপইণ্ট", "মাইক্ৰছফ্ট এক্সেল"]
      },
      explanation: {
        en: "Microsoft Excel is a spreadsheet application.",
        hi: "माइक्रोसॉफ्ट एक्सेल एक स्प्रेडशीट एप्लिकेशन है।",
        as: "মাইক্ৰছফ্ট এক্সেল এটা স্প্ৰেডশ্বীট এপ্লিকেশ্যন।"
      }
    },
    {
      difficulty: "hard",
      correct: 2,
      q: {
        en: "What does HTTPS provide to a website connection?",
        hi: "HTTPS वेबसाइट कनेक्शन को क्या प्रदान करता है?",
        as: "HTTPS-এ ৱেবছাইটৰ সংযোগক কি সুবিধা দিয়ে?"
      },
      options: {
        en: ["Faster typing", "More storage", "Encrypted communication", "Free hosting"],
        hi: ["तेज़ टाइपिंग", "अधिक स्टोरेज", "एन्क्रिप्टेड संचार", "मुफ्त होस्टिंग"],
        as: ["দ্ৰুত টাইপিং", "অধিক সংৰক্ষণ", "এনক্ৰিপ্ট কৰা যোগাযোগ", "বিনামূলীয়া হ'ষ্টিং"]
      },
      explanation: {
        en: "HTTPS encrypts communication between the browser and website using TLS.",
        hi: "HTTPS TLS का उपयोग करके ब्राउज़र और वेबसाइट के बीच संचार को एन्क्रिप्ट करता है।",
        as: "HTTPS-এ TLS ব্যৱহাৰ কৰি ব্ৰাউজাৰ আৰু ৱেবছাইটৰ মাজৰ যোগাযোগ এনক্ৰিপ্ট কৰে।"
      }
    },
    {
      difficulty: "hard",
      correct: 1,
      q: {
        en: "Which number system does a computer use internally?",
        hi: "कंप्यूटर आंतरिक रूप से किस संख्या प्रणाली का उपयोग करता है?",
        as: "কম্পিউটাৰে আভ্যন্তৰীণভাৱে কোনটো সংখ্যা পদ্ধতি ব্যৱহাৰ কৰে?"
      },
      options: {
        en: ["Decimal", "Binary", "Octal", "Roman"],
        hi: ["दशमलव", "बाइनरी", "अष्टाधारी", "रोमन"],
        as: ["দশমিক", "বাইনাৰী", "অষ্টমিক", "ৰোমান"]
      },
      explanation: {
        en: "Computers represent information internally using binary digits, 0 and 1.",
        hi: "कंप्यूटर आंतरिक रूप से 0 और 1 यानी बाइनरी अंकों का उपयोग करते हैं।",
        as: "কম্পিউটাৰে আভ্যন্তৰীণভাৱে ০ আৰু ১ অৰ্থাৎ বাইনাৰী অংক ব্যৱহাৰ কৰে।"
      }
    },
    {
      difficulty: "hard",
      correct: 0,
      q: {
        en: "What does RAM stand for?",
        hi: "RAM का पूरा नाम क्या है?",
        as: "RAM-ৰ সম্পূৰ্ণ অৰ্থ কি?"
      },
      options: {
        en: ["Random Access Memory", "Read Access Machine", "Rapid Action Memory", "Remote Application Module"],
        hi: ["रैंडम एक्सेस मेमोरी", "रीड एक्सेस मशीन", "रैपिड एक्शन मेमोरी", "रिमोट एप्लिकेशन मॉड्यूल"],
        as: ["ৰেণ্ডম এক্সেছ মেমৰি", "ৰিড এক্সেছ মেচিন", "ৰেপিড একশ্যন মেমৰি", "ৰিম'ট এপ্লিকেশ্যন মডিউল"]
      },
      explanation: {
        en: "RAM stands for Random Access Memory, which temporarily stores data used by active programs.",
        hi: "RAM का अर्थ Random Access Memory है, जो सक्रिय प्रोग्रामों के डेटा को अस्थायी रूप से रखती है।",
        as: "RAM-ৰ অৰ্থ Random Access Memory, য'ত চলি থকা প্ৰগ্ৰামৰ তথ্য সাময়িকভাৱে সংৰক্ষণ হয়।"
      }
    },
    {
      difficulty: "medium",
      correct: 3,
      q: {
        en: "Which company developed the Windows operating system?",
        hi: "Windows ऑपरेटिंग सिस्टम किस कंपनी ने विकसित किया?",
        as: "Windows অপাৰেটিং চিষ্টেম কোনটো কোম্পানীয়ে নিৰ্মাণ কৰিছিল?"
      },
      options: {
        en: ["Apple", "Google", "IBM", "Microsoft"],
        hi: ["एप्पल", "गूगल", "IBM", "माइक्रोसॉफ्ट"],
        as: ["এপল", "গুগল", "IBM", "মাইক্ৰছফ্ট"]
      },
      explanation: {
        en: "Microsoft developed the Windows operating system.",
        hi: "माइक्रोसॉफ्ट ने Windows ऑपरेटिंग सिस्टम विकसित किया।",
        as: "মাইক্ৰছফ্টে Windows অপাৰেটিং চিষ্টেম নিৰ্মাণ কৰিছিল।"
      }
    }
  ]
};

// Interface translation

function translateInterface() {
  const language = currentLanguage;
  const t = translations[language];

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (t[key]) element.textContent = t[key];
  });

  $("exploreBtn").textContent = t.explore;
  $("backBtn").textContent = t.back;
  $("nextBtn").textContent = t.next;
  $("retryBtn").textContent = t.tryAgain;
  $("homeBtn").textContent = t.home;
  $("shareBtn").textContent = t.share;
}

// Language selection

languageSelect.addEventListener("change", () => {
  currentLanguage = languageSelect.value;
  translateInterface();

  if (!quizSection.classList.contains("hidden")) {
    renderQuestion();
  }

  if (!resultSection.classList.contains("hidden") && lastResult) {
    showResult(lastResult);
  }
});

// Section navigation

function showSection(section) {
  [homeSection, quizSection, resultSection].forEach(item => {
    item.classList.add("hidden");
  });

  section.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

$("exploreBtn").addEventListener("click", () => {
  document.querySelector(".welcome-section").scrollIntoView({
    behavior: "smooth"
  });
});

// Start quiz

function startQuiz(category) {
  currentCategory = category;
  currentQuestions = [...quizData[category]];
  currentQuestionIndex = 0;
  score = 0;
  answered = false;
  lastResult = null;

  showSection(quizSection);
  renderQuestion();
}

// Category selection

document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    startQuiz(card.dataset.category);
  });
});

// Render question

function renderQuestion() {
  const question = currentQuestions[currentQuestionIndex];
  const t = translations[currentLanguage];

  answered = false;

  const categoryNames = {
    general: t.general,
    science: t.science,
    history: t.history,
    computer: t.computer
  };

  $("quizCategory").textContent = categoryNames[currentCategory];

  $("questionNumber").textContent =
    `${t.question} ${currentQuestionIndex + 1} / ${currentQuestions.length}`;

  $("questionScore").textContent = `${t.score}: ${score}`;

  $("progressBar").style.width =
    `${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%`;

  $("questionText").textContent = question.q[currentLanguage];

  const difficultyNames = {
    easy: t.easy,
    medium: t.medium,
    hard: t.hard
  };

  $("difficultyLabel").textContent =
    difficultyNames[question.difficulty];

  $("optionsContainer").innerHTML = "";

  $("explanationBox").classList.add("hidden");

  $("nextBtn").disabled = true;

  question.options[currentLanguage].forEach((option, index) => {
    const button = document.createElement("button");

    button.className = "option-btn";

    const letter = document.createElement("span");
    letter.className = "option-letter";
    letter.textContent = String.fromCharCode(65 + index);

    const text = document.createElement("span");
    text.textContent = option;

    button.append(letter, text);

    button.addEventListener("click", () => {
      selectAnswer(index);
    });

    $("optionsContainer").appendChild(button);
  });

  $("nextBtn").textContent =
    currentQuestionIndex === currentQuestions.length - 1
      ? t.finish
      : t.next;
}

// Answer selection

function selectAnswer(selectedIndex) {
  if (answered) return;

  answered = true;

  const question = currentQuestions[currentQuestionIndex];
  const buttons = document.querySelectorAll(".option-btn");
  const t = translations[currentLanguage];

  const isCorrect = selectedIndex === question.correct;

  if (isCorrect) {
    score++;
  }

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === question.correct) {
      button.classList.add("correct");
    }

    if (index === selectedIndex && !isCorrect) {
      button.classList.add("wrong");
    }
  });

  $("answerFeedback").textContent =
    isCorrect ? t.correct : t.wrong;

  $("explanationText").textContent =
    `${t.explanation} ${question.explanation[currentLanguage]}`;

  $("explanationBox").classList.remove("hidden");

  $("questionScore").textContent = `${t.score}: ${score}`;

  $("nextBtn").disabled = false;
}

// Next question

$("nextBtn").addEventListener("click", () => {
  if (!answered) return;

  if (currentQuestionIndex < currentQuestions.length - 1) {
    currentQuestionIndex++;
    renderQuestion();
  } else {
    lastResult = {
      score,
      total: currentQuestions.length,
      category: currentCategory
    };

    showResult(lastResult);
  }
});

// Display result

function showResult(result) {
  const t = translations[currentLanguage];

  const percentage = Math.round(
    (result.score / result.total) * 100
  );

  const incorrect = result.total - result.score;

  $("finalPercentage").textContent = `${percentage}%`;
  $("correctAnswers").textContent = result.score;
  $("incorrectAnswers").textContent = incorrect;
  $("totalQuestions").textContent = result.total;

  let message;

  if (percentage >= 90) {
    message = t.excellent;
  } else if (percentage >= 70) {
    message = t.good;
  } else if (percentage >= 40) {
    message = t.average;
  } else {
    message = t.practice;
  }

  $("resultMessage").textContent = message;

  $("shareStatus").textContent = "";

  showSection(resultSection);
}

// Retry

$("retryBtn").addEventListener("click", () => {
  startQuiz(currentCategory);
});

// Home

$("homeBtn").addEventListener("click", () => {
  showSection(homeSection);
});

// Back button

$("backBtn").addEventListener("click", () => {
  if (confirm(
    currentLanguage === "hi"
      ? "क्या आप क्विज़ छोड़ना चाहते हैं?"
      : currentLanguage === "as"
        ? "আপুনি কুইজটো এৰিব বিচাৰে নেকি?"
        : "Do you want to leave this quiz?"
  )) {
    showSection(homeSection);
  }
});

// Share result

$("shareBtn").addEventListener("click", async () => {
  if (!lastResult) return;

  const t = translations[currentLanguage];

  const percentage = Math.round(
    (lastResult.score / lastResult.total) * 100
  );

  const categoryNames = {
    general: t.general,
    science: t.science,
    history: t.history,
    computer: t.computer
  };

  const shareText =
    `${t.shareText} ${lastResult.score}/${lastResult.total} (${percentage}%) ` +
    `${t.inQuiz}\n` +
    `${categoryNames[lastResult.category]}\n` +
    window.location.href;

  try {
    if (navigator.share) {
      await navigator.share({
        title: "Multilingual Quiz & Learning Hub",
        text: shareText
      });

      $("shareStatus").textContent = t.shareSuccess;
    } else {
      await navigator.clipboard.writeText(shareText);
      $("shareStatus").textContent = t.shareCopied;
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      $("shareStatus").textContent = t.shareCopied;
    }
  }
});

// Initial page setup

translateInterface();
showSection(homeSection);
