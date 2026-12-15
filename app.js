(function () {
  "use strict";

  var content = window.APP_CONTENT;
  if (!content || !Array.isArray(content.values) || content.values.length === 0) {
    return;
  }

  // =========================================================================
  // 1. 앱 상태 (메모리 안에서만 유지 — 저장하거나 외부로 보내지 않음)
  // =========================================================================
  var state = {
    currentScreen: "start",
    currentValueIndex: 0,
    earnedBadges: content.values.map(function () {
      return false;
    }),
    checkedPledges: content.values.map(function (val) {
      return (val.pledges || []).map(function () {
        return false;
      });
    }),
    missionSolved: content.values.map(function () {
      return false;
    }),
    hasSignature: false,
    soundEnabled: true,
    audioUnlocked: false
  };

  // =========================================================================
  // 2. DOM 요소 참조
  // =========================================================================
  var appShell = document.getElementById("app-shell");
  var topBar = document.getElementById("top-bar");
  var treasureSlotsEl = document.getElementById("treasure-slots");
  var startSubtitleEl = document.getElementById("start-subtitle");
  var startIslandNodesEl = document.getElementById("start-island-nodes");
  var btnSoundToggle = document.getElementById("btn-sound-toggle");
  var soundToggleLabel = document.getElementById("sound-toggle-label");

  var screens = {
    start: document.getElementById("screen-start"),
    comic: document.getElementById("screen-comic"),
    description: document.getElementById("screen-description"),
    mission: document.getElementById("screen-mission"),
    pledge: document.getElementById("screen-pledge"),
    badge: document.getElementById("screen-badge"),
    certificate: document.getElementById("screen-certificate"),
    "sample-cert": document.getElementById("screen-sample-cert"),
    stickers: document.getElementById("screen-stickers")
  };

  // 만화 화면 요소
  var comicIslandTitle = document.getElementById("comic-island-title");
  var comicStepTrail = document.getElementById("comic-step-trail");
  var comicPanelImg = document.getElementById("comic-panel-img");
  var comicBubble = document.getElementById("comic-bubble");
  var comicProgressFill = document.getElementById("comic-progress-fill");
  var comicStartOverlay = document.getElementById("comic-start-overlay");
  var btnComicStartAudio = document.getElementById("btn-comic-start-audio");

  // 설명 화면 요소
  var descIslandTitle = document.getElementById("desc-island-title");
  var descStepTrail = document.getElementById("desc-step-trail");
  var descBadgePreview = document.getElementById("desc-badge-preview");
  var descText = document.getElementById("desc-text");
  var btnDescNext = document.getElementById("btn-desc-next");

  // 미션 화면 요소
  var missionIslandTitle = document.getElementById("mission-island-title");
  var missionStepTrail = document.getElementById("mission-step-trail");
  var missionTitleEl = document.getElementById("mission-title");
  var missionBadgePreview = document.getElementById("mission-badge-preview");
  var missionDescText = document.getElementById("mission-desc-text");
  var missionDeviceTitle = document.getElementById("mission-device-title");
  var missionProgressChip = document.getElementById("mission-progress-chip");
  var missionSituationEl = document.getElementById("mission-situation");
  var missionInstructionEl = document.getElementById("mission-instruction");
  var missionWorkspaceEl = document.getElementById("mission-workspace");
  var missionFeedbackEl = document.getElementById("mission-feedback");
  var btnMissionPrev = document.getElementById("btn-mission-prev");
  var btnMissionNext = document.getElementById("btn-mission-next");

  // 약속 체크 화면 요소 (가치 설명 포함)
  var pledgeIslandTitle = document.getElementById("pledge-island-title");
  var pledgeStepTrail = document.getElementById("pledge-step-trail");
  var pledgeHeadingEl = document.getElementById("pledge-heading");
  var pledgeBadgePreview = document.getElementById("pledge-badge-preview");
  var pledgeDescText = document.getElementById("pledge-desc-text");
  var pledgeCounterEl = document.getElementById("pledge-counter");
  var pledgeListEl = document.getElementById("pledge-list");
  var pledgeHintEl = document.getElementById("pledge-hint");
  var btnPledgePrev = document.getElementById("btn-pledge-prev");
  var btnPledgeNext = document.getElementById("btn-pledge-next");

  // 배지 획득 화면 요소
  var chestStage = document.getElementById("chest-stage");
  var chestImgEl = document.getElementById("chest-img");
  var confettiLayer = document.getElementById("confetti-layer");
  var earnedBadgeHero = document.getElementById("earned-badge-hero");
  var badgeIslandLabel = document.getElementById("badge-island-label");
  var badgeCongratsTitle = document.getElementById("badge-congrats-title");
  var btnBadgeNext = document.getElementById("btn-badge-next");

  // 다짐서 화면 요소
  var certMainTitle = document.getElementById("cert-main-title");
  var certIntroText = document.getElementById("cert-intro-text");
  var certBadgesRow = document.getElementById("cert-badges-row");
  var certAllPledges = document.getElementById("cert-all-pledges");
  var certDateEl = document.getElementById("cert-date");
  var certSealEl = document.getElementById("cert-seal");
  var studentNameInput = document.getElementById("student-name");
  var signaturePad = document.getElementById("signature-pad");
  var signaturePlaceholder = document.getElementById("signature-placeholder");
  var signatureBox = signaturePad ? signaturePad.parentElement : null;
  var certStatusMsg = document.getElementById("cert-status-msg");

  // 서약서 예시 화면 요소
  var sampleCertIntroText = document.getElementById("sample-cert-intro-text");
  var sampleCertBadgesRow = document.getElementById("sample-cert-badges-row");
  var sampleCertAllPledges = document.getElementById("sample-cert-all-pledges");
  var sampleCertDateEl = document.getElementById("sample-cert-date");
  var sampleCertSealEl = document.getElementById("sample-cert-seal");

  // 스티커 모음 화면 요소
  var stickerPreviewArea = document.getElementById("sticker-preview-area");
  var practiceStickerGrid = document.getElementById("practice-sticker-grid");
  var dibotStickerGrid = document.getElementById("dibot-sticker-grid");
  var stickerTabButtons = document.querySelectorAll("[data-sticker-tab]");

  // =========================================================================
  // 3. 초기 설정 적용 (테마 색상, 학교명, 교표)
  // =========================================================================
  function applyContentSettings() {
    var rootStyle = document.documentElement.style;
    if (content.themeColors) {
      if (content.themeColors.schoolPrimary) {
        rootStyle.setProperty("--school-primary", content.themeColors.schoolPrimary);
      }
      if (content.themeColors.schoolSecondary) {
        rootStyle.setProperty("--school-secondary", content.themeColors.schoolSecondary);
      }
      if (content.themeColors.treasureGold) {
        rootStyle.setProperty("--treasure-gold", content.themeColors.treasureGold);
      }
    }

    document.title = content.schoolName + " " + content.appTitle;

    document.querySelectorAll("[data-school-name]").forEach(function (el) {
      el.textContent = content.schoolName;
    });

    document.querySelectorAll("[data-app-title]").forEach(function (el) {
      el.textContent = content.appTitle;
    });

    if (startSubtitleEl) {
      startSubtitleEl.textContent = content.subtitle || "";
    }

    var startBtn = document.getElementById("btn-start-adventure");
    if (startBtn && content.startButtonText) {
      startBtn.textContent = content.startButtonText;
    }

    document.querySelectorAll("[data-emblem-slot]").forEach(function (slot) {
      renderEmblemInto(slot);
    });

    if (chestImgEl) {
      if (content.chestImage) {
        chestImgEl.classList.remove("hidden");
        setImageWithFallback(chestImgEl, content.chestImage, function () {
          chestImgEl.classList.add("hidden");
        });
      } else {
        chestImgEl.classList.add("hidden");
      }
    }

    if (content.certificate) {
      if (certMainTitle && content.certificate.title) {
        certMainTitle.textContent = content.certificate.title;
      }
      if (certIntroText && content.certificate.introText) {
        certIntroText.textContent = content.certificate.introText;
      }
      if (sampleCertIntroText && content.certificate.introText) {
        sampleCertIntroText.textContent = content.certificate.introText;
      }
      if (certSealEl && content.certificate.sealText) {
        certSealEl.textContent = content.certificate.sealText;
      }
      if (sampleCertSealEl && content.certificate.sealText) {
        sampleCertSealEl.textContent = content.certificate.sealText;
      }
    }
  }

  function normalizeRelativePath(rawPath) {
    return String(rawPath || "").trim().replace(/^\/+/, "").replace(/^\.\//, "");
  }

  function getAssetCandidates(rawPath) {
    var clean = normalizeRelativePath(rawPath);
    if (!clean) {
      return [];
    }
    if (/^(https?:|data:|blob:)/i.test(clean)) {
      return [clean];
    }
    var list = [];
    function add(p) {
      if (p && list.indexOf(p) === -1) {
        list.push(p);
      }
    }
    if (clean.indexOf("public/") === 0) {
      add(clean);
      add(clean.slice("public/".length));
    } else {
      add(clean);
      add("public/" + clean);
      if (clean.indexOf("src/") === 0) {
        add("public/" + clean.slice("src/".length));
      }
    }
    return list;
  }

  function setImageWithFallback(imgEl, rawPath, onFail) {
    var candidates = getAssetCandidates(rawPath);
    if (candidates.length === 0) {
      if (typeof onFail === "function") {
        onFail();
      }
      return;
    }
    var cIdx = 0;
    imgEl.onload = null;
    imgEl.onerror = function () {
      cIdx += 1;
      if (cIdx < candidates.length) {
        imgEl.src = candidates[cIdx];
      } else if (typeof onFail === "function") {
        onFail();
      }
    };
    imgEl.src = candidates[0];
  }

  function renderEmblemInto(container) {
    container.innerHTML = "";
    if (content.emblemImage) {
      var img = document.createElement("img");
      img.alt = content.schoolName + " 교표";
      setImageWithFallback(img, content.emblemImage, function () {
        container.innerHTML = "";
        container.textContent = content.emblemPlaceholderText || "교표";
      });
      container.appendChild(img);
    } else {
      container.textContent = content.emblemPlaceholderText || "교표";
    }
  }

  function getPledgeText(item) {
    if (item && typeof item === "object") {
      return item.text || "";
    }
    return String(item || "");
  }

  function getPledgeSource(item) {
    if (item && typeof item === "object" && item.source) {
      return item.source;
    }
    return "";
  }

  function populateBadgeElement(el, valueObj, isEarned) {
    el.innerHTML = "";
    el.style.setProperty("--badge-bg", valueObj.color || "#0284C7");
    if (isEarned) {
      el.classList.add("is-earned");
    } else {
      el.classList.remove("is-earned");
    }

    if (valueObj.badgeImage) {
      el.classList.add("has-image");
      var img = document.createElement("img");
      img.alt = valueObj.name + " 배지";
      setImageWithFallback(img, valueObj.badgeImage, function () {
        el.classList.remove("has-image");
        el.innerHTML = "";
        el.textContent = valueObj.name;
      });
      el.appendChild(img);
    } else {
      el.classList.remove("has-image");
      el.textContent = valueObj.name;
    }
  }

  // =========================================================================
  // 4. 단계 계산 로직 (만화 -> 설명 -> 미션 -> 약속 -> 배지)
  //    만화와 미션이 비어 있으면 자동으로 건너뛰고 설명부터 시작
  // =========================================================================
  function getComicPanelSrc(item) {
    if (item && typeof item === "object") {
      return typeof item.image === "string" ? item.image.trim() : "";
    }
    return typeof item === "string" ? item.trim() : "";
  }

  function getComicPanelAudio(item) {
    if (item && typeof item === "object" && typeof item.audio === "string") {
      return item.audio.trim();
    }
    return "";
  }

  function hasValidComic(val) {
    return Array.isArray(val.comicPanels) && val.comicPanels.some(function (item) {
      return getComicPanelSrc(item).length > 0;
    });
  }

  function hasValidMission(val) {
    return (
      val.mission &&
      typeof val.mission.type === "string" &&
      Array.isArray(val.mission.items) &&
      val.mission.items.length > 0
    );
  }

  function getActiveSteps(val) {
    var steps = [];
    if (hasValidComic(val)) {
      steps.push("comic");
    }
    if (hasValidMission(val)) {
      steps.push("mission");
    }
    steps.push("pledge");
    steps.push("badge");
    return steps;
  }

  function formatStepTrail(steps, currentStep) {
    var labels = {
      comic: "만화",
      mission: "미션",
      pledge: "설명·약속",
      badge: "배지"
    };
    return steps
      .map(function (step) {
        var label = labels[step] || step;
        return step === currentStep ? "[" + label + "]" : label;
      })
      .join(" · ");
  }

  // =========================================================================
  // 5. 상단 '내 보물함' & 시작 지도 업데이트
  // =========================================================================
  function renderTopTreasureDock() {
    treasureSlotsEl.innerHTML = "";
    content.values.forEach(function (val, idx) {
      var slot = document.createElement("div");
      slot.className = "dock-badge";
      if (state.currentScreen !== "start" && state.currentScreen !== "certificate" && idx === state.currentValueIndex) {
        slot.classList.add("is-current");
      }
      slot.setAttribute("title", val.name + (state.earnedBadges[idx] ? " (획득 완료)" : " (미획득)"));
      populateBadgeElement(slot, val, state.earnedBadges[idx]);
      treasureSlotsEl.appendChild(slot);
    });
  }

  var mapBoardEl = document.getElementById("map-board");
  var startMapBgEl = document.getElementById("start-map-bg");

  var ISLAND_MAP_POSITIONS = [
    { left: "13.5%", top: "46%" },
    { left: "32%", top: "61.5%" },
    { left: "50.2%", top: "48.5%" },
    { left: "67.4%", top: "35.5%" },
    { left: "86.6%", top: "47.5%" }
  ];

  function setupStartMapBackground() {
    if (!mapBoardEl || !startMapBgEl) {
      return;
    }
    if (content.mapImage) {
      startMapBgEl.classList.remove("hidden");
      mapBoardEl.classList.remove("map-board--fallback");
      setImageWithFallback(startMapBgEl, content.mapImage, function () {
        startMapBgEl.classList.add("hidden");
        mapBoardEl.classList.add("map-board--fallback");
      });
    } else {
      startMapBgEl.classList.add("hidden");
      mapBoardEl.classList.add("map-board--fallback");
    }
  }

  function renderStartMap() {
    setupStartMapBackground();
    startIslandNodesEl.innerHTML = "";
    content.values.forEach(function (val, idx) {
      var node = document.createElement("div");
      node.className = "island-node";
      var pos = ISLAND_MAP_POSITIONS[idx];
      if (pos) {
        node.style.left = pos.left;
        node.style.top = pos.top;
      }

      var circle = document.createElement("div");
      circle.className = "island-badge-circle";
      populateBadgeElement(circle, val, state.earnedBadges[idx]);

      var label = document.createElement("span");
      label.className = "island-node-label";
      label.textContent = val.name;

      node.setAttribute("title", val.name);
      node.appendChild(circle);
      node.appendChild(label);
      startIslandNodesEl.appendChild(node);
    });
  }

  // =========================================================================
  // 6. 화면 전환 및 각 단계 렌더링
  // =========================================================================
  function showScreen(screenName) {
    stopComicSequence();
    state.currentScreen = screenName;
    if (appShell) {
      appShell.setAttribute("data-screen", screenName);
    }

    Object.keys(screens).forEach(function (key) {
      if (screens[key]) {
        screens[key].classList.toggle("active", key === screenName);
      }
    });

    // 상단 '내 보물함' 바는 탐험 진행 화면에서 고정 표시
    var showTopBar =
      screenName !== "start" &&
      screenName !== "certificate" &&
      screenName !== "sample-cert" &&
      screenName !== "stickers";
    topBar.classList.toggle("hidden", !showTopBar);

    renderTopTreasureDock();

    if (screenName === "start") {
      renderStartMap();
    } else if (screenName === "comic") {
      renderComicScreen();
    } else if (screenName === "description") {
      renderDescriptionScreen();
    } else if (screenName === "mission") {
      renderMissionScreen();
    } else if (screenName === "pledge") {
      renderPledgeScreen();
    } else if (screenName === "badge") {
      renderBadgeScreen();
    } else if (screenName === "certificate") {
      renderCertificateScreen();
    } else if (screenName === "sample-cert") {
      renderSampleCertScreen();
    } else if (screenName === "stickers") {
      renderStickersScreen();
    }
  }

  function enterIsland(valueIndex) {
    state.currentValueIndex = valueIndex;
    var val = content.values[valueIndex];
    var steps = getActiveSteps(val);
    showScreen(steps[0]);
  }

  function moveInIsland(direction) {
    var val = content.values[state.currentValueIndex];
    var steps = getActiveSteps(val);
    var pos = steps.indexOf(state.currentScreen);
    if (pos === -1) {
      return;
    }

    if (direction > 0) {
      if (pos + 1 < steps.length) {
        showScreen(steps[pos + 1]);
      } else if (state.currentValueIndex + 1 < content.values.length) {
        enterIsland(state.currentValueIndex + 1);
      } else {
        showScreen("certificate");
      }
    } else {
      if (pos - 1 >= 0) {
        showScreen(steps[pos - 1]);
      } else if (state.currentValueIndex > 0) {
        state.currentValueIndex -= 1;
        var prevSteps = getActiveSteps(content.values[state.currentValueIndex]);
        showScreen(prevSteps[prevSteps.length - 1]);
      } else {
        showScreen("start");
      }
    }
  }

  // A. 만화 렌더링 (한 번에 한 컷씩, 음성 종료 시 또는 무음 시 5초 뒤 자동 진행)
  var COMIC_PANEL_DURATION_MS = 5000;
  var comicAudio = new Audio();
  comicAudio.preload = "auto";

  var comicPlayback = {
    panels: [],
    panelIdx: 0,
    runToken: 0,
    timerId: null,
    rafId: null,
    waitingForStartTap: false,
    lastPanelRatio: 0,
    valueName: ""
  };

  function updateSoundToggleUI() {
    if (!btnSoundToggle) {
      return;
    }
    var iconOn = btnSoundToggle.querySelector(".sound-icon-on");
    var iconOff = btnSoundToggle.querySelector(".sound-icon-off");
    btnSoundToggle.classList.toggle("is-on", state.soundEnabled);
    btnSoundToggle.classList.toggle("is-off", !state.soundEnabled);
    btnSoundToggle.setAttribute("aria-pressed", state.soundEnabled ? "true" : "false");
    if (iconOn) {
      iconOn.classList.toggle("hidden", !state.soundEnabled);
    }
    if (iconOff) {
      iconOff.classList.toggle("hidden", state.soundEnabled);
    }
    if (soundToggleLabel) {
      soundToggleLabel.textContent = state.soundEnabled ? "소리 켜짐" : "소리 꺼짐";
    }
  }

  function clearComicTimersAndAudio() {
    comicPlayback.runToken += 1;
    if (comicPlayback.timerId !== null) {
      clearTimeout(comicPlayback.timerId);
      comicPlayback.timerId = null;
    }
    if (comicPlayback.rafId !== null) {
      cancelAnimationFrame(comicPlayback.rafId);
      comicPlayback.rafId = null;
    }
    comicAudio.onended = null;
    comicAudio.onerror = null;
    try {
      comicAudio.pause();
    } catch (_err) {
      // ignore pause errors
    }
  }

  function stopComicSequence() {
    clearComicTimersAndAudio();
    comicPlayback.waitingForStartTap = false;
    if (comicStartOverlay) {
      comicStartOverlay.classList.add("hidden");
    }
  }

  function advanceComicPanel(panelIdx, token) {
    if (token !== comicPlayback.runToken || state.currentScreen !== "comic") {
      return;
    }
    clearComicTimersAndAudio();
    if (panelIdx + 1 < comicPlayback.panels.length) {
      showComicPanel(panelIdx + 1);
    } else {
      if (comicProgressFill) {
        comicProgressFill.style.width = "100%";
      }
      moveInIsland(1);
    }
  }

  function startSilentComicTimer(panelIdx, token, durationMs, startRatio) {
    if (token !== comicPlayback.runToken || state.currentScreen !== "comic") {
      return;
    }
    var totalPanels = comicPlayback.panels.length || 1;
    var startTime = performance.now();
    var safeDuration = Math.max(300, durationMs);
    var baseRatio = typeof startRatio === "number" ? startRatio : 0;

    function tickSilent(now) {
      if (token !== comicPlayback.runToken || state.currentScreen !== "comic") {
        return;
      }
      var elapsed = Math.min(safeDuration, Math.max(0, now - startTime));
      var panelRatio = baseRatio + (1 - baseRatio) * (elapsed / safeDuration);
      comicPlayback.lastPanelRatio = panelRatio;
      var overallRatio = (panelIdx + panelRatio) / totalPanels;
      if (comicProgressFill) {
        comicProgressFill.style.width = (overallRatio * 100).toFixed(2) + "%";
      }
      if (elapsed < safeDuration) {
        comicPlayback.rafId = requestAnimationFrame(tickSilent);
      }
    }

    if (comicPlayback.rafId !== null) {
      cancelAnimationFrame(comicPlayback.rafId);
    }
    comicPlayback.rafId = requestAnimationFrame(tickSilent);

    comicPlayback.timerId = setTimeout(function () {
      advanceComicPanel(panelIdx, token);
    }, safeDuration);
  }

  function renderComicPanelVisual(panelIdx) {
    var panel = comicPlayback.panels[panelIdx];
    if (!panel) {
      return;
    }
    var imgSrc = getComicPanelSrc(panel);
    var bubbleText = panel && typeof panel === "object" && panel.text ? panel.text : "";
    var bubblePos = panel && typeof panel === "object" && panel.bubble ? panel.bubble : "pos-p" + (panelIdx + 1);

    if (comicPanelImg) {
      comicPanelImg.alt = comicPlayback.valueName + " 이야기 만화 장면";
      setImageWithFallback(comicPanelImg, imgSrc);
    }

    if (comicBubble) {
      comicBubble.className = "comic-bubble";
      if (bubbleText) {
        comicBubble.textContent = bubbleText;
        comicBubble.classList.add(bubblePos);
        void comicBubble.offsetWidth;
      } else {
        comicBubble.textContent = "";
        comicBubble.classList.add("hidden");
      }
    }
  }

  function showComicPanel(panelIdx) {
    clearComicTimersAndAudio();
    if (state.currentScreen !== "comic" || panelIdx >= comicPlayback.panels.length) {
      return;
    }

    var token = comicPlayback.runToken;
    var totalPanels = comicPlayback.panels.length;
    comicPlayback.panelIdx = panelIdx;
    comicPlayback.lastPanelRatio = 0;

    renderComicPanelVisual(panelIdx);

    var panel = comicPlayback.panels[panelIdx];
    var audioSrc = getComicPanelAudio(panel);
    var audioCandidates = getAssetCandidates(audioSrc);

    if (state.soundEnabled && state.audioUnlocked && audioCandidates.length > 0) {
      var audioCandidateIdx = 0;
      comicAudio.src = audioCandidates[0];
      try {
        comicAudio.currentTime = 0;
      } catch (_err) {
        // ignore seek before metadata
      }

      var startedAt = performance.now();

      function tickAudio(now) {
        if (token !== comicPlayback.runToken || state.currentScreen !== "comic") {
          return;
        }
        var panelRatio = 0;
        if (comicAudio.duration && isFinite(comicAudio.duration) && comicAudio.duration > 0) {
          panelRatio = Math.min(1, Math.max(0, comicAudio.currentTime / comicAudio.duration));
        } else {
          panelRatio = Math.min(0.95, Math.max(0, (now - startedAt) / 4000));
        }
        comicPlayback.lastPanelRatio = panelRatio;
        var overallRatio = (panelIdx + panelRatio) / totalPanels;
        if (comicProgressFill) {
          comicProgressFill.style.width = (overallRatio * 100).toFixed(2) + "%";
        }
        comicPlayback.rafId = requestAnimationFrame(tickAudio);
      }

      function tryPlayCurrentAudio() {
        var playPromise = comicAudio.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(function () {
            if (token !== comicPlayback.runToken || state.currentScreen !== "comic") {
              return;
            }
            startSilentComicTimer(panelIdx, token, COMIC_PANEL_DURATION_MS, comicPlayback.lastPanelRatio);
          });
        }
      }

      comicAudio.onended = function () {
        advanceComicPanel(panelIdx, token);
      };

      comicAudio.onerror = function () {
        if (token !== comicPlayback.runToken || state.currentScreen !== "comic") {
          return;
        }
        audioCandidateIdx += 1;
        if (audioCandidateIdx < audioCandidates.length) {
          comicAudio.src = audioCandidates[audioCandidateIdx];
          tryPlayCurrentAudio();
          return;
        }
        startSilentComicTimer(panelIdx, token, COMIC_PANEL_DURATION_MS, comicPlayback.lastPanelRatio);
      };

      comicPlayback.rafId = requestAnimationFrame(tickAudio);
      tryPlayCurrentAudio();
    } else {
      startSilentComicTimer(panelIdx, token, COMIC_PANEL_DURATION_MS, 0);
    }
  }

  function renderComicScreen() {
    var val = content.values[state.currentValueIndex];
    var steps = getActiveSteps(val);
    var panels = (val.comicPanels || []).filter(function (item) {
      return getComicPanelSrc(item).length > 0;
    });

    comicIslandTitle.textContent = val.islandName;
    comicStepTrail.textContent = formatStepTrail(steps, "comic");

    if (panels.length === 0) {
      moveInIsland(1);
      return;
    }

    // 컷 전환 시 깜빡임이 없도록 이미지 미리 불러오기
    panels.forEach(function (item) {
      loadOptionalImage(getComicPanelSrc(item));
    });

    comicPlayback.panels = panels;
    comicPlayback.panelIdx = 0;
    comicPlayback.lastPanelRatio = 0;
    comicPlayback.valueName = val.name;

    if (comicProgressFill) {
      comicProgressFill.style.width = "0%";
    }

    var hasAnyAudio = panels.some(function (item) {
      return getComicPanelAudio(item).length > 0;
    });

    if (state.soundEnabled && hasAnyAudio && !state.audioUnlocked) {
      comicPlayback.waitingForStartTap = true;
      renderComicPanelVisual(0);
      if (comicBubble) {
        comicBubble.classList.add("hidden");
      }
      if (comicStartOverlay) {
        comicStartOverlay.classList.remove("hidden");
      }
    } else {
      comicPlayback.waitingForStartTap = false;
      if (comicStartOverlay) {
        comicStartOverlay.classList.add("hidden");
      }
      showComicPanel(0);
    }
  }

  // B. 핵심 가치 설명 렌더링
  function renderDescriptionScreen() {
    var idx = state.currentValueIndex;
    var val = content.values[idx];
    var steps = getActiveSteps(val);

    descIslandTitle.textContent = val.islandName;
    descStepTrail.textContent = formatStepTrail(steps, "description");
    populateBadgeElement(descBadgePreview, val, state.earnedBadges[idx]);
    descText.textContent = val.description || "(설명 자리)";

    if (hasValidMission(val)) {
      btnDescNext.textContent = "상황 미션 하러 가기 →";
    } else {
      btnDescNext.textContent = "약속하러 가기 →";
    }
  }

  // C. 상황 미션 렌더링 (모의 디벗 화면 체험)
  function renderMissionScreen() {
    var idx = state.currentValueIndex;
    var val = content.values[idx];
    var steps = getActiveSteps(val);
    var mission = val.mission;

    missionIslandTitle.textContent = val.islandName;
    missionStepTrail.textContent = formatStepTrail(steps, "mission");

    if (btnMissionPrev) {
      btnMissionPrev.textContent = hasValidComic(val) ? "← 만화 다시 보기" : "← 이전으로";
    }

    if (missionBadgePreview) {
      populateBadgeElement(missionBadgePreview, val, state.earnedBadges[idx]);
    }
    if (missionDescText) {
      missionDescText.textContent = val.description || "";
    }

    missionWorkspaceEl.innerHTML = "";
    if (!mission || !Array.isArray(mission.items)) {
      return;
    }

    if (missionTitleEl) {
      missionTitleEl.textContent = mission.title || "보물섬 상황 미션";
    }
    if (missionDeviceTitle) {
      missionDeviceTitle.textContent = mission.deviceTitle || "디벗 미션 화면";
    }
    if (missionSituationEl) {
      missionSituationEl.textContent = mission.situation || "";
    }
    if (missionInstructionEl) {
      missionInstructionEl.textContent = mission.instruction || "";
    }

    var alreadySolved = Boolean(state.missionSolved[idx]);
    btnMissionNext.disabled = !alreadySolved;

    function showHint(text) {
      missionFeedbackEl.className = "mission-feedback is-hint";
      missionFeedbackEl.textContent = "💭 " + (text || "한 번 더 생각해 볼까요?");
    }

    function showLearned() {
      missionFeedbackEl.className = "mission-feedback is-learned";
      missionFeedbackEl.textContent = "🌟 배운 점: " + (mission.learned || "잘했어요! 이제 약속을 체크하러 가요.");
    }

    function clearFeedback() {
      missionFeedbackEl.className = "mission-feedback";
      missionFeedbackEl.textContent = "";
    }

    function triggerShake(el) {
      el.classList.remove("is-wrong-shake");
      void el.offsetWidth;
      el.classList.add("is-wrong-shake");
    }

    function completeMission() {
      state.missionSolved[idx] = true;
      btnMissionNext.disabled = false;
      showLearned();
    }

    if (alreadySolved) {
      showLearned();
    } else {
      clearFeedback();
    }

    var items = mission.items;

    // 1. 순서 맞히기 (주도성)
    if (mission.type === "sequence") {
      var totalSteps = items.length;
      var nextOrder = alreadySolved ? totalSteps + 1 : 1;

      function updateSequenceProgress() {
        var doneCount = Math.min(totalSteps, nextOrder - 1);
        if (missionProgressChip) {
          missionProgressChip.textContent = doneCount + " / " + totalSteps + " 순서";
        }
      }

      updateSequenceProgress();

      var seqList = document.createElement("div");
      seqList.className = "mission-list-sequence";

      items.forEach(function (item) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mission-seq-btn";

        var numBadge = document.createElement("span");
        numBadge.className = "mission-seq-num";

        var emojiEl = document.createElement("span");
        emojiEl.className = "mission-item-emoji";
        emojiEl.textContent = item.emoji || "📌";

        var textEl = document.createElement("span");
        textEl.className = "mission-item-text";
        textEl.textContent = item.text;

        if (alreadySolved) {
          btn.classList.add("is-done");
          numBadge.textContent = String(item.correctOrder);
        } else {
          numBadge.textContent = "?";
        }

        btn.appendChild(numBadge);
        btn.appendChild(emojiEl);
        btn.appendChild(textEl);

        btn.addEventListener("click", function () {
          if (btn.classList.contains("is-done") || nextOrder > totalSteps) {
            return;
          }
          if (item.correctOrder === nextOrder) {
            btn.classList.add("is-done");
            numBadge.textContent = String(nextOrder);
            nextOrder += 1;
            clearFeedback();
            updateSequenceProgress();
            if (nextOrder > totalSteps) {
              completeMission();
            }
          } else {
            triggerShake(btn);
            showHint(mission.hint);
          }
        });

        seqList.appendChild(btn);
      });

      missionWorkspaceEl.appendChild(seqList);
      return;
    }

    // 2. 불필요한 알림 닫기 (합목적성)
    if (mission.type === "dismiss") {
      var totalDismiss = items.filter(function (it) {
        return Boolean(it.shouldDismiss);
      }).length;
      var dismissedCount = alreadySolved ? totalDismiss : 0;

      function updateDismissProgress() {
        if (missionProgressChip) {
          missionProgressChip.textContent = "닫은 알림 " + dismissedCount + " / " + totalDismiss;
        }
      }

      updateDismissProgress();

      var notifyList = document.createElement("div");
      notifyList.className = "mission-list-dismiss";

      items.forEach(function (item) {
        var row = document.createElement("div");
        row.className = "mission-notify-row";

        var emojiEl = document.createElement("span");
        emojiEl.className = "mission-item-emoji";
        emojiEl.textContent = item.emoji || "🔔";

        var textEl = document.createElement("span");
        textEl.className = "mission-item-text";
        textEl.textContent = item.text;

        var closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "mission-dismiss-btn";
        closeBtn.setAttribute("aria-label", item.text + " 알림 닫기");

        if (alreadySolved && item.shouldDismiss) {
          row.classList.add("is-dismissed");
          closeBtn.textContent = "닫음 ✓";
        } else {
          closeBtn.textContent = "✕";
        }

        closeBtn.addEventListener("click", function () {
          if (row.classList.contains("is-dismissed") || state.missionSolved[idx]) {
            return;
          }
          if (item.shouldDismiss) {
            row.classList.add("is-dismissed");
            closeBtn.textContent = "닫음 ✓";
            dismissedCount += 1;
            clearFeedback();
            updateDismissProgress();
            if (dismissedCount >= totalDismiss) {
              completeMission();
            }
          } else {
            triggerShake(row);
            showHint(mission.hint);
          }
        });

        row.appendChild(emojiEl);
        row.appendChild(textEl);
        row.appendChild(closeBtn);
        notifyList.appendChild(row);
      });

      missionWorkspaceEl.appendChild(notifyList);
      return;
    }

    // 3. 속상한 말을 다정한 말로 바꾸기 (포용성)
    if (mission.type === "rewrite") {
      var totalRewrite = items.filter(function (it) {
        return Boolean(it.shouldRewrite);
      }).length;
      var rewrittenCount = alreadySolved ? totalRewrite : 0;

      function updateRewriteProgress() {
        if (missionProgressChip) {
          missionProgressChip.textContent = "바꾼 말 " + rewrittenCount + " / " + totalRewrite;
        }
      }

      updateRewriteProgress();

      var chatList = document.createElement("div");
      chatList.className = "mission-list-rewrite";

      items.forEach(function (item) {
        var bubble = document.createElement("button");
        bubble.type = "button";
        bubble.className = "mission-chat-bubble";

        var avatarEl = document.createElement("span");
        avatarEl.className = "mission-chat-avatar";

        var bodyEl = document.createElement("span");
        bodyEl.className = "mission-chat-body";

        var textEl = document.createElement("span");
        textEl.className = "mission-item-text";

        var tagEl = document.createElement("span");
        tagEl.className = "mission-chat-tag hidden";
        tagEl.textContent = "다정하게 바꿨어요 ✓";

        if (alreadySolved && item.shouldRewrite) {
          bubble.classList.add("is-rewritten");
          avatarEl.textContent = item.revisedEmoji || "😊";
          textEl.textContent = item.revisedText || item.text;
          tagEl.classList.remove("hidden");
        } else {
          avatarEl.textContent = item.emoji || "💬";
          textEl.textContent = item.text;
        }

        bodyEl.appendChild(textEl);
        bodyEl.appendChild(tagEl);
        bubble.appendChild(avatarEl);
        bubble.appendChild(bodyEl);

        bubble.addEventListener("click", function () {
          if (bubble.classList.contains("is-rewritten") || state.missionSolved[idx]) {
            return;
          }
          if (item.shouldRewrite) {
            bubble.classList.add("is-rewritten");
            avatarEl.textContent = item.revisedEmoji || "😊";
            textEl.textContent = item.revisedText || item.text;
            tagEl.classList.remove("hidden");
            rewrittenCount += 1;
            clearFeedback();
            updateRewriteProgress();
            if (rewrittenCount >= totalRewrite) {
              completeMission();
            }
          } else {
            triggerShake(bubble);
            showHint(mission.hint);
          }
        });

        chatList.appendChild(bubble);
      });

      missionWorkspaceEl.appendChild(chatList);
      return;
    }

    // 4. 개인정보 가리기 (안전성)
    if (mission.type === "mask") {
      var totalMask = items.filter(function (it) {
        return Boolean(it.shouldMask);
      }).length;
      var maskedCount = alreadySolved ? totalMask : 0;

      function updateMaskProgress() {
        if (missionProgressChip) {
          missionProgressChip.textContent = "가린 정보 " + maskedCount + " / " + totalMask;
        }
      }

      updateMaskProgress();

      var boardBox = document.createElement("div");
      boardBox.className = "mission-mask-board";

      var boardHeader = document.createElement("div");
      boardHeader.className = "mission-mask-board-head";
      boardHeader.textContent = "📝 새 질문 글 작성 중 (누를 조각을 골라요)";
      boardBox.appendChild(boardHeader);

      var maskList = document.createElement("div");
      maskList.className = "mission-list-mask";

      items.forEach(function (item) {
        var chip = document.createElement("button");
        chip.type = "button";
        chip.className = "mission-mask-chip";

        var emojiEl = document.createElement("span");
        emojiEl.className = "mission-item-emoji";

        var textEl = document.createElement("span");
        textEl.className = "mission-item-text";

        var badgeEl = document.createElement("span");
        badgeEl.className = "mission-mask-badge hidden";
        badgeEl.textContent = "안전 보호 ✓";

        if (alreadySolved && item.shouldMask) {
          chip.classList.add("is-masked");
          emojiEl.textContent = "🔒";
          textEl.textContent = "개인정보 가림 완료";
          badgeEl.classList.remove("hidden");
        } else {
          emojiEl.textContent = item.emoji || "📌";
          textEl.textContent = item.text;
        }

        chip.appendChild(emojiEl);
        chip.appendChild(textEl);
        chip.appendChild(badgeEl);

        chip.addEventListener("click", function () {
          if (chip.classList.contains("is-masked") || state.missionSolved[idx]) {
            return;
          }
          if (item.shouldMask) {
            chip.classList.add("is-masked");
            emojiEl.textContent = "🔒";
            textEl.textContent = "개인정보 가림 완료";
            badgeEl.classList.remove("hidden");
            maskedCount += 1;
            clearFeedback();
            updateMaskProgress();
            if (maskedCount >= totalMask) {
              completeMission();
            }
          } else {
            triggerShake(chip);
            showHint(mission.hint);
          }
        });

        maskList.appendChild(chip);
      });

      boardBox.appendChild(maskList);
      missionWorkspaceEl.appendChild(boardBox);
      return;
    }

    // 5. 출처 스티커 붙이기 (투명성)
    if (mission.type === "sticker") {
      var totalStickers = items.filter(function (it) {
        return Boolean(it.needsSticker);
      }).length;
      var stickerCount = alreadySolved ? totalStickers : 0;

      function updateStickerProgress() {
        if (missionProgressChip) {
          missionProgressChip.textContent = "붙인 스티커 " + stickerCount + " / " + totalStickers;
        }
      }

      updateStickerProgress();

      var stickerGrid = document.createElement("div");
      stickerGrid.className = "mission-grid-sticker";

      items.forEach(function (item) {
        var card = document.createElement("button");
        card.type = "button";
        card.className = "mission-slide-card";

        var topRow = document.createElement("span");
        topRow.className = "mission-slide-top";

        var emojiEl = document.createElement("span");
        emojiEl.className = "mission-item-emoji";
        emojiEl.textContent = item.emoji || "📄";

        var slotEl = document.createElement("span");
        slotEl.className = "mission-sticker-slot";

        var textEl = document.createElement("span");
        textEl.className = "mission-item-text";
        textEl.textContent = item.text;

        if (alreadySolved && item.needsSticker) {
          card.classList.add("is-stamped");
          slotEl.textContent = "🏷️ 출처 표시";
        } else {
          slotEl.textContent = "스티커 자리";
        }

        topRow.appendChild(emojiEl);
        topRow.appendChild(slotEl);
        card.appendChild(topRow);
        card.appendChild(textEl);

        card.addEventListener("click", function () {
          if (card.classList.contains("is-stamped") || state.missionSolved[idx]) {
            return;
          }
          if (item.needsSticker) {
            card.classList.add("is-stamped");
            slotEl.textContent = "🏷️ 출처 표시";
            stickerCount += 1;
            clearFeedback();
            updateStickerProgress();
            if (stickerCount >= totalStickers) {
              completeMission();
            }
          } else {
            triggerShake(card);
            showHint(mission.hint);
          }
        });

        stickerGrid.appendChild(card);
      });

      missionWorkspaceEl.appendChild(stickerGrid);
    }
  }

  // D. 가치 설명 + 약속 체크 통합 화면 렌더링
  function renderPledgeScreen() {
    var idx = state.currentValueIndex;
    var val = content.values[idx];
    var steps = getActiveSteps(val);
    var pledges = val.pledges || [];

    pledgeIslandTitle.textContent = val.islandName;
    pledgeStepTrail.textContent = formatStepTrail(steps, "pledge");
    if (pledgeHeadingEl) {
      pledgeHeadingEl.textContent = val.name + " 알아보고 약속해요";
    }
    if (pledgeBadgePreview) {
      populateBadgeElement(pledgeBadgePreview, val, state.earnedBadges[idx]);
    }
    if (pledgeDescText) {
      pledgeDescText.textContent = val.description || "";
    }

    if (hasValidMission(val)) {
      btnPledgePrev.textContent = "← 미션 다시 보기";
    } else if (hasValidComic(val)) {
      btnPledgePrev.textContent = "← 만화 다시 보기";
    } else {
      btnPledgePrev.textContent = "← 이전으로";
    }

    pledgeListEl.innerHTML = "";
    pledges.forEach(function (pledgeItem, pIdx) {
      var isChecked = state.checkedPledges[idx][pIdx];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pledge-item" + (isChecked ? " is-checked" : "");
      btn.setAttribute("aria-pressed", isChecked ? "true" : "false");

      var box = document.createElement("span");
      box.className = "pledge-checkbox";
      box.setAttribute("aria-hidden", "true");
      box.textContent = "✓";

      var body = document.createElement("span");
      body.className = "pledge-item-body";

      var label = document.createElement("span");
      label.className = "pledge-item-text";
      label.textContent = getPledgeText(pledgeItem);
      body.appendChild(label);

      var sourceText = getPledgeSource(pledgeItem);
      if (sourceText) {
        var sourceEl = document.createElement("span");
        sourceEl.className = "pledge-item-source";
        sourceEl.textContent = sourceText;
        body.appendChild(sourceEl);
      }

      btn.appendChild(box);
      btn.appendChild(body);

      btn.addEventListener("click", function () {
        state.checkedPledges[idx][pIdx] = !state.checkedPledges[idx][pIdx];
        btn.classList.toggle("is-checked", state.checkedPledges[idx][pIdx]);
        btn.setAttribute("aria-pressed", state.checkedPledges[idx][pIdx] ? "true" : "false");
        updatePledgeProgress();
      });

      pledgeListEl.appendChild(btn);
    });

    updatePledgeProgress();
  }

  function updatePledgeProgress() {
    var idx = state.currentValueIndex;
    var checks = state.checkedPledges[idx] || [];
    var total = checks.length;
    var done = checks.filter(Boolean).length;

    pledgeCounterEl.textContent = done + " / " + total + " 완료";
    var allDone = total > 0 && done === total;
    btnPledgeNext.disabled = !allDone;
    pledgeHintEl.textContent = allDone
      ? "모든 약속을 체크했어요! 보물상자를 열어 보세요"
      : total + "가지를 모두 체크하면 보물상자가 열려요";
  }

  // E. 보물상자 열림 & 배지 획득 연출
  function renderBadgeScreen() {
    var idx = state.currentValueIndex;
    var val = content.values[idx];

    state.earnedBadges[idx] = true;
    renderTopTreasureDock();

    badgeIslandLabel.textContent = val.islandName + " 탐험 완료!";
    badgeCongratsTitle.textContent = "‘" + val.name + "’ 보물 배지를 얻었어요!";
    populateBadgeElement(earnedBadgeHero, val, true);

    var isLast = idx === content.values.length - 1;
    btnBadgeNext.textContent = isLast ? "황금 다짐서 만들기 →" : "다음 보물섬으로 →";

    // 보물상자 열림 애니메이션 재실행
    chestStage.classList.remove("is-open");
    void chestStage.offsetWidth;
    setTimeout(function () {
      if (state.currentScreen === "badge") {
        chestStage.classList.add("is-open");
        launchConfetti();
      }
    }, 150);
  }

  function launchConfetti() {
    confettiLayer.innerHTML = "";
    var colors = ["#0284C7", "#0D9488", "#F59E0B", "#38BDF8", "#F43F5E", "#10B981"];
    for (var i = 0; i < 36; i++) {
      var piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = Math.round(Math.random() * 96 + 2) + "%";
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.45).toFixed(2) + "s";
      piece.style.transform = "rotate(" + Math.round(Math.random() * 180) + "deg)";
      confettiLayer.appendChild(piece);
    }
  }

  // =========================================================================
  // 7. 다짐서 화면 & 손글씨 서명 패드 & PNG 생성
  // =========================================================================
  function getKoreanTodayString() {
    var now = new Date();
    return now.getFullYear() + "년 " + (now.getMonth() + 1) + "월 " + now.getDate() + "일";
  }

  function populateCertificateBody(badgesRow, allPledgesEl, dateEl, forceEarned) {
    if (dateEl) {
      dateEl.textContent = getKoreanTodayString();
    }

    if (badgesRow) {
      badgesRow.innerHTML = "";
      content.values.forEach(function (val, idx) {
        var badge = document.createElement("div");
        badge.className = "cert-mini-badge";
        populateBadgeElement(badge, val, forceEarned ? true : state.earnedBadges[idx]);
        badgesRow.appendChild(badge);
      });
    }

    if (allPledgesEl) {
      allPledgesEl.innerHTML = "";
      content.values.forEach(function (val) {
        var row = document.createElement("div");
        row.className = "cert-value-row";

        var nameEl = document.createElement("div");
        nameEl.className = "cert-value-name";
        nameEl.style.setProperty("--value-color", val.color || "#0284C7");
        nameEl.textContent = val.order + ". " + val.name;

        var ul = document.createElement("ul");
        ul.className = "cert-value-items";
        (val.pledges || []).forEach(function (pledgeItem) {
          var li = document.createElement("li");
          li.textContent = "✓ " + getPledgeText(pledgeItem);
          ul.appendChild(li);
        });

        row.appendChild(nameEl);
        row.appendChild(ul);
        allPledgesEl.appendChild(row);
      });
    }
  }

  function renderCertificateScreen() {
    certStatusMsg.textContent = "";
    populateCertificateBody(certBadgesRow, certAllPledges, certDateEl, false);
    requestAnimationFrame(resizeSignatureCanvas);
  }

  function renderSampleCertScreen() {
    populateCertificateBody(sampleCertBadgesRow, sampleCertAllPledges, sampleCertDateEl, true);
  }

  // =========================================================================
  // 7-2. A4 세로 스티커 모음 렌더링 (1. 실천 스티커 / 2. 디벗 부착용 스티커)
  // =========================================================================
  var stickersRendered = false;

  function setStickerTab(tabName) {
    if (stickerPreviewArea) {
      stickerPreviewArea.setAttribute("data-active-tab", tabName);
      stickerPreviewArea.scrollTop = 0;
    }
    stickerTabButtons.forEach(function (btn) {
      var isMatch = btn.getAttribute("data-sticker-tab") === tabName;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", isMatch ? "true" : "false");
    });
  }

  function renderStickersScreen() {
    if (stickersRendered) {
      return;
    }
    stickersRendered = true;

    // 1. 실천 스티커: 5열(5대 가치) × 6행 = 30매
    if (practiceStickerGrid) {
      practiceStickerGrid.innerHTML = "";
      var rowCount = 6;
      for (var r = 0; r < rowCount; r++) {
        content.values.forEach(function (val) {
          var card = document.createElement("div");
          card.className = "practice-sticker-item";
          card.style.setProperty("--sticker-color", val.color || "#0284C7");

          var badgeWrap = document.createElement("div");
          badgeWrap.className = "practice-sticker-badge";
          populateBadgeElement(badgeWrap, val, true);

          var label = document.createElement("span");
          label.className = "practice-sticker-label";
          label.textContent = val.name;

          card.appendChild(badgeWrap);
          card.appendChild(label);
          practiceStickerGrid.appendChild(card);
        });
      }
    }

    // 2. 디벗 부착용 스티커: 2열 × 5행 = 10매
    if (dibotStickerGrid) {
      dibotStickerGrid.innerHTML = "";
      var dibotCount = 10;
      for (var i = 0; i < dibotCount; i++) {
        var sticker = document.createElement("div");
        sticker.className = "dibot-sticker-card";

        var head = document.createElement("div");
        head.className = "dibot-sticker-head";

        var schoolWrap = document.createElement("div");
        schoolWrap.className = "dibot-sticker-school-wrap";

        var emblemEl = document.createElement("span");
        emblemEl.className = "emblem-slot emblem-slot-xs";
        renderEmblemInto(emblemEl);

        var schoolNameEl = document.createElement("span");
        schoolNameEl.className = "dibot-sticker-school";
        schoolNameEl.textContent = content.schoolName || "";

        schoolWrap.appendChild(emblemEl);
        schoolWrap.appendChild(schoolNameEl);

        var tagEl = document.createElement("span");
        tagEl.className = "dibot-sticker-tag";
        tagEl.textContent = "내 디벗 활용 약속";

        head.appendChild(schoolWrap);
        head.appendChild(tagEl);

        var badgesRow = document.createElement("div");
        badgesRow.className = "dibot-sticker-badges";

        content.values.forEach(function (val) {
          var col = document.createElement("div");
          col.className = "dibot-mini-badge-col";

          var miniBadge = document.createElement("div");
          miniBadge.className = "dibot-mini-badge";
          populateBadgeElement(miniBadge, val, true);

          var miniName = document.createElement("span");
          miniName.className = "dibot-mini-name";
          miniName.textContent = val.name;

          col.appendChild(miniBadge);
          col.appendChild(miniName);
          badgesRow.appendChild(col);
        });

        var fieldsRow = document.createElement("div");
        fieldsRow.className = "dibot-sticker-fields";
        fieldsRow.innerHTML =
          '<span class="dibot-field-group"><span class="dibot-blank-num"></span>학년</span>' +
          '<span class="dibot-field-group"><span class="dibot-blank-num"></span>반</span>' +
          '<span class="dibot-field-group"><span class="dibot-blank-num"></span>번</span>' +
          '<span class="dibot-field-group dibot-field-name">이름 <span class="dibot-blank-name"></span></span>';

        sticker.appendChild(head);
        sticker.appendChild(badgesRow);
        sticker.appendChild(fieldsRow);
        dibotStickerGrid.appendChild(sticker);
      }
    }
  }

  // 서명 패드 초기화
  var isDrawing = false;
  var sigCtx = signaturePad ? signaturePad.getContext("2d") : null;

  function resizeSignatureCanvas() {
    if (!signaturePad || !signatureBox || !sigCtx) {
      return;
    }
    var rect = signatureBox.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) {
      return;
    }

    // 기존 서명이 있으면 임시 저장
    var snapshot = null;
    if (state.hasSignature && signaturePad.width > 0 && signaturePad.height > 0) {
      snapshot = document.createElement("canvas");
      snapshot.width = signaturePad.width;
      snapshot.height = signaturePad.height;
      snapshot.getContext("2d").drawImage(signaturePad, 0, 0);
    }

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    signaturePad.width = Math.floor(rect.width * dpr);
    signaturePad.height = Math.floor(rect.height * dpr);
    sigCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sigCtx.lineCap = "round";
    sigCtx.lineJoin = "round";
    sigCtx.lineWidth = 3.5;
    sigCtx.strokeStyle = "#0F172A";

    if (snapshot) {
      sigCtx.drawImage(snapshot, 0, 0, rect.width, rect.height);
    }
  }

  function getPointerPos(e) {
    var rect = signaturePad.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  if (signaturePad && sigCtx) {
    signaturePad.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      if (signaturePad.setPointerCapture) {
        signaturePad.setPointerCapture(e.pointerId);
      }
      isDrawing = true;
      var pos = getPointerPos(e);
      sigCtx.beginPath();
      sigCtx.moveTo(pos.x, pos.y);
      sigCtx.lineTo(pos.x + 0.01, pos.y + 0.01);
      sigCtx.stroke();

      state.hasSignature = true;
      signaturePlaceholder.classList.add("hidden");
      if (signatureBox) {
        signatureBox.classList.remove("is-error");
      }
      certStatusMsg.textContent = "";
    });

    signaturePad.addEventListener("pointermove", function (e) {
      if (!isDrawing) {
        return;
      }
      e.preventDefault();
      var pos = getPointerPos(e);
      sigCtx.lineTo(pos.x, pos.y);
      sigCtx.stroke();
    });

    var endStroke = function () {
      if (isDrawing) {
        isDrawing = false;
        sigCtx.closePath();
      }
    };

    signaturePad.addEventListener("pointerup", endStroke);
    signaturePad.addEventListener("pointercancel", endStroke);
  }

  function clearSignature() {
    if (!signaturePad || !sigCtx) {
      return;
    }
    var rect = signaturePad.getBoundingClientRect();
    sigCtx.clearRect(0, 0, rect.width || signaturePad.width, rect.height || signaturePad.height);
    state.hasSignature = false;
    signaturePlaceholder.classList.remove("hidden");
  }

  window.addEventListener("resize", function () {
    if (state.currentScreen === "certificate") {
      resizeSignatureCanvas();
    }
  });

  // =========================================================================
  // 8. 고해상도 가로 상장 PNG 생성 및 내려받기
  // =========================================================================
  function loadOptionalImage(src) {
    return new Promise(function (resolve) {
      var candidates = getAssetCandidates(src);
      if (candidates.length === 0) {
        resolve(null);
        return;
      }
      var cIdx = 0;
      function tryNext() {
        if (cIdx >= candidates.length) {
          resolve(null);
          return;
        }
        var currentSrc = candidates[cIdx];
        var img = new Image();
        if (/^https?:/i.test(currentSrc)) {
          img.crossOrigin = "anonymous";
        }
        img.onload = function () {
          resolve(img);
        };
        img.onerror = function () {
          cIdx += 1;
          tryNext();
        };
        img.src = currentSrc;
      }
      tryNext();
    });
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function wrapCanvasText(ctx, text, maxWidth) {
    var chars = Array.from(String(text || ""));
    var lines = [];
    var line = "";
    for (var i = 0; i < chars.length; i++) {
      var testLine = line + chars[i];
      if (ctx.measureText(testLine).width > maxWidth && line.length > 0) {
        lines.push(line);
        line = chars[i];
      } else {
        line = testLine;
      }
    }
    if (line) {
      lines.push(line);
    }
    return lines;
  }

  function exportCertificatePng() {
    var studentName = (studentNameInput.value || "").trim();
    studentNameInput.classList.remove("is-error");
    if (signatureBox) {
      signatureBox.classList.remove("is-error");
    }

    if (!studentName && !state.hasSignature) {
      studentNameInput.classList.add("is-error");
      if (signatureBox) {
        signatureBox.classList.add("is-error");
      }
      certStatusMsg.textContent = "이름과 서명을 입력한 뒤 내려받을 수 있어요!";
      studentNameInput.focus();
      return;
    }

    if (!studentName) {
      studentNameInput.classList.add("is-error");
      certStatusMsg.textContent = "어린이 이름을 입력해 주세요!";
      studentNameInput.focus();
      return;
    }

    if (!state.hasSignature) {
      if (signatureBox) {
        signatureBox.classList.add("is-error");
      }
      certStatusMsg.textContent = "손글씨 서명을 그려 주세요!";
      return;
    }

    certStatusMsg.textContent = "";

    var imagePromises = [loadOptionalImage(content.emblemImage)].concat(
      content.values.map(function (v) {
        return loadOptionalImage(v.badgeImage);
      })
    );

    Promise.all([document.fonts ? document.fonts.ready : Promise.resolve(), Promise.all(imagePromises)])
      .then(function (results) {
        var loadedImages = results[1];
        var emblemImg = loadedImages[0];
        var badgeImgs = loadedImages.slice(1);

        var W = 1920;
        var H = 1200;
        var canvas = document.createElement("canvas");
        canvas.width = W;
        canvas.height = H;
        var ctx = canvas.getContext("2d");

        var displayFont = '"GmarketSans", "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
        var bodyFont = '"Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
        var primaryColor = (content.themeColors && content.themeColors.schoolPrimary) || "#0284C7";

        // 1) 황금 그라데이션 외곽 배경
        var goldGrad = ctx.createLinearGradient(0, 0, W, H);
        goldGrad.addColorStop(0, "#FEF08A");
        goldGrad.addColorStop(0.5, "#F59E0B");
        goldGrad.addColorStop(1, "#D97706");
        ctx.fillStyle = goldGrad;
        ctx.fillRect(0, 0, W, H);

        // 2) 상장 본지 (아이보리 화이트)
        drawRoundedRect(ctx, 36, 36, W - 72, H - 72, 28);
        ctx.fillStyle = "#FFFDF7";
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = "#B45309";
        ctx.stroke();

        // 장식용 안쪽 가는 황금선
        drawRoundedRect(ctx, 56, 56, W - 112, H - 112, 20);
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#F59E0B";
        ctx.stroke();

        // 3) 상단 헤더 영역
        // 교표 자리 (원형)
        ctx.save();
        ctx.beginPath();
        ctx.arc(140, 146, 46, 0, Math.PI * 2);
        ctx.closePath();
        if (emblemImg) {
          ctx.clip();
          ctx.drawImage(emblemImg, 94, 100, 92, 92);
        } else {
          ctx.fillStyle = "#E2E8F0";
          ctx.fill();
          ctx.lineWidth = 4;
          ctx.strokeStyle = "#94A3B8";
          ctx.stroke();
          ctx.fillStyle = "#475569";
          ctx.font = "700 22px " + displayFont;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(content.emblemPlaceholderText || "교표", 140, 146);
        }
        ctx.restore();

        // 학교명
        ctx.fillStyle = "#334155";
        ctx.font = "700 30px " + displayFont;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(content.schoolName, 206, 146);

        // 상장 제목
        var certTitle = (content.certificate && content.certificate.title) || "AI·에듀테크 활용 다짐서";
        ctx.fillStyle = "#92400E";
        ctx.font = "700 54px " + displayFont;
        ctx.textAlign = "center";
        ctx.fillText(certTitle, W / 2, 132);

        ctx.fillStyle = primaryColor;
        ctx.font = "700 26px " + bodyFont;
        ctx.fillText(content.appTitle, W / 2, 184);

        // 우측 상단 5개 배지
        var badgeStartX = W - 535;
        content.values.forEach(function (val, idx) {
          var bx = badgeStartX + idx * 96;
          var by = 146;
          var br = 42;
          if (badgeImgs[idx]) {
            ctx.drawImage(badgeImgs[idx], bx - br, by - br, br * 2, br * 2);
          } else {
            ctx.save();
            ctx.beginPath();
            ctx.arc(bx, by, 40, 0, Math.PI * 2);
            ctx.closePath();
            ctx.fillStyle = val.color || primaryColor;
            ctx.fill();
            ctx.fillStyle = "#FFFFFF";
            ctx.font = "700 18px " + displayFont;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(val.name, bx, by);
            ctx.restore();

            ctx.beginPath();
            ctx.arc(bx, by, 40, 0, Math.PI * 2);
            ctx.lineWidth = 4;
            ctx.strokeStyle = "#F59E0B";
            ctx.stroke();
          }
        });

        // 헤더 구분선
        ctx.beginPath();
        ctx.moveTo(96, 224);
        ctx.lineTo(W - 96, 224);
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#FDE68A";
        ctx.stroke();

        // 4) 좌측 영역: 약속한 모든 내용 (출처 없이 약속만)
        drawRoundedRect(ctx, 96, 252, 1080, 848, 22);
        ctx.fillStyle = "#FFFBEB";
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#FDE68A";
        ctx.stroke();

        ctx.fillStyle = "#78350F";
        ctx.font = "700 26px " + bodyFont;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        var intro = (content.certificate && content.certificate.introText) || "나는 다음의 약속을 소중히 지키겠습니다.";
        ctx.fillText(intro, 128, 294);

        var cardTop = 330;
        var cardGap = 14;
        var cardHeight = 142;

        content.values.forEach(function (val, idx) {
          var cy = cardTop + idx * (cardHeight + cardGap);
          drawRoundedRect(ctx, 124, cy, 1024, cardHeight, 16);
          ctx.fillStyle = "#FFFFFF";
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = "#FDE68A";
          ctx.stroke();

          // 가치명
          ctx.fillStyle = val.color || primaryColor;
          ctx.font = "700 28px " + displayFont;
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          ctx.fillText(val.order + ". " + val.name, 152, cy + cardHeight / 2);

          // 약속 3개 (긴 문장도 잘리지 않도록 폭에 맞춰 글자 크기 자동 조절, 출처 제외)
          ctx.fillStyle = "#0F172A";
          var pledges = val.pledges || [];
          var startPy = cy + 28;
          var lineStep = 38;
          pledges.forEach(function (pledgeItem, pIdx) {
            var fullLine = "✓ " + getPledgeText(pledgeItem);
            var fontSize = 22;
            ctx.font = "500 " + fontSize + "px " + bodyFont;
            while (fontSize > 14 && ctx.measureText(fullLine).width > 784) {
              fontSize -= 1;
              ctx.font = "500 " + fontSize + "px " + bodyFont;
            }
            ctx.fillText(fullLine, 340, startPy + pIdx * lineStep);
          });
        });

        // 5) 우측 영역: 날짜, 이름, 서명, 황금 인장
        var rx = 1214;
        var rw = 610;

        // 날짜 박스
        drawRoundedRect(ctx, rx, 252, rw, 86, 16);
        ctx.fillStyle = "#F8FAFC";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#E2E8F0";
        ctx.stroke();

        ctx.fillStyle = "#334155";
        ctx.font = "700 25px " + displayFont;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText("다짐한 날", rx + 26, 295);

        ctx.fillStyle = "#0F172A";
        ctx.font = "700 28px " + bodyFont;
        ctx.textAlign = "right";
        ctx.fillText(getKoreanTodayString(), rx + rw - 26, 295);

        // 이름
        ctx.fillStyle = "#334155";
        ctx.font = "700 26px " + displayFont;
        ctx.textAlign = "left";
        ctx.fillText("다짐하는 어린이 이름", rx, 384);

        drawRoundedRect(ctx, rx, 412, rw, 94, 18);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#CBD5E1";
        ctx.stroke();

        ctx.fillStyle = "#0F172A";
        ctx.font = "700 40px " + displayFont;
        ctx.textAlign = "center";
        ctx.fillText(studentName, rx + rw / 2, 459);

        // 서명
        ctx.fillStyle = "#334155";
        ctx.font = "700 26px " + displayFont;
        ctx.textAlign = "left";
        ctx.fillText("손글씨 서명", rx, 554);

        drawRoundedRect(ctx, rx, 582, rw, 310, 18);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
        ctx.setLineDash([10, 8]);
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#94A3B8";
        ctx.stroke();
        ctx.setLineDash([]);

        if (signaturePad && signaturePad.width > 0 && signaturePad.height > 0) {
          ctx.drawImage(signaturePad, rx + 18, 594, rw - 36, 286);
        }

        // 황금 인증 인장
        var sealX = rx + rw - 110;
        var sealY = 1006;
        ctx.save();
        ctx.translate(sealX, sealY);
        ctx.rotate(-0.14);
        ctx.beginPath();
        ctx.arc(0, 0, 82, 0, Math.PI * 2);
        ctx.fillStyle = "#FEF3C7";
        ctx.fill();
        ctx.lineWidth = 6;
        ctx.strokeStyle = "#D97706";
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, 70, 0, Math.PI * 2);
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#F59E0B";
        ctx.stroke();

        ctx.fillStyle = "#92400E";
        ctx.font = "700 24px " + displayFont;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        var sealLines = ((content.certificate && content.certificate.sealText) || "서울원광초\n약속 인증").split("\n");
        if (sealLines.length >= 2) {
          ctx.fillText(sealLines[0], 0, -16);
          ctx.fillText(sealLines[1], 0, 18);
        } else {
          ctx.fillText(sealLines[0], 0, 0);
        }
        ctx.restore();

        // 하단 학교 서명 라인
        ctx.fillStyle = "#475569";
        ctx.font = "700 28px " + displayFont;
        ctx.textAlign = "left";
        ctx.fillText(content.schoolName, rx, 1010);

        // PNG 다운로드 실행
        var fileName = (content.certificate && content.certificate.downloadFileName) || "AI에듀테크_활용약속_다짐서.png";
        var link = document.createElement("a");
        link.download = fileName;
        link.href = canvas.toDataURL("image/png");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
  }

  // =========================================================================
  // 9. 이벤트 연결 & 초기화
  // =========================================================================
  function resetAll() {
    state.currentValueIndex = 0;
    state.audioUnlocked = false;
    state.earnedBadges = content.values.map(function () {
      return false;
    });
    state.checkedPledges = content.values.map(function (val) {
      return (val.pledges || []).map(function () {
        return false;
      });
    });
    state.missionSolved = content.values.map(function () {
      return false;
    });
    if (studentNameInput) {
      studentNameInput.value = "";
      studentNameInput.classList.remove("is-error");
    }
    clearSignature();
    showScreen("start");
  }

  if (btnSoundToggle) {
    btnSoundToggle.addEventListener("click", function () {
      state.soundEnabled = !state.soundEnabled;
      updateSoundToggleUI();

      if (state.currentScreen === "comic") {
        if (comicPlayback.waitingForStartTap) {
          if (!state.soundEnabled) {
            comicPlayback.waitingForStartTap = false;
            if (comicStartOverlay) {
              comicStartOverlay.classList.add("hidden");
            }
            showComicPanel(0);
          }
        } else if (comicPlayback.panels.length > 0) {
          if (state.soundEnabled) {
            state.audioUnlocked = true;
            showComicPanel(comicPlayback.panelIdx);
          } else {
            var remainingMs = Math.max(1200, Math.round(COMIC_PANEL_DURATION_MS * (1 - comicPlayback.lastPanelRatio)));
            clearComicTimersAndAudio();
            startSilentComicTimer(
              comicPlayback.panelIdx,
              comicPlayback.runToken,
              remainingMs,
              comicPlayback.lastPanelRatio
            );
          }
        }
      }
    });
  }

  if (btnComicStartAudio) {
    btnComicStartAudio.addEventListener("click", function () {
      state.soundEnabled = true;
      state.audioUnlocked = true;
      comicPlayback.waitingForStartTap = false;
      updateSoundToggleUI();
      if (comicStartOverlay) {
        comicStartOverlay.classList.add("hidden");
      }
      showComicPanel(0);
    });
  }

  document.getElementById("btn-home-nav").addEventListener("click", function () {
    showScreen("start");
  });

  document.getElementById("btn-start-adventure").addEventListener("click", function () {
    enterIsland(0);
  });

  var btnViewSampleCert = document.getElementById("btn-view-sample-cert");
  if (btnViewSampleCert) {
    btnViewSampleCert.addEventListener("click", function () {
      showScreen("sample-cert");
    });
  }

  var btnViewStickers = document.getElementById("btn-view-stickers");
  if (btnViewStickers) {
    btnViewStickers.addEventListener("click", function () {
      showScreen("stickers");
    });
  }

  var btnSampleBack = document.getElementById("btn-sample-back");
  if (btnSampleBack) {
    btnSampleBack.addEventListener("click", function () {
      showScreen("start");
    });
  }

  var btnSampleStart = document.getElementById("btn-sample-start");
  if (btnSampleStart) {
    btnSampleStart.addEventListener("click", function () {
      enterIsland(0);
    });
  }

  var btnStickersBack = document.getElementById("btn-stickers-back");
  if (btnStickersBack) {
    btnStickersBack.addEventListener("click", function () {
      showScreen("start");
    });
  }

  var btnPrintStickers = document.getElementById("btn-print-stickers");
  if (btnPrintStickers) {
    btnPrintStickers.addEventListener("click", function () {
      window.print();
    });
  }

  stickerTabButtons.forEach(function (tabBtn) {
    tabBtn.addEventListener("click", function () {
      var targetTab = tabBtn.getAttribute("data-sticker-tab") || "practice";
      setStickerTab(targetTab);
    });
  });

  document.getElementById("btn-desc-prev").addEventListener("click", function () {
    moveInIsland(-1);
  });
  document.getElementById("btn-desc-next").addEventListener("click", function () {
    moveInIsland(1);
  });

  document.getElementById("btn-mission-prev").addEventListener("click", function () {
    moveInIsland(-1);
  });
  document.getElementById("btn-mission-next").addEventListener("click", function () {
    moveInIsland(1);
  });

  btnPledgePrev.addEventListener("click", function () {
    moveInIsland(-1);
  });
  btnPledgeNext.addEventListener("click", function () {
    moveInIsland(1);
  });

  btnBadgeNext.addEventListener("click", function () {
    moveInIsland(1);
  });

  document.getElementById("btn-clear-sign").addEventListener("click", clearSignature);
  document.getElementById("btn-download-png").addEventListener("click", exportCertificatePng);
  document.getElementById("btn-cert-back").addEventListener("click", function () {
    state.currentValueIndex = content.values.length - 1;
    showScreen("badge");
  });
  document.getElementById("btn-restart").addEventListener("click", resetAll);

  if (studentNameInput) {
    studentNameInput.addEventListener("input", function () {
      studentNameInput.classList.remove("is-error");
      certStatusMsg.textContent = "";
    });
  }

  // 앱 시작
  applyContentSettings();
  updateSoundToggleUI();
  showScreen("start");
})();
