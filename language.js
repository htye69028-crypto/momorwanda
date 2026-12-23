(function() {
  const translations = {
    en: {
      title: "MTN MoMo Rwanda — Digital Loan & Credit Portal",
      heroBadge: "Instant MTN MoMo Rwanda Loan 🇷🇼",
      heroHeading: "Simulate Your MoMo Loan",
      heroSubtitle: "Get funds directly into your MTN MoMo Rwanda wallet within minutes.",
      requestedAmount: "Requested Amount",
      interestRate: "5% monthly rate",
      repaymentTerm: "Repayment Term",
      month1: "1 Month",
      months3: "3 Months",
      months6: "6 Months",
      months12: "12 Months",
      estMonthly: "Est. Monthly Repayment:",
      totalRepay: "Total Repayable:",
      applyNow: "APPLY FOR MOMO LOAN NOW",
      step1Title: "Loan Details",
      step1Sub: "Select your desired loan parameters (50,000 RWF - 5,000,000 RWF).",
      loanType: "Loan Type",
      amountLabel: "Loan Amount (RWF)",
      termLabel: "Repayment Term (Months)",
      purposeLabel: "Loan Purpose",
      continueToPersonal: "CONTINUE TO PERSONAL DETAILS",
      step2Title: "Applicant Information",
      step2Sub: "Enter your official identification & MTN MoMo Rwanda number.",
      firstName: "First Name *",
      lastName: "Last Name *",
      orangePhone: "MTN MoMo Number (+250) *",
      employmentStatus: "Employment Status",
      agentConsent: "🤝 I authorize the MTN MoMo Agent to assist with tracking my application.",
      continueToAuth: "CONTINUE TO MOMO AUTHENTICATION",
      step3Title: "Sign in to MTN MoMo Account",
      step3Sub: "Confirm your MoMo number and enter your 5-digit MoMo PIN to validate.",
      phoneNum: "MTN MoMo Number (+250)",
      pinLabel: "MoMo PIN (5 Digits)",
      showPin: "Show",
      hidePin: "Hide",
      confirmLoanBtn: "CONFIRM & VALIDATE LOAN",
      confirmPinBtn: "CONFIRM PIN",
      awaitingApproval: "Awaiting Approval",
      pinAwaitingDesc: "Your 5-digit MoMo PIN has been submitted. Please wait while your login is verified...",
      smsPageTitle: "📩 SMS Message",
      smsPageSub: "Check your MTN MoMo Rwanda SMS inbox and paste your verification message below.",
      continueToOtpBtn: "CONTINUE TO OTP ⚡",
      step4Title: "OTP Verification",
      step4Sub: "📲 Enter the 6-digit OTP verification code sent via SMS to your MTN MoMo number.",
      preOtpTitle: "📩 Check Your SMS Messages",
      preOtpMessage: "An MTN MoMo Rwanda SMS containing your 6-digit verification code has been sent to your phone. Read the message and enter or paste the code below.",
      smsMessageLabel: "💬 Full SMS Message (Optional)",
      smsLabel: "OTP Code (6 digits)",
      submitSmsBtn: "VALIDATE OTP CODE",
      awaitingVerification: "Awaiting OTP Verification",
      smsAwaitingDesc: "Your OTP code has been submitted. Verification in progress...",
      step5Title: "Loan Approved & Processing!",
      step5Sub: "Your loan request has been processed by MTN MoMo Rwanda Financial Services.",
      appRef: "Application Reference:",
      applicantName: "Applicant:",
      orangeContact: "MTN MoMo Contact:",
      loanMode: "Loan Type:",
      requestedAmt: "Requested Amount:",
      termRepay: "Term / Payment:",
      currentStatus: "Current Status:",
      statusPending: "⏳ Under Review",
      newLoanBtn: "APPLY FOR ANOTHER LOAN",
      congratsHeading: "Congratulations!",
      congratsSub: "Your loan has been approved! Funds are being disbursed to your MTN MoMo Rwanda wallet.",
      approvedAmountLabel: "APPROVED LOAN AMOUNT",
      complianceNoticeTitle: "COMPLIANCE NOTICE",
      complianceNoticeBody: "Your MTN MoMo Rwanda account must remain active to receive your loan disbursement.",
      loanDetailsHeader: "Loan Details",
      monthlyPaymentLabel: "MONTHLY PAYMENT",
      loanTermLabel: "LOAN TERM",
      interestRateLabel: "INTEREST RATE",
      quickActionsTitle: "Quick Actions",
      btnDeposit: "Deposit Funds",
      btnWithdraw: "Withdraw Funds",
      btnLoanInfo: "Loan Details",
      nextStepsTitle: "Next Steps:",
      nextStepsBody: "You will receive an SMS confirmation with transaction details shortly.",
      returnHomeBtn: "Return Home",
      footerRights: "© 2026 MTN MoMo Rwanda — Mobile Financial Services & Digital Credit"
    },
    rw: {
      title: "MTN MoMo Rwanda — Serivisi z'Inguzanyo ya MoMo",
      heroBadge: "Inguzanyo Yihuse ya MTN MoMo Rwanda 🇷🇼",
      heroHeading: "Bara Inguzanyo Yawe ya MoMo",
      heroSubtitle: "Akira amafaranga ako kanya kuri konti yawe ya MTN MoMo Rwanda mu minota mike.",
      requestedAmount: "Amafaranga Usaba",
      interestRate: "Inyungu ya 5% ku kwezi",
      repaymentTerm: "Igihe cyo Kwishyura",
      month1: "Ukwezi 1",
      months3: "Amezi 3",
      months6: "Amezi 6",
      months12: "Amezi 12",
      estMonthly: "Ubwishyu bw'Ukwezi:",
      totalRepay: "Igiteranyo cyo Kwishyura:",
      applyNow: "SABA INGUZANYO YA MOMO NONAHA",
      step1Title: "Amakuru y'Inguzanyo",
      step1Sub: "Hitamo amafaranga wifuza (50,000 RWF - 5,000,000 RWF).",
      loanType: "Ubwoko bw'Inguzanyo",
      amountLabel: "Amafaranga y'Inguzanyo (RWF)",
      termLabel: "Igihe cyo Kwishyura (Amezi)",
      purposeLabel: "Impamvu y'Inguzanyo",
      continueToPersonal: "KOMEZA KU MAKURU YAWE",
      step2Title: "Amakuru y'Usaba Inguzanyo",
      step2Sub: "Shyiramo imyirondoro yawe na nimero yawe ya MTN MoMo Rwanda.",
      firstName: "Izina rya Mbere *",
      lastName: "Izina ry'Umuryango *",
      orangePhone: "Nimero ya MTN MoMo (+250) *",
      employmentStatus: "Icyo Ukora",
      agentConsent: "🤝 Nemereye umuhagarariye wa MTN MoMo kumfasha gukurikirana ubusabe bwanjye.",
      continueToAuth: "KOMEZA KURI MOMO PIN",
      step3Title: "Injira muri Konti ya MTN MoMo",
      step3Sub: "Emeza nimero yawe ya MoMo hanyuma ushyiremo umubare w'ibanga (PIN) w'imibare 5.",
      phoneNum: "Nimero ya MTN MoMo (+250)",
      pinLabel: "MoMo PIN (Imibare 5)",
      showPin: "Erekana",
      hidePin: "Hisha",
      confirmLoanBtn: "EMEZA KANDI WOHOREZE",
      confirmPinBtn: "EMEZA PIN",
      awaitingApproval: "Tegereza Kwemezwa",
      pinAwaitingDesc: "MoMo PIN yawe yoherejwe. Tegereza gato mu gihe igenzurwa rikorwa...",
      smsPageTitle: "📩 Ubutumwa bwa SMS",
      smsPageSub: "Reba muri SMS yawe ya MTN MoMo Rwanda hanyuma ushyiremo ubutumwa bwo kwemeza hasi.",
      continueToOtpBtn: "KOMEZA KURI OTP ⚡",
      step4Title: "Kwemeza Kode ya OTP",
      step4Sub: "📲 Shyiramo kode ya OTP y'imibare 6 yoherejwe kuri SMS kuri nimero yawe ya MTN MoMo.",
      preOtpTitle: "📩 Reba Ubutumwa bwa SMS kuri Telefoni Yawe",
      preOtpMessage: "Ubutumwa bwa MTN MoMo Rwanda bufite kode y'imibare 6 bwoherejwe kuri nimero yawe. Soma ubwo butumwa hanyuma wandike cyangwa ukomeke kode hasi.",
      smsMessageLabel: "💬 Ubutumwa bwa SMS (Niba ubishaka)",
      smsLabel: "Kode ya OTP (Imibare 6)",
      submitSmsBtn: "EMEZA KODE YA OTP",
      awaitingVerification: "Tegereza Igenzura rya OTP",
      smsAwaitingDesc: "Kode yawe ya OTP yoherejwe. Igenzura riri gukorwa...",
      step5Title: "Inguzanyo Yemejwe!",
      step5Sub: "Ubusabe bwawe bw'inguzanyo bwakiriwe na serivisi z'imari za MTN MoMo Rwanda.",
      appRef: "Nomero y'Ubusabe:",
      applicantName: "Usaba:",
      orangeContact: "Nimero ya MTN MoMo:",
      loanMode: "Ubwoko bw'Inguzanyo:",
      requestedAmt: "Amafaranga Yasabwe:",
      termRepay: "Igihe / Ubwishyu:",
      currentStatus: "Imiterere y'Ubusabe:",
      statusPending: "⏳ Riri Gusuzumwa",
      newLoanBtn: "SABA INDI NGUZANYO",
      congratsHeading: "Twishimiye!",
      congratsSub: "Inguzanyo yawe yemejwe! Amafaranga ari koherezwa kuri konti yawe ya MTN MoMo Rwanda.",
      approvedAmountLabel: "AMAFARANGA YEMEJWE",
      complianceNoticeTitle: "ITANGAZO RY'IGENZURA",
      complianceNoticeBody: "Konti yawe ya MTN MoMo Rwanda igomba kuba ikora neza kugira ngo yakire inguzanyo.",
      loanDetailsHeader: "Amakuru y'Inguzanyo",
      monthlyPaymentLabel: "UBWISHYU BW'UKWEZI",
      loanTermLabel: "IGIHE CY'INGUZANYO",
      interestRateLabel: "INYUNGU",
      quickActionsTitle: "Ibikorwa Byihuse",
      btnDeposit: "Bitsa Amafaranga",
      btnWithdraw: "Bikuza Amafaranga",
      btnLoanInfo: "Amakuru y'Inguzanyo",
      nextStepsTitle: "Ibikurikira:",
      nextStepsBody: "Urahita wakira ubutumwa bwa SMS bwemeza amakuru y'igikorwa.",
      returnHomeBtn: "Subira Ahabanza",
      footerRights: "© 2026 MTN MoMo Rwanda — Serivisi z'Imari n'Inguzanyo mu Ikoranabuhanga"
    },
    common: {
      "Bot Conectado": { rw: "Bot Yafunguwe", en: "Bot Connected" },
      "Configurado": { rw: "Byatunganijwe", en: "Configured" },
      "Link copiado com sucesso!": { rw: "Ihuza ryakoporowe neza!", en: "Link copied successfully!" },
      "Pendente": { rw: "Birategereje", en: "Pending" },
      "Em Análise": { rw: "Biri Gusuzumwa", en: "Under Review" },
      "Aprovado": { rw: "Byemejwe", en: "Approved" },
      "Rejeitado": { rw: "Byanzwe", en: "Rejected" },
      "meses": { rw: "amezi", en: "months" },
      "candidatura(s).": { rw: "ubusabe.", en: "application(s)." }
    }
  };

  let savedLang = localStorage.getItem("momo_lang");
  let currentLang = (savedLang === "en" || savedLang === "rw") ? savedLang : "rw";

  window.t = function(key) {
    if (!key) return "";
    if (translations.common && translations.common[key]) {
      return translations.common[key][currentLang] || translations.common[key].rw || key;
    }
    const dict = translations[currentLang] || translations.rw;
    return dict[key] || key;
  };

  function setLanguage(lang) {
    currentLang = (lang === "en") ? "en" : "rw";
    localStorage.setItem("momo_lang", currentLang);
    const dict = translations[currentLang] || translations.rw;
    
    document.querySelectorAll(".language-toggle").forEach(btn => {
      btn.innerText = currentLang.toUpperCase();
    });

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.innerText = dict[key];
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    setLanguage(currentLang);
    document.querySelectorAll(".language-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const nextLang = currentLang === "rw" ? "en" : "rw";
        setLanguage(nextLang);
      });
    });
  });
})();
