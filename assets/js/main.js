/* =========================================================
   Pandith NS Rao Guruji: site script
   1. Language switch (English / Kannada / Telugu)
   2. Mobile menu
   3. Scroll reveal animation
   4. Gallery photo viewer
   5. Enquiry form -> opens WhatsApp (nothing stored on the server)
   No third-party scripts, no cookies, no tracking.
   ========================================================= */
(function () {
  "use strict";
  // Security: if another website tries to show this site inside a frame (clickjacking),
  // break out of it. (GitHub Pages can not send the X-Frame-Options header, so we do it here.)
  if (window.top !== window.self) {
    try { window.top.location = window.self.location.href; } catch (e) { document.body.innerHTML = ""; }
  }
  document.documentElement.classList.remove("no-js");

  // Problems strip: repeat the words once so the scrolling loop has no gap.
  var track = document.querySelector(".marquee-track");
  if (track) track.innerHTML += track.innerHTML;

  /* ---------- 1. Translations ----------
     English text lives in the HTML. Kannada and Telugu are here.
     Every key matches a data-i18n="key" attribute in index.html. */
  var T = {
    kn: {
      navProblems: "ಸಮಸ್ಯೆಗಳು", p11: "ಸಂತಾನ ಸಮಸ್ಯೆ",
      prEyebrow: "ಗುರೂಜಿ ಪರಿಹರಿಸುವ ಸಮಸ್ಯೆಗಳು", prTitle: "ನಿಮ್ಮನ್ನು ಯಾವ ಸಮಸ್ಯೆ ಕಾಡುತ್ತಿದೆ?", prLead: "ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ಒತ್ತಿ ಗುರೂಜಿಗೆ WhatsApp ನಲ್ಲಿ ಕಳುಹಿಸಿ. ಪ್ರತಿ ವಿಷಯ ಗೌಪ್ಯವಾಗಿರುತ್ತದೆ.", prAsk: "ಗುರೂಜಿಯನ್ನು ಕೇಳಿ",
      pr1t: "ಪ್ರೀತಿ ಸಮಸ್ಯೆ", pr1d: "ತಪ್ಪು ತಿಳುವಳಿಕೆ, ದೂರವಾಗುವಿಕೆ, ಮನೆಯವರ ಒಪ್ಪಿಗೆ.",
      pr2t: "ಮದುವೆ ವಿಳಂಬ", pr2d: "ಮದುವೆ ತಡವಾಗುವುದು, ಜಾತಕ ಹೊಂದಾಣಿಕೆ, ಕುಜ ದೋಷ.",
      pr3t: "ಗಂಡ–ಹೆಂಡತಿ ಜಗಳ", pr3d: "ಆಗಾಗ ಜಗಳ, ದೂರ, ದಾಂಪತ್ಯದಲ್ಲಿ ನೆಮ್ಮದಿ ಇಲ್ಲದಿರುವುದು.",
      pr4t: "ಕುಟುಂಬ ಸಮಸ್ಯೆ", pr4d: "ಮನೆಯಲ್ಲಿ ಜಗಳ, ಹಿರಿಯರು, ಮಕ್ಕಳು, ಆಸ್ತಿ ವಿಷಯಗಳು.",
      pr5t: "ಉದ್ಯೋಗ ಸಮಸ್ಯೆ", pr5d: "ಕೆಲಸ ಸಿಗದಿರುವುದು, ಬಡ್ತಿ, ವರ್ಗಾವಣೆ, ಕೆಲಸದ ಒತ್ತಡ.",
      pr6t: "ವ್ಯಾಪಾರ ನಷ್ಟ", pr6d: "ನಷ್ಟ, ಮಾರಾಟ ಕುಸಿತ, ಆರಂಭಿಸಲು ಸರಿಯಾದ ಸಮಯ.",
      pr7t: "ಹಣ ಮತ್ತು ಸಾಲ", pr7d: "ಹಣ ಉಳಿಯದಿರುವುದು, ಸಾಲ, ಹಣಕಾಸಿನ ಒತ್ತಡ.",
      pr8t: "ಸಂತಾನ ಸಮಸ್ಯೆ", pr8d: "ಸಂತಾನ ವಿಳಂಬಕ್ಕೆ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಪರಿಹಾರ.",
      pr9t: "ಆರೋಗ್ಯ ಚಿಂತೆ", pr9d: "ಮನೆಯಲ್ಲಿ ಪದೇ ಪದೇ ಅನಾರೋಗ್ಯ: ವೈದ್ಯರ ಚಿಕಿತ್ಸೆಯ ಜೊತೆಗೆ ಪರಿಹಾರ.",      brandSub: "ಜ್ಯೋತಿಷ್ಯ · ವಾಸ್ತು · ಪೂಜೆ",
      navAbout: "ಗುರೂಜಿ ಬಗ್ಗೆ", navServices: "ಸೇವೆಗಳು", navProcess: "ಹೇಗೆ", navGallery: "ಗ್ಯಾಲರಿ", navContact: "ಸಂಪರ್ಕ",
      callNow: "ಈಗಲೇ ಕರೆ ಮಾಡಿ",
      navRashi: "ರಾಶಿ",
      heroEyebrow: "ವೈದಿಕ ಜ್ಯೋತಿಷ್ಯ · ರಾಯಚೂರು, ಕರ್ನಾಟಕ",
      heroPre: "ಪಂಡಿತ್",
      heroMain: "ಎನ್.ಎಸ್. ರಾವ್ ಗುರೂಜಿ",
      heroTag: "ಭಕ್ತಿಯಿಂದ ಜಾತಕ ಪರಿಶೀಲನೆ, ಜೀವನಕ್ಕೆ ಸ್ಪಷ್ಟ ದಾರಿ.",
      heroLead: "ಮದುವೆ, ಪ್ರೀತಿ, ಕುಟುಂಬ, ಉದ್ಯೋಗ, ವ್ಯಾಪಾರ, ಆರೋಗ್ಯ ಅಥವಾ ಹಣದ ಚಿಂತೆ: ಗುರೂಜಿ ನಿಮ್ಮ ಜಾತಕವನ್ನು ಸ್ವತಃ ಪರಿಶೀಲಿಸಿ ಸಾಂಪ್ರದಾಯಿಕ ಪರಿಹಾರ ಮಾರ್ಗವನ್ನು ತೋರಿಸುತ್ತಾರೆ.",
      waBtn: "ಗುರೂಜಿಗೆ WhatsApp ಮಾಡಿ",
      trust1: "ಗುರೂಜಿಯಿಂದಲೇ ಜಾತಕ ಪರಿಶೀಲನೆ", trust2: "100% ಗೌಪ್ಯ", trust3: "ಸರ್ಕಾರಿ MSME (ಉದ್ಯಮ್) ನೋಂದಣಿ",
      plate: "ವೈದಿಕ ಜ್ಯೋತಿಷಿ ಮತ್ತು ವಾಸ್ತು ಸಲಹೆಗಾರರು",
      pil1t: "ಜ್ಯೋತಿಷ್ಯ", pil1d: "ಜಾತಕ ಮತ್ತು ದಶೆ", pil2t: "ವಾಸ್ತು", pil2d: "ಮನೆ ಮತ್ತು ವ್ಯಾಪಾರ", pil3t: "ಪೂಜೆ", pil3d: "ಹೋಮ ಮತ್ತು ಶಾಂತಿ",
      rashiEyebrow: "ನಿಮ್ಮ ರಾಶಿ", rashiTitle: "ನಿಮ್ಮ ರಾಶಿ ಆಯ್ಕೆಮಾಡಿ, ಗುರೂಜಿಯನ್ನು ಕೇಳಿ", rashiLead: "ನಿಮ್ಮ ಚಂದ್ರ ರಾಶಿಯನ್ನು ಒತ್ತಿ, ಗುರೂಜಿಗೆ WhatsApp ಸಂದೇಶ ಕಳುಹಿಸಿ.",
      r1: "ಮೇಷ", r2: "ವೃಷಭ", r3: "ಮಿಥುನ", r4: "ಕರ್ಕಾಟಕ", r5: "ಸಿಂಹ", r6: "ಕನ್ಯಾ", r7: "ತುಲಾ", r8: "ವೃಶ್ಚಿಕ", r9: "ಧನು", r10: "ಮಕರ", r11: "ಕುಂಭ", r12: "ಮೀನ",
      shlokaTr: "ಎಲ್ಲರೂ ಸುಖವಾಗಿರಲಿ, ಎಲ್ಲರೂ ರೋಗರಹಿತರಾಗಿರಲಿ.",
      p1: "ಮದುವೆ ವಿಳಂಬ", p2: "ಪ್ರೀತಿ ಸಮಸ್ಯೆ", p3: "ಗಂಡ–ಹೆಂಡತಿ ಜಗಳ", p4: "ಕುಟುಂಬ ಸಮಸ್ಯೆ", p5: "ಉದ್ಯೋಗ", p6: "ವ್ಯಾಪಾರ ನಷ್ಟ", p7: "ಹಣಕಾಸಿನ ತೊಂದರೆ", p8: "ಆರೋಗ್ಯ ಚಿಂತೆ", p9: "ವಿದ್ಯಾಭ್ಯಾಸ", p10: "ಆಸ್ತಿ ಮತ್ತು ವಾಸ್ತು",
      aboutCap: "ಸಮಾಲೋಚನಾ ಕೇಂದ್ರ, ರಾಯಚೂರು",
      aboutEyebrow: "ಗುರೂಜಿ ಬಗ್ಗೆ",
      aboutTitle: "ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ನಂಬಿಕೆಯ ಮಾರ್ಗದರ್ಶಕರು",
      aboutP1: "ಪಂಡಿತ್ ಎನ್.ಎಸ್. ರಾವ್ ಗುರೂಜಿ ಕರ್ನಾಟಕದ ರಾಯಚೂರಿನ ವೈದಿಕ ಜ್ಯೋತಿಷಿ. ಪ್ರತಿ ಜಾತಕವನ್ನು ಅವರೇ ಓದುತ್ತಾರೆ, ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ತಾಳ್ಮೆಯಿಂದ ಕೇಳುತ್ತಾರೆ, ಕಾರಣ ಮತ್ತು ಪರಿಹಾರವನ್ನು ಸರಳವಾಗಿ ವಿವರಿಸುತ್ತಾರೆ.",
      aboutP2: "ಪರಿಹಾರಗಳು ಸಾಂಪ್ರದಾಯಿಕ ವೈದಿಕ ವಿಧಾನದಲ್ಲಿ: ಮಂತ್ರ, ಪೂಜೆ, ಹೋಮ, ದೋಷ ಶಾಂತಿ ಮತ್ತು ದಿನನಿತ್ಯದ ಜೀವನಕ್ಕೆ ಪ್ರಾಯೋಗಿಕ ಸಲಹೆ. ಪ್ರತಿ ಸಮಾಲೋಚನೆ ಸಂಪೂರ್ಣ ಗೌಪ್ಯ.",
      udyamTitle: "MSME (ಉದ್ಯಮ್) ನೋಂದಾಯಿತ ಸಂಸ್ಥೆ", udyamSub: "MSME ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ",
      servEyebrow: "ಸೇವೆಗಳು", servTitle: "ಗುರೂಜಿ ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತಾರೆ", servLead: "ಪ್ರತಿ ಸೇವೆ ನಿಮ್ಮ ಜನ್ಮ ಜಾತಕದ ಎಚ್ಚರಿಕೆಯ ಪರಿಶೀಲನೆಯಿಂದ ಆರಂಭ.",
      s1t: "ಜಾತಕ ಫಲ", s1d: "ಜನ್ಮ ಕುಂಡಲಿಯ ವಿವರವಾದ ವಿಶ್ಲೇಷಣೆ: ಗ್ರಹಗಳು, ದಶೆ ಮತ್ತು ಮುಖ್ಯ ನಿರ್ಧಾರಗಳಿಗೆ ಸರಿಯಾದ ಸಮಯ.",
      s2t: "ಮದುವೆ ಮತ್ತು ಜಾತಕ ಹೊಂದಾಣಿಕೆ", s2d: "ಕುಂಡಲಿ ಹೊಂದಾಣಿಕೆ, ಮದುವೆ ವಿಳಂಬ, ಕುಜ ದೋಷ ಮತ್ತು ಸುಖ ದಾಂಪತ್ಯಕ್ಕೆ ಮಾರ್ಗದರ್ಶನ.",
      s3t: "ಪ್ರೀತಿ ಮತ್ತು ಸಂಬಂಧಗಳು", s3d: "ತಪ್ಪು ತಿಳುವಳಿಕೆ, ದೂರವಾಗುವಿಕೆ, ಮನೆಯವರ ಒಪ್ಪಿಗೆ: ಶಾಂತ, ಪ್ರಾಯೋಗಿಕ ಮಾರ್ಗದರ್ಶನ.",
      s4t: "ಕುಟುಂಬ ಸಮಸ್ಯೆಗಳು", s4d: "ಗಂಡ–ಹೆಂಡತಿ ಜಗಳ, ಮಕ್ಕಳು, ಹಿರಿಯರು ಮತ್ತು ಮನೆಯ ನೆಮ್ಮದಿ.",
      s5t: "ಉದ್ಯೋಗ ಮತ್ತು ವ್ಯಾಪಾರ", s5d: "ಕೆಲಸ, ಬಡ್ತಿ, ವ್ಯಾಪಾರ ಬೆಳವಣಿಗೆ, ನಷ್ಟ, ಸಾಲ ಮತ್ತು ಆರಂಭಿಸಲು ಸರಿಯಾದ ಸಮಯ.",
      s6t: "ವಾಸ್ತು ಸಲಹೆ", s6d: "ಮನೆ, ಅಂಗಡಿ, ಕಚೇರಿ ಮತ್ತು ನಿವೇಶನದ ವಾಸ್ತು, ಸಾಧ್ಯವಾದಲ್ಲಿ ಸರಳ ತಿದ್ದುಪಡಿಗಳೊಂದಿಗೆ.",
      s7t: "ಪೂಜೆ ಮತ್ತು ಹೋಮ", s7d: "ನವಗ್ರಹ ಶಾಂತಿ, ದೋಷ ನಿವಾರಣೆ, ರಾಹು–ಕೇತು, ಶನಿ ಮತ್ತು ವಿಶೇಷ ಹೋಮಗಳು ವೈದಿಕ ವಿಧಾನದಲ್ಲಿ.",
      s8t: "ರತ್ನ ಮತ್ತು ಮುಹೂರ್ತ", s8d: "ನಿಮ್ಮ ಜಾತಕಕ್ಕೆ ಸರಿಯಾದ ರತ್ನ, ಮದುವೆ, ಗೃಹಪ್ರವೇಶ ಮತ್ತು ವ್ಯಾಪಾರಕ್ಕೆ ಶುಭ ಮುಹೂರ್ತ.",
      procEyebrow: "ಹೇಗೆ", procTitle: "ಮೂರು ಸರಳ ಹಂತಗಳು",
      st1t: "ಕರೆ ಅಥವಾ WhatsApp", st1d: "ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ಸಮಸ್ಯೆ ತಿಳಿಸಿ. ನಿಮ್ಮ ವಿವರಗಳು ಗೌಪ್ಯ.",
      st2t: "ಜನ್ಮ ವಿವರ ಕಳುಹಿಸಿ", st2d: "ಹುಟ್ಟಿದ ದಿನಾಂಕ, ಸಮಯ ಮತ್ತು ಸ್ಥಳ, ಗುರೂಜಿ ನಿಮ್ಮ ಜಾತಕ ಸಿದ್ಧಪಡಿಸಲು.",
      st3t: "ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ", st3d: "ಗುರೂಜಿ ಕಾರಣ ಮತ್ತು ಪರಿಹಾರವನ್ನು ನೇರವಾಗಿ ಅಥವಾ ಫೋನ್‌ನಲ್ಲಿ ವಿವರಿಸುತ್ತಾರೆ.",
      galEyebrow: "ಗ್ಯಾಲರಿ", galTitle: "ಗುರೂಜಿಯ ಪೂಜಾ ಮತ್ತು ಸಮಾಲೋಚನಾ ಕೇಂದ್ರ",
      ctaTitle: "ನಿಮ್ಮ ಚಿಂತೆಗಳನ್ನು ಒಬ್ಬರೇ ಹೊರಬೇಡಿ", ctaText: "ಇಂದೇ ಗುರೂಜಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ. ಒಂದು ಕರೆ ನಿಮಗೆ ದಾರಿ ತೋರಿಸಬಹುದು.",
      conEyebrow: "ಸಂಪರ್ಕ", conTitle: "ನಿಮ್ಮ ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ", conPhone: "ಫೋನ್ / WhatsApp", conEmail: "ಇಮೇಲ್", conAddr: "ವಿಳಾಸ",
      formTitle: "ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು WhatsApp ನಲ್ಲಿ ಕಳುಹಿಸಿ", formNote: "ನಿಮ್ಮ ಸಂದೇಶ ನೇರವಾಗಿ ಗುರೂಜಿಯ WhatsApp ಗೆ ಹೋಗುತ್ತದೆ. ಈ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಏನೂ ಸಂಗ್ರಹವಾಗುವುದಿಲ್ಲ.",
      fName: "ನಿಮ್ಮ ಹೆಸರು", fPhone: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ", fTopic: "ಸಮಸ್ಯೆ", fMsg: "ಸಂದೇಶ (ಐಚ್ಛಿಕ)", fSend: "WhatsApp ನಲ್ಲಿ ಕಳುಹಿಸಿ", fErr: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ಸರಿಯಾದ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.",
      o1: "ಮದುವೆ", o2: "ಪ್ರೀತಿ", o3: "ಕುಟುಂಬ", o4: "ಉದ್ಯೋಗ / ವ್ಯಾಪಾರ", o5: "ಆರೋಗ್ಯ", o6: "ವಾಸ್ತು", o7: "ಜಾತಕ", o8: "ಇತರೆ",
      privacy: "ಗೌಪ್ಯತೆ ಮತ್ತು ಹಕ್ಕು ನಿರಾಕರಣೆ",
      disclaimer: "ಜ್ಯೋತಿಷ್ಯ ಒಂದು ಸಾಂಪ್ರದಾಯಿಕ ನಂಬಿಕೆ ವ್ಯವಸ್ಥೆ. ಮಾರ್ಗದರ್ಶನವನ್ನು ಸದುದ್ದೇಶದಿಂದ ನೀಡಲಾಗುತ್ತದೆ; ಇದು ವೈದ್ಯಕೀಯ, ಕಾನೂನು ಅಥವಾ ಹಣಕಾಸು ಸಲಹೆಗೆ ಬದಲಿಯಲ್ಲ."
    },
    te: {
      navProblems: "సమస్యలు", p11: "సంతాన సమస్యలు",
      prEyebrow: "గురూజీ పరిష్కరించే సమస్యలు", prTitle: "మిమ్మల్ని ఏ సమస్య బాధపెడుతోంది?", prLead: "మీ సమస్యను నొక్కి గురూజీకి WhatsApp లో పంపండి. ప్రతి విషయం గోప్యంగా ఉంటుంది.", prAsk: "గురూజీని అడగండి",
      pr1t: "ప్రేమ సమస్యలు", pr1d: "అపార్థాలు, విడిపోవడం, ఇంట్లో వాళ్ళను ఒప్పించడం.",
      pr2t: "పెళ్లి ఆలస్యం", pr2d: "పెళ్లి ఆలస్యం, జాతక పొంతన, కుజ దోషం.",
      pr3t: "భార్యాభర్తల గొడవలు", pr3d: "తరచూ గొడవలు, దూరం, దాంపత్యంలో శాంతి లేకపోవడం.",
      pr4t: "కుటుంబ సమస్యలు", pr4d: "ఇంట్లో గొడవలు, పెద్దలు, పిల్లలు, ఆస్తి విషయాలు.",
      pr5t: "ఉద్యోగ సమస్యలు", pr5d: "ఉద్యోగం రాకపోవడం, ప్రమోషన్, ట్రాన్స్‌ఫర్, పనిలో ఒత్తిడి.",
      pr6t: "వ్యాపార నష్టం", pr6d: "నష్టాలు, అమ్మకాలు తగ్గడం, మొదలుపెట్టడానికి సరైన సమయం.",
      pr7t: "డబ్బు & అప్పులు", pr7d: "డబ్బు నిలవకపోవడం, అప్పులు, ఆర్థిక ఒత్తిడి.",
      pr8t: "సంతాన సమస్యలు", pr8d: "సంతానం ఆలస్యానికి మార్గదర్శనం మరియు పరిహారాలు.",
      pr9t: "ఆరోగ్య చింతలు", pr9d: "ఇంట్లో తరచూ అనారోగ్యం: డాక్టర్ చికిత్సతో పాటు పరిహారాలు.",      brandSub: "జ్యోతిష్యం · వాస్తు · పూజ",
      navAbout: "గురూజీ గురించి", navServices: "సేవలు", navProcess: "ఎలా", navGallery: "గ్యాలరీ", navContact: "సంప్రదించండి",
      callNow: "ఇప్పుడే కాల్ చేయండి",
      navRashi: "రాశి",
      heroEyebrow: "వైదిక జ్యోతిష్యం · రాయచూర్, కర్ణాటక",
      heroPre: "పండిత్",
      heroMain: "ఎన్.ఎస్. రావు గురూజీ",
      heroTag: "భక్తితో జాతక పరిశీలన, జీవితానికి స్పష్టమైన దారి.",
      heroLead: "పెళ్లి, ప్రేమ, కుటుంబం, ఉద్యోగం, వ్యాపారం, ఆరోగ్యం లేదా డబ్బు సమస్యలు: గురూజీ మీ జాతకాన్ని స్వయంగా పరిశీలించి, సంప్రదాయ పరిహార మార్గం చూపిస్తారు.",
      waBtn: "గురూజీకి WhatsApp చేయండి",
      trust1: "గురూజీయే స్వయంగా జాతకం చూస్తారు", trust2: "100% గోప్యం", trust3: "ప్రభుత్వ MSME (ఉద్యమ్) నమోదు",
      plate: "వైదిక జ్యోతిష్కులు & వాస్తు సలహాదారులు",
      pil1t: "జ్యోతిష్యం", pil1d: "జాతకం & దశ", pil2t: "వాస్తు", pil2d: "ఇల్లు & వ్యాపారం", pil3t: "పూజ", pil3d: "హోమం & శాంతి",
      rashiEyebrow: "మీ రాశి", rashiTitle: "మీ రాశి ఎంచుకోండి, గురూజీని అడగండి", rashiLead: "మీ చంద్ర రాశిని నొక్కి గురూజీకి WhatsApp సందేశం పంపండి.",
      r1: "మేషం", r2: "వృషభం", r3: "మిథునం", r4: "కర్కాటకం", r5: "సింహం", r6: "కన్య", r7: "తుల", r8: "వృశ్చికం", r9: "ధనుస్సు", r10: "మకరం", r11: "కుంభం", r12: "మీనం",
      shlokaTr: "అందరూ సుఖంగా ఉండాలి, అందరూ ఆరోగ్యంగా ఉండాలి.",
      p1: "పెళ్లి ఆలస్యం", p2: "ప్రేమ సమస్యలు", p3: "భార్యాభర్తల గొడవలు", p4: "కుటుంబ సమస్యలు", p5: "ఉద్యోగం", p6: "వ్యాపార నష్టం", p7: "డబ్బు సమస్యలు", p8: "ఆరోగ్య చింతలు", p9: "చదువు", p10: "ఆస్తి & వాస్తు",
      aboutCap: "సంప్రదింపు కేంద్రం, రాయచూర్",
      aboutEyebrow: "గురూజీ గురించి",
      aboutTitle: "మీ కుటుంబానికి నమ్మకమైన మార్గదర్శి",
      aboutP1: "పండిత్ ఎన్.ఎస్. రావు గురూజీ కర్ణాటకలోని రాయచూర్‌కు చెందిన వైదిక జ్యోతిష్కులు. ప్రతి జాతకాన్ని ఆయనే చదువుతారు, మీ సమస్యను ఓపికగా వింటారు, కారణం మరియు పరిహారాన్ని సులభమైన మాటల్లో చెబుతారు.",
      aboutP2: "పరిహారాలు సంప్రదాయ వైదిక పద్ధతిలో: మంత్రం, పూజ, హోమం, దోష శాంతి మరియు రోజువారీ జీవితానికి ఆచరణాత్మక సలహా. ప్రతి సంప్రదింపు పూర్తిగా గోప్యం.",
      udyamTitle: "MSME (ఉద్యమ్) నమోదిత సంస్థ", udyamSub: "MSME మంత్రిత్వ శాఖ, భారత ప్రభుత్వం",
      servEyebrow: "సేవలు", servTitle: "గురూజీ మీకు ఎలా సహాయం చేస్తారు", servLead: "ప్రతి సేవ మీ జన్మ జాతకాన్ని జాగ్రత్తగా చదవడంతో మొదలవుతుంది.",
      s1t: "జాతక ఫలితాలు", s1d: "జన్మ కుండలి వివరమైన విశ్లేషణ: గ్రహాలు, దశ మరియు ముఖ్య నిర్ణయాలకు సరైన సమయం.",
      s2t: "పెళ్లి & జాతక పొంతన", s2d: "కుండలి పొంతన, పెళ్లి ఆలస్యం, కుజ దోషం మరియు సంతోషమైన దాంపత్యానికి మార్గదర్శనం.",
      s3t: "ప్రేమ & సంబంధాలు", s3d: "అపార్థాలు, దూరం, ఇంట్లో ఒప్పుకోకపోవడం: ప్రశాంతమైన, ఆచరణాత్మక మార్గదర్శనం.",
      s4t: "కుటుంబ సమస్యలు", s4d: "భార్యాభర్తల గొడవలు, పిల్లలు, పెద్దలు మరియు ఇంట్లో శాంతి.",
      s5t: "ఉద్యోగం & వ్యాపారం", s5d: "ఉద్యోగం, ప్రమోషన్, వ్యాపార వృద్ధి, నష్టాలు, అప్పులు మరియు మొదలుపెట్టడానికి సరైన సమయం.",
      s6t: "వాస్తు సలహా", s6d: "ఇల్లు, షాప్, ఆఫీస్ మరియు స్థలం వాస్తు, వీలైన చోట సులభమైన మార్పులతో.",
      s7t: "పూజ & హోమం", s7d: "నవగ్రహ శాంతి, దోష నివారణ, రాహు–కేతు, శని మరియు ప్రత్యేక హోమాలు వైదిక పద్ధతిలో.",
      s8t: "రత్నాలు & ముహూర్తం", s8d: "మీ జాతకానికి సరైన రత్నం, పెళ్లి, గృహప్రవేశం మరియు వ్యాపారానికి శుభ ముహూర్తం.",
      procEyebrow: "ఎలా", procTitle: "మూడు సులభమైన అడుగులు",
      st1t: "కాల్ లేదా WhatsApp", st1d: "మీ పేరు, మీ సమస్య చెప్పండి. మీ వివరాలు గోప్యంగా ఉంటాయి.",
      st2t: "జనన వివరాలు పంపండి", st2d: "పుట్టిన తేదీ, సమయం, ప్రదేశం: గురూజీ మీ జాతకం సిద్ధం చేయడానికి.",
      st3t: "మార్గదర్శనం పొందండి", st3d: "గురూజీ కారణం మరియు పరిహారం నేరుగా లేదా ఫోన్‌లో వివరిస్తారు.",
      galEyebrow: "గ్యాలరీ", galTitle: "గురూజీ పూజా & సంప్రదింపు కేంద్రం",
      ctaTitle: "మీ బాధలను ఒంటరిగా మోయకండి", ctaText: "ఈరోజే గురూజీతో మాట్లాడండి. ఒక్క కాల్ మీకు దారి చూపించవచ్చు.",
      conEyebrow: "సంప్రదించండి", conTitle: "మీ సంప్రదింపు బుక్ చేసుకోండి", conPhone: "ఫోన్ / WhatsApp", conEmail: "ఈమెయిల్", conAddr: "చిరునామా",
      formTitle: "మీ సమస్యను WhatsApp లో పంపండి", formNote: "మీ సందేశం నేరుగా గురూజీ WhatsApp కి వెళ్తుంది. ఈ వెబ్‌సైట్‌లో ఏదీ నిల్వ ఉండదు.",
      fName: "మీ పేరు", fPhone: "మొబైల్ నంబర్", fTopic: "సమస్య", fMsg: "సందేశం (ఐచ్ఛికం)", fSend: "WhatsApp లో పంపండి", fErr: "దయచేసి మీ పేరు మరియు సరైన మొబైల్ నంబర్ ఇవ్వండి.",
      o1: "పెళ్లి", o2: "ప్రేమ", o3: "కుటుంబం", o4: "ఉద్యోగం / వ్యాపారం", o5: "ఆరోగ్యం", o6: "వాస్తు", o7: "జాతకం", o8: "ఇతరాలు",
      privacy: "గోప్యత & డిస్క్లైమర్",
      disclaimer: "జ్యోతిష్యం ఒక సంప్రదాయ విశ్వాస వ్యవస్థ. మార్గదర్శనం మంచి ఉద్దేశంతో ఇవ్వబడుతుంది; ఇది వైద్య, న్యాయ లేదా ఆర్థిక సలహాకు ప్రత్యామ్నాయం కాదు."
    }
  };

  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  // Keep the original English text so we can switch back.
  nodes.forEach(function (n) { n.dataset.en = n.textContent; });

  function setLang(lang) {
    var dict = T[lang] || {};
    nodes.forEach(function (n) {
      var key = n.getAttribute("data-i18n");
      n.textContent = lang === "en" ? n.dataset.en : (dict[key] || n.dataset.en);
    });
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang button").forEach(function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    try { localStorage.setItem("lang", lang); } catch (e) { /* private mode: ignore */ }
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) { /* ignore */ }
  if (saved && (saved === "en" || T[saved])) setLang(saved);

  /* ---------- 2. Mobile menu ---------- */
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("nav");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  });

  /* ---------- 3. Scroll reveal ---------- */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- 4. Gallery viewer ---------- */
  var lb = document.getElementById("lightbox");
  var lbImg = lb.querySelector("img");
  document.querySelectorAll(".gal-item").forEach(function (btn) {
    btn.addEventListener("click", function () {
      lbImg.src = btn.getAttribute("data-full");
      lbImg.alt = btn.querySelector("img").alt;
      if (lb.showModal) lb.showModal();
    });
  });
  lb.querySelector(".lb-close").addEventListener("click", function () { lb.close(); });
  lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });

  /* ---------- 5. Enquiry form -> WhatsApp ---------- */
  var form = document.getElementById("enquiry");
  var err = document.getElementById("formError");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    // Clean the inputs: trim, collapse spaces, strip control characters.
    var clean = function (s, max) { return String(s || "").replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max); };
    var f = form.elements; // (form.name would be the form's own name, so use .elements)
    var name = clean(f.namedItem("name").value, 60);
    var phone = clean(f.namedItem("phone").value, 13).replace(/[^0-9+]/g, "");
    var topic = clean(f.namedItem("topic").value, 40);
    var msg = clean(f.namedItem("msg").value, 400);
    if (name.length < 2 || !/^\+?[0-9]{10,12}$/.test(phone)) { err.hidden = false; return; }
    err.hidden = true;
    var text = "Namaskaram Guruji,\nName: " + name + "\nMobile: " + phone + "\nProblem: " + topic + (msg ? "\nMessage: " + msg : "");
    window.open("https://wa.me/918867239615?text=" + encodeURIComponent(text), "_blank", "noopener");
  });

  /* ---------- 6. Rashi tiles -> WhatsApp with the rashi name ---------- */
  document.querySelectorAll(".rashi-tile").forEach(function (a) {
    var text = "Namaskaram Guruji, my rashi is " + a.getAttribute("data-rashi") + ". I need your guidance.";
    a.href = "https://wa.me/918867239615?text=" + encodeURIComponent(text);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });

  /* ---------- 6b. Problem cards -> WhatsApp with the problem filled in ---------- */
  document.querySelectorAll(".prob-card").forEach(function (a) {
    var text = "Namaskaram Guruji, I need your guidance for: " + a.getAttribute("data-problem") + ".";
    a.href = "https://wa.me/918867239615?text=" + encodeURIComponent(text);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });
  /* ---------- 7. Header shadow after scrolling ---------- */
  var header = document.querySelector(".site-header");
  var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 40); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 8. Twinkling star sky (canvas behind the page) ----------
     Light: ~1 star per 9000 px², redrawn at most 30 times a second,
     paused when the tab is hidden, static when the user prefers less motion. */
  var sky = document.getElementById("sky");
  if (sky && sky.getContext) {
    var ctx = sky.getContext("2d");
    var stars = [], W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var build = function () {
      // use the visible width (not innerWidth): on phones innerWidth can be wider than the screen
      W = document.documentElement.clientWidth; H = window.innerHeight;
      sky.width = W * dpr; sky.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(W * H / 9000);
      stars = [];
      for (var i = 0; i < n; i++) {
        stars.push({
          x: Math.random() * W, y: Math.random() * H,
          r: Math.random() < 0.08 ? 1.6 + Math.random() : 0.4 + Math.random() * 0.9,
          p: Math.random() * Math.PI * 2, s: 0.4 + Math.random() * 1.4,
          gold: Math.random() < 0.25
        });
      }
    };
    var draw = function (t) {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < stars.length; i++) {
        var st = stars[i];
        var a = still ? 0.7 : 0.35 + 0.65 * Math.abs(Math.sin(st.p + t / 1000 * st.s));
        ctx.globalAlpha = a;
        ctx.fillStyle = st.gold ? "#ffe3a0" : "#dfe6ff";
        ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    var last = 0;
    var loop = function (t) {
      if (!document.hidden && t - last > 33) { draw(t); last = t; }
      requestAnimationFrame(loop);
    };
    build();
    window.addEventListener("resize", function () { build(); draw(performance.now()); });
    if (still) draw(0); else requestAnimationFrame(loop);
  }

  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
})();
