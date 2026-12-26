(function () {
  "use strict";

  var page = document.body.dataset.page || "product";
  var language = window.localStorage.getItem("nolue_language") === "en" ? "en" : "ja";
  var translations = {
    ja: {
      brandHomeAria: "NOLUE トップへ",
      languageSwitch: "表示言語",
      viewItem: "商品を見る",
      heroImageAlt: "白とベージュのシャツを着用した男女",
      heroTagline: "自由に、心地よく、自分らしく。",
      productNameJa: "エフォートレスオーバーサイズシャツ",
      introLineOne: "日常に溶け込むシンプルなデザイン",
      introLineTwo: "着る人を選ばない、程よくゆとりのあるシルエット",
      composition: "UNISEX ｜ COTTON 100%",
      tax: "（税込）",
      viewDetails: "商品詳細を見る",
      aboutHeadline: "何気ない毎日を、自分らしく",
      aboutCopy: "飾りすぎず、ラフになりすぎない、程よい抜け感と洗練されたシルエットを兼ね備えた一枚。仕事の日も、休日もシーンやスタイルに縛られず、自由な着こなしを楽しめるアイテムです",
      materialHeadline: "心地よさを、日常に。",
      materialLead: "肌になじむ、さらりとした生地。<br>程よいハリ感と柔らかな風合いが、自然なシルエットを演出します。<br>毎日手に取りたくなるような、軽やかな着心地を目指しました。",
      materialPointOne: "肌になじむ柔らかな風合い",
      materialPointTwo: "動きやすく、ゆとりのあるシルエット",
      materialPointThree: "軽やかで快適な着心地",
      materialImageAlt: "さらりとしたコットン生地のクローズアップ",
      casualImageAlt: "白シャツとデニムのカジュアルな着こなし",
      casualCopy: "気取らない、休日スタイル。<br>デニムと合わせて、リラックス感のあるカジュアルな着こなしに。",
      cleanImageAlt: "チャコールシャツのクリーンな着こなし",
      cleanCopy: "洗練された、大人のデイリースタイル。<br>スラックスと合わせて、シンプルながらも品のある印象に。",
      layeredImageAlt: "ベージュシャツのレイヤードスタイル",
      layeredCopy: "自由に楽しむ、レイヤードスタイル。<br>Tシャツの上からさらっと羽織り、程よい抜け感をプラス。",
      colorHeadline: "日常に馴染む3つのカラー",
      colorCopy: "静かな色と自由なシルエット今日の気分に合わせて選べます",
      colorPrompt: "カラーを選択してください",
      sizeCopy: "ゆとりのある設計で、お好みのフィット感や着こなしに合わせてお選びいただけます",
      sizePrompt: "サイズを選択してください",
      cotton: "綿100％",
      sizeGuide: "サイズガイド",
      sizeGuideSize: "SIZE",
      length: "着丈",
      shoulder: "肩幅",
      chest: "身幅",
      sleeve: "袖丈",
      unit: "単位：cm",
      sizeNoteOne: "※平置きで採寸しています。",
      sizeNoteTwo: "※採寸方法により1〜2cm程度の誤差が生じる場合がございます。",
      productImageAlt: "ホワイト、チャコール、ベージュのオーバーサイズシャツ",
      interestCta: "商品に興味がある",
      productDisclaimer: "※本サイトは自主制作による商品企画・マーケティング検証用サイトです。実際の商品の販売は行っておりません。",
      thankYou: "THANK YOU!",
      thanksHeadline: "商品に興味を持って頂き、ありがとうございます。",
      thanksMessage: "日常に寄り添う、心地よい一着を。<br>もっと自由に、もっと自分らしく。<br>NOLUEが、あなたの毎日を彩りますように。",
      backToTop: "TOPに戻る",
      thanksDisclaimer: "※こちらはデモサイトです。実際のご注文・決済・商品の発送は行われません。",
      pageTitles: {
        product: "NOLUE | EFFORTLESS OVERSIZE SHIRT",
        thanks: "ありがとうございます | NOLUE"
      }
    },
    en: {
      brandHomeAria: "NOLUE home",
      languageSwitch: "Language",
      viewItem: "View the shirt",
      heroImageAlt: "Models wearing white and beige shirts",
      heroTagline: "Wear freely. Feel at ease. Be yourself.",
      productNameJa: "Effortless Oversized Shirt",
      introLineOne: "A simple design for everyday wear",
      introLineTwo: "A relaxed silhouette that feels right on everyone",
      composition: "UNISEX | 100% COTTON",
      tax: " (tax included)",
      viewDetails: "View product details",
      aboutHeadline: "Make every day your own.",
      aboutCopy: "Balancing understated ease with a refined silhouette, this shirt feels just right—not too dressed up, not too casual. Made for effortless styling, wherever the day takes you.",
      materialHeadline: "Everyday comfort, naturally.",
      materialLead: "Soft, smooth cotton that feels gentle against the skin.<br>A balanced structure and a supple hand create a natural silhouette.<br>Lightweight comfort you'll reach for every day.",
      materialPointOne: "A soft feel that sits gently against the skin",
      materialPointTwo: "A relaxed silhouette with room to move",
      materialPointThree: "Lightweight comfort for all-day wear",
      materialImageAlt: "A close-up of the smooth cotton fabric",
      casualImageAlt: "A casual look pairing a white shirt with denim",
      casualCopy: "An easy weekend look.<br>Pair it with denim for a relaxed, casual feel.",
      cleanImageAlt: "A clean, refined look in the charcoal shirt",
      cleanCopy: "Refined ease for every day.<br>Style it with tailored trousers for a simple, polished look.",
      layeredImageAlt: "A layered look styled with the beige shirt",
      layeredCopy: "Make layering your own.<br>Wear it open over a T-shirt for an easy, relaxed finish.",
      colorHeadline: "Three easy colors for everyday.",
      colorCopy: "Quiet tones and a relaxed silhouette—choose the one that suits your mood.",
      colorPrompt: "Select a color",
      sizeCopy: "Designed with room to move—choose the fit that feels right for your style.",
      sizePrompt: "Select a size",
      cotton: "100% cotton",
      sizeGuide: "Size guide",
      sizeGuideSize: "SIZE",
      length: "Length",
      shoulder: "Shoulder",
      chest: "Chest",
      sleeve: "Sleeve",
      unit: "Unit: cm",
      sizeNoteOne: "Note: Measurements are taken with the garment laid flat.",
      sizeNoteTwo: "Note: Measurements may vary by 1–2 cm depending on how they are taken.",
      productImageAlt: "Oversized shirts in white, charcoal and beige",
      interestCta: "I'm interested in this shirt",
      productDisclaimer: "Note: This is a portfolio demo. No orders, payments, or product shipments are made.",
      thankYou: "THANK YOU!",
      thanksHeadline: "Thank you for your interest in NOLUE.",
      thanksMessage: "A comfortable essential for everyday.<br>Wear it your way, with a little more freedom.<br>May NOLUE bring a little more color to your every day.",
      backToTop: "Back to top",
      thanksDisclaimer: "Note: This is a demo site. No orders, payments, or product shipments are made.",
      pageTitles: {
        product: "NOLUE | EFFORTLESS OVERSIZE SHIRT",
        thanks: "THANK YOU! | NOLUE"
      }
    }
  };
  var sizeDescriptions = {
    ja: {
      S: ["モデル：168cm / Sサイズ着用", "すっきりとした程よいゆとり"],
      M: ["モデル：168cm / Mサイズ着用", "リラックス感のあるシルエット"],
      L: ["モデル：168cm / Lサイズ着用", "ゆったりとしたオーバーサイズシルエット"]
    },
    en: {
      S: ["Model: 168 cm / wearing size S", "A neat fit with just the right amount of room"],
      M: ["Model: 168 cm / wearing size M", "A relaxed, easy silhouette"],
      L: ["Model: 168 cm / wearing size L", "A comfortably oversized silhouette"]
    }
  };

  window.dataLayer = window.dataLayer || [];

  function track(eventName, parameters) {
    var eventData = Object.assign({}, parameters || {});
    eventData.event = eventName;
    eventData.site_language = language;
    window.dataLayer.push(eventData);
  }

  function renderSelectionHints() {
    var selectedColor = document.querySelector('[data-color][aria-pressed="true"]');
    var colorHint = document.getElementById("color-hint");
    if (colorHint) {
      colorHint.textContent = selectedColor
        ? "SELECTED / " + selectedColor.dataset.color
        : translations[language].colorPrompt;
    }

    var selectedSize = document.querySelector('[data-size][aria-pressed="true"]');
    var sizeHint = document.getElementById("size-hint");
    if (sizeHint) {
      if (!selectedSize) {
        sizeHint.textContent = translations[language].sizePrompt;
      } else {
        var description = sizeDescriptions[language][selectedSize.dataset.size];
        sizeHint.replaceChildren(
          document.createTextNode(description[0]),
          document.createElement("br"),
          document.createTextNode(description[1])
        );
      }
    }
  }

  function applyLanguage(nextLanguage, shouldTrack) {
    var previousLanguage = language;
    language = nextLanguage;
    window.localStorage.setItem("nolue_language", language);
    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      var value = translations[language][element.dataset.i18n];
      if (value !== undefined) element.textContent = value;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (element) {
      var value = translations[language][element.dataset.i18nHtml];
      if (value !== undefined) element.innerHTML = value;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (element) {
      element.alt = translations[language][element.dataset.i18nAlt];
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (element) {
      element.setAttribute("aria-label", translations[language][element.dataset.i18nAriaLabel]);
    });
    document.querySelectorAll("[data-language]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });
    document.title = translations[language].pageTitles[page];
    renderSelectionHints();

    if (shouldTrack && previousLanguage !== language) {
      track("language_change", { from_language: previousLanguage, to_language: language });
    }
  }

  applyLanguage(language, false);
  document.querySelectorAll("[data-language]").forEach(function (button) {
    button.addEventListener("click", function () {
      applyLanguage(button.dataset.language, true);
    });
  });

  var query = new URLSearchParams(window.location.search);
  var utmParameters = {};
  ["source", "medium", "campaign", "term", "content", "id"].forEach(function (key) {
    var value = query.get("utm_" + key);
    if (value) utmParameters["utm_" + key] = value;
  });
  if (Object.keys(utmParameters).length) {
    track("nolue_traffic", Object.assign({}, utmParameters, { page_type: page }));
    document.querySelectorAll("a[href]").forEach(function (link) {
      var destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin || !/(?:index|thanks)\.html$/.test(destination.pathname)) return;
      Object.keys(utmParameters).forEach(function (key) {
        destination.searchParams.set(key, utmParameters[key]);
      });
      link.href = destination.href;
    });
  }

  document.querySelectorAll("[data-track]").forEach(function (element) {
    element.addEventListener("click", function () {
      var parameters = {
        page_type: page,
        link_text: element.textContent.trim()
      };
      if (element.dataset.track === "interest_cta_click") {
        parameters.conversion_type = "product_interest";
        parameters.is_purchase = false;
      }
      track(element.dataset.track, parameters);
    });
  });

  document.querySelectorAll("[data-color]").forEach(function (button) {
    button.addEventListener("click", function () {
      document.querySelectorAll("[data-color]").forEach(function (option) {
        option.setAttribute("aria-pressed", String(option === button));
      });
      renderSelectionHints();
      track("color_select", { color: button.dataset.color, page_type: page });
    });
  });

  document.querySelectorAll("[data-size]").forEach(function (button) {
    button.addEventListener("click", function () {
      document.querySelectorAll("[data-size]").forEach(function (option) {
        option.setAttribute("aria-pressed", String(option === button));
      });
      renderSelectionHints();
      track("size_select", { size: button.dataset.size, page_type: page });
    });
  });

  document.querySelectorAll(".size-guide").forEach(function (guide) {
    guide.addEventListener("toggle", function () {
      if (guide.open) track("size_guide_view", { page_type: page });
    });
  });

  if (page === "thanks") {
    track("thank_you_view", { page_type: page });
  }

  var thresholds = [25, 50, 75, 90];
  var sentThresholds = [];
  var scheduled = false;
  function recordScrollDepth() {
    scheduled = false;
    var scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollableHeight <= 0) return;
    var depth = Math.floor((window.scrollY / scrollableHeight) * 100);
    thresholds.forEach(function (threshold) {
      if (depth >= threshold && sentThresholds.indexOf(threshold) === -1) {
        sentThresholds.push(threshold);
        track("scroll_depth", { percent_scrolled: threshold, page_type: page });
      }
    });
  }

  window.addEventListener("scroll", function () {
    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(recordScrollDepth);
    }
  }, { passive: true });
  recordScrollDepth();
}());
