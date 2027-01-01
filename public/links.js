// Edit this file only. Put your links between the quotes, then upload the site again.
// Text with hi and en shows in Hindi or English, depending on the language button.
// While draft is true, items without a link show "link pending". Set it to false before you go live: those items are then hidden.
const SITE = {
  draft: false,
  startLanguage: "en",                  // "en" or "hi". A link ending in ?lang=hi always opens in Hindi.
  name: { hi: "शर्मा जी की सेहत", en: "Sharma Ji Ki Sehat" },
  email: "",
  social: { Instagram: "https://www.instagram.com/sharma_ji_ki_sehat", YouTube: "https://www.youtube.com/@sharmajikisehat", WhatsApp: "https://whatsapp.com/channel/0029VbEenVMC1FuCMnKflW0p", Facebook: "" },

  // reel: the Instagram link, for example "https://www.instagram.com/reel/ABC123/"
  // youtube: the Shorts link. The video plays inside the page. If both are filled in, YouTube is used.
  // date (optional): add date: "2027-01-10" to a video that is not public yet. Its watch button then appears after that day.
  videos: [
    { img: "vegnonveg", reel: "", youtube: "https://youtube.com/shorts/MxSFK9-G2tA",
      title: { hi: "वेज या नॉन-वेज: कैंसर किससे होता है?", en: "Veg or non-veg: which one causes cancer?" },
      fact: { hi: "18 लाख लोगों की स्टडी: शाकाहारियों में 5 कैंसर का खतरा कम दिखा, पर खाने की नली के एक कैंसर का करीब दोगुना।", en: "A study of 1.8 million people: vegetarians had a lower risk of 5 cancers, but about double the risk of one type of food pipe cancer." } },
    { img: "stress", reel: "", youtube: "https://youtube.com/shorts/_AEQzzjqp5A",
      title: { hi: "क्या टेंशन से कैंसर होता है?", en: "Does stress cause cancer?" },
      fact: { hi: "टेंशन सीधे कैंसर करता है, इसका पक्का सबूत नहीं है। तंबाकू दुनिया के करीब 15% नए कैंसर से जुड़ा है।", en: "There is no firm proof that stress directly causes cancer. Tobacco is linked to about 15% of new cancers worldwide." } },
    { img: "belly", reel: "", youtube: "https://youtube.com/shorts/YgAQE7wqiYY",
      title: { hi: "रोज़ 100 क्रंचेज़, फिर भी पेट कम क्यों नहीं होता?", en: "100 crunches a day, so why is the belly still there?" },
      fact: { hi: "13 स्टडी में, जिस हिस्से की कसरत की, वहाँ का फैट अलग से कम नहीं हुआ।", en: "Across 13 studies, exercising one body part did not burn extra fat from that part." } },
    { img: "protein", reel: "", youtube: "https://youtube.com/shorts/XDGnKBaJ3go",
      title: { hi: "दाल, पनीर या सोया: किस प्रोटीन का माइलेज सबसे ज़्यादा?", en: "Dal, paneer or soya: which protein gives the best mileage?" },
      fact: { hi: "70 ग्राम प्रोटीन के लिए सोया चंक्स में करीब 465 कैलोरी लगती हैं, राजमा में करीब 1,050।", en: "Getting 70 g of protein takes about 465 calories of soya chunks, or about 1,050 of rajma." } },
    { img: "soya", reel: "", youtube: "https://youtube.com/shorts/nYK1N-QbS7w",
      title: { hi: "सोयाबीन खाने से मर्दानगी जाती है?", en: "Does soya make men less manly?" },
      fact: { hi: "41 स्टडी जोड़कर देखी गईं। टेस्टोस्टेरोन पर असर नहीं दिखा।", en: "Researchers pooled 41 studies and saw no effect on testosterone." } },
    { img: "cancer", reel: "", youtube: "https://youtube.com/shorts/tEwVBQq5bkk",
      title: { hi: "99% सही कैंसर टेस्ट, फिर भी 100 लोग गलत पॉज़िटिव?", en: "A 99% accurate cancer test, yet 100 false alarms?" },
      fact: { hi: "उदाहरण: 10,000 लोगों में 110 की रिपोर्ट पॉज़िटिव, पर कैंसर सिर्फ 10 को।", en: "Example: of 10,000 people, 110 test positive, but only 10 have cancer." } },
    { img: "makhana", reel: "", youtube: "https://youtube.com/shorts/CsRgyAtbAWI",
      title: { hi: "मखाना vs पॉपकॉर्न: असली सुपरफूड कौन?", en: "Makhana vs popcorn: which is the real superfood?" },
      fact: { hi: "100 ग्राम में मैग्नीशियम: मखाना करीब 14 mg, पॉपकॉर्न करीब 144 mg।", en: "Magnesium in 100 g: about 14 mg in makhana, about 144 mg in popcorn." } },
    { img: "labels", reel: "", youtube: "https://youtube.com/shorts/ptgf978_e0o",
      title: { hi: "A2 घी 3 गुना महंगा क्यों?", en: "Why does A2 ghee cost three times more?" },
      fact: { hi: "घी लगभग पूरा फैट है। जिस प्रोटीन के नाम पर लेबल है, वो उसमें ना के बराबर है।", en: "Ghee is almost pure fat. It has next to none of the protein the label is about." } },
    { img: "height", reel: "", youtube: "https://youtube.com/shorts/1O_M2Yg0ukY",
      title: { hi: "बच्चे की हाइट सिर्फ जीन्स से तय होती है?", en: "Do genes alone decide a child's height?" },
      fact: { hi: "जीन्स की बात सही है, पर अधूरी। पोषण और बीमारी का भी असर पड़ता है।", en: "Genes matter, but they are not the whole story. Nutrition and illness count too." } }
  ],

  // The paid guide: put its Topmate (or other shop) page in link. Never put the paid PDF itself in this folder.
  guides: [
    { link: "https://topmate.io/sharma_ji_ki_sehat/2497676", price: "₹199",
      title: { hi: "7 दिन की वेज प्रोटीन थाली", en: "7 days of veg protein thalis" },
      text: { hi: "घर के खाने से सात दिन का प्लान, खरीदारी की लिस्ट और हर थाली की कैलोरी के साथ। हिंदी और अंग्रेज़ी, दोनों में।", en: "A seven-day plan built on home food, with a shopping list and the calories in each thali. In Hindi and English." },
      button: { hi: "गाइड खरीदिए", en: "Buy the guide" } },
    { link: "https://whatsapp.com/channel/0029VbEenVMC1FuCMnKflW0p", price: { hi: "₹99, जल्द आ रहा है", en: "₹99, coming soon" },
      title: { hi: "लेबल पर हेल्दी लिखा है। ज़्यादा पैसे दें?", en: "Label says healthy. Should you pay extra?" },
      text: { hi: "A2 घी से डिटॉक्स चाय तक, 12 दावों की जाँच। हर दावे का नियम, रिसर्च और सस्ता विकल्प, 33 स्रोतों के साथ। हिंदी और अंग्रेज़ी, दोनों में।", en: "12 claims checked, from A2 ghee to detox tea. Each has the rule, the research and a cheaper choice, with 33 sources. In Hindi and English." },
      button: { hi: "WhatsApp चैनल से जुड़िए", en: "Follow on WhatsApp" } },
    { link: "sharma-ji-protein-sheet.pdf", price: { hi: "फ्री", en: "Free" },
      title: { hi: "शर्मा जी की प्रोटीन पर्ची", en: "Sharma ji's protein sheet" },
      text: { hi: "2 पेज हिंदी में, 2 अंग्रेज़ी में। रोज़ की चीज़ों में कितना प्रोटीन और कितनी कैलोरी, एक नज़र में।", en: "2 pages in English and 2 in Hindi. The protein and calories in everyday foods, at a glance." },
      button: { hi: "फ्री गाइड लीजिए", en: "Get the free guide" } }
  ],

  // Affiliate links. List only things you have used yourself.
  picks: [
    { link: "https://link.amazon/B0iUcJ7wB", title: { hi: "रसोई का तराज़ू", en: "Kitchen scale" }, why: { hi: "सूखे और भीगे सोया चंक्स का फर्क नापने के लिए।", en: "To see the difference between dry and soaked soya chunks." } },
    { link: "https://link.amazon/B0bPLibYO", title: { hi: "तेल नापने वाली बोतल", en: "Oil measuring bottle" }, why: { hi: "तड़के का तेल सबसे जल्दी कैलोरी बढ़ाता है।", en: "Tadka oil is the quickest way to add calories." } },
    { link: "https://link.amazon/B07Djyu3n", title: { hi: "सोया चंक्स", en: "Soya chunks" }, why: { hi: "कम कैलोरी में ज़्यादा वेज प्रोटीन।", en: "More veg protein for fewer calories." } },
    { link: "https://link.amazon/B0c0waZMf", title: { hi: "पॉपकॉर्न के सादे दाने", en: "Plain popcorn kernels" }, why: { hi: "घर पर बनाइए, नमक और मक्खन आपके हाथ में।", en: "Pop them at home, so you control the salt and butter." } }
  ]
};
