/* ═══════════════════════════════════════════════════════════
   CITIZEN PORTAL — citizen.js
   JanPriority — All JavaScript logic for citizen portal
   ═══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ── State ──
  let activeMode = 'text';
  let isRecording = false;
  let recognition = null;
  let voiceTranscript = '';
  let photoFile = null;
  let photoDescription = '';
  let map = null;
  let marker = null;
  let modalTimer = null;

  // ── Initialization ──
  document.addEventListener('DOMContentLoaded', () => {
    setupLangSwitcher();
    setupInputTabs();
    setupVoiceInput();
    setupPhotoUpload();
    setupLocationMap();
    populateWardSelect();
    populateCategorySelect();
    setupFormSubmission();
    setupCharCount();
    setupHamburger();
    animateStats();
    createParticles();
    setupUrgencyPills();
  });

  // ═══════════════════════════════════════════════════════
  // LANGUAGE SWITCHER
  // ═══════════════════════════════════════════════════════
  function setupLangSwitcher() {
    const buttons = document.querySelectorAll('.lang-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;

        // Update active state
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Switch language
        if (window.i18n) {
          window.i18n.setLang(lang);
          applyTranslations();

          // Repopulate dropdowns with translated text
          populateCategorySelect();
          populateWardSelect();
        }

        // Update speech recognition language
        if (recognition && window.i18n) {
          recognition.lang = window.i18n.speechLangCodes[lang] || 'en-IN';
        }
      });
    });

    // Initial translations
    if (window.i18n) {
      window.i18n.init();
      applyTranslations();
    }
  }

  function applyTranslations() {
    if (!window.i18n) return;

    // Translate data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const translated = window.i18n.t(key);
      if (translated) el.textContent = translated;
    });

    // Translate placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const translated = window.i18n.t(key);
      if (translated) el.placeholder = translated;
    });
  }

  // ═══════════════════════════════════════════════════════
  // INPUT MODE TABS
  // ═══════════════════════════════════════════════════════
  function setupInputTabs() {
    const tabs = document.querySelectorAll('.input-tab');
    const panels = document.querySelectorAll('.input-panel');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const mode = tab.dataset.mode;
        activeMode = mode;

        // Update tab states
        tabs.forEach(t => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        // Update panel visibility
        panels.forEach(p => p.classList.remove('active'));
        const targetPanel = document.getElementById('panel' + mode.charAt(0).toUpperCase() + mode.slice(1));
        if (targetPanel) targetPanel.classList.add('active');

        // Stop recording if switching away from voice
        if (mode !== 'voice' && isRecording) {
          stopRecording();
        }
      });
    });
  }

  // ═══════════════════════════════════════════════════════
  // VOICE INPUT
  // ═══════════════════════════════════════════════════════
  function setupVoiceInput() {
    const recordBtn = document.getElementById('voiceRecordBtn');
    const statusEl = document.getElementById('voiceStatus');
    const transcriptEl = document.getElementById('voiceTranscript');
    const unsupportedEl = document.getElementById('voiceUnsupported');

    // Check support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      recordBtn.style.opacity = '0.5';
      recordBtn.style.cursor = 'not-allowed';
      unsupportedEl.classList.remove('hidden');
      recordBtn.addEventListener('click', () => {
        unsupportedEl.classList.remove('hidden');
      });
      return;
    }

    // Create recognition instance
    recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;

    const currentLang = window.i18n ? window.i18n.currentLang : 'en';
    const langCodes = window.i18n ? window.i18n.speechLangCodes : { en: 'en-IN' };
    recognition.lang = langCodes[currentLang] || 'en-IN';

    recognition.onresult = (event) => {
      let interim = '';
      let final = '';

      for (let i = 0; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          final += result[0].transcript + ' ';
        } else {
          interim += result[0].transcript;
        }
      }

      voiceTranscript = final.trim();
      const displayText = voiceTranscript + (interim ? ' <span style="opacity:0.5">' + interim + '</span>' : '');
      transcriptEl.innerHTML = displayText || '<p class="transcript-placeholder">Listening...</p>';
    };

    recognition.onerror = (event) => {
      console.warn('Speech recognition error:', event.error);
      if (event.error === 'not-allowed') {
        statusEl.textContent = 'Microphone access denied. Please enable it in browser settings.';
      }
      stopRecording();
    };

    recognition.onend = () => {
      if (isRecording) {
        // Auto-restart if still recording (browser may auto-stop)
        try {
          recognition.start();
        } catch (e) {
          stopRecording();
        }
      }
    };

    recordBtn.addEventListener('click', () => {
      if (isRecording) {
        stopRecording();
      } else {
        startRecording();
      }
    });
  }

  function startRecording() {
    if (!recognition) return;

    const recordBtn = document.getElementById('voiceRecordBtn');
    const statusEl = document.getElementById('voiceStatus');
    const transcriptEl = document.getElementById('voiceTranscript');

    isRecording = true;
    voiceTranscript = '';
    transcriptEl.innerHTML = '<p class="transcript-placeholder">Listening...</p>';
    recordBtn.classList.add('recording');

    const statusText = window.i18n ? window.i18n.t('voice_recording') : 'Recording... Tap to stop';
    statusEl.textContent = statusText || 'Recording... Tap to stop';

    try {
      recognition.start();
    } catch (e) {
      console.warn('Recognition start error:', e);
      stopRecording();
    }
  }

  function stopRecording() {
    const recordBtn = document.getElementById('voiceRecordBtn');
    const statusEl = document.getElementById('voiceStatus');

    isRecording = false;
    recordBtn.classList.remove('recording');

    const statusText = window.i18n ? window.i18n.t('voice_tap_start') : 'Tap to start recording';
    statusEl.textContent = statusText || 'Tap to start recording';

    if (recognition) {
      try {
        recognition.stop();
      } catch (e) {
        // Ignore
      }
    }

    // Copy transcript to main textarea
    if (voiceTranscript) {
      const textarea = document.getElementById('suggestionText');
      textarea.value = voiceTranscript;
      updateCharCount();
    }
  }

  // ═══════════════════════════════════════════════════════
  // PHOTO UPLOAD
  // ═══════════════════════════════════════════════════════
  function setupPhotoUpload() {
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('photoInput');
    const preview = document.getElementById('photoPreview');
    const previewImg = document.getElementById('previewImage');
    const removeBtn = document.getElementById('removePhotoBtn');
    const aiDesc = document.getElementById('aiDescription');
    const descText = document.getElementById('photoDescText');
    const dropContent = document.getElementById('dropZoneContent');

    // File input change
    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handlePhotoFile(e.target.files[0]);
      }
    });

    // Drag and drop
    dropZone.addEventListener('dragenter', (e) => {
      e.preventDefault();
      dropZone.classList.add('drag-over');
    });

    dropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropZone.classList.add('drag-over');
    });

    dropZone.addEventListener('dragleave', (e) => {
      e.preventDefault();
      dropZone.classList.remove('drag-over');
    });

    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('drag-over');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handlePhotoFile(e.dataTransfer.files[0]);
      }
    });

    // Remove photo
    removeBtn.addEventListener('click', () => {
      photoFile = null;
      photoDescription = '';
      preview.classList.add('hidden');
      aiDesc.classList.add('hidden');
      dropZone.classList.remove('hidden');
      fileInput.value = '';
    });
  }

  function handlePhotoFile(file) {
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be under 10MB.');
      return;
    }

    photoFile = file;

    const reader = new FileReader();
    reader.onload = (e) => {
      const previewImg = document.getElementById('previewImage');
      const preview = document.getElementById('photoPreview');
      const dropZone = document.getElementById('dropZone');
      const aiDesc = document.getElementById('aiDescription');
      const descText = document.getElementById('photoDescText');

      previewImg.src = e.target.result;
      preview.classList.remove('hidden');
      dropZone.classList.add('hidden');
      aiDesc.classList.remove('hidden');

      // Simulate AI description
      const categorySelect = document.getElementById('categorySelect');
      const category = categorySelect.value || 'infrastructure';
      photoDescription = generatePhotoDescription(category);
      descText.value = photoDescription;
    };
    reader.readAsDataURL(file);
  }

  function generatePhotoDescription(category) {
    const descriptions = {
      roads: 'Photo shows a road section that appears to need maintenance or development work. Visible surface degradation and potential drainage issues in the area.',
      water: 'Photo depicts a water-related concern in the area. The image suggests possible issues with water supply infrastructure or drainage systems.',
      healthcare: 'Photo shows a healthcare-related facility or area. The image indicates potential need for medical infrastructure improvements.',
      education: 'Photo captures an educational facility or area that may benefit from development attention and infrastructure upgrades.',
      sanitation: 'Photo documents a sanitation concern. The image reveals areas where waste management or sewage infrastructure improvements may be needed.',
      electricity: 'Photo shows an area with electrical infrastructure concerns. Visible elements suggest need for power supply improvements or safety upgrades.',
      employment: 'Photo depicts an area or facility related to local employment opportunities. The image suggests potential for economic development initiatives.',
      housing: 'Photo shows housing or residential area conditions that may require development attention or improvement programs.',
    };
    return descriptions[category] || 'Photo shows an area in the constituency that may benefit from development attention. The image documents current conditions for review.';
  }

  // ═══════════════════════════════════════════════════════
  // LOCATION MAP
  // ═══════════════════════════════════════════════════════
  function setupLocationMap() {
    const defaultLat = 28.6200;
    const defaultLng = 77.2100;

    map = L.map('locationMap', {
      center: [defaultLat, defaultLng],
      zoom: 13,
      zoomControl: true,
      attributionControl: true
    });

    // OpenStreetMap tiles (dark filter applied via CSS)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
      maxZoom: 19
    }).addTo(map);

    // Draggable marker
    marker = L.marker([defaultLat, defaultLng], {
      draggable: true,
      autoPan: true
    }).addTo(map);

    marker.bindPopup('📍 Drag to set location').openPopup();

    // Update coordinates on drag
    marker.on('dragend', () => {
      const pos = marker.getLatLng();
      document.getElementById('locationLat').value = pos.lat.toFixed(6);
      document.getElementById('locationLng').value = pos.lng.toFixed(6);
    });

    // Click to move marker
    map.on('click', (e) => {
      marker.setLatLng(e.latlng);
      document.getElementById('locationLat').value = e.latlng.lat.toFixed(6);
      document.getElementById('locationLng').value = e.latlng.lng.toFixed(6);
    });

    // Add ward center indicators
    if (window.JanPriority) {
      const wards = window.JanPriority.getWards();
      wards.forEach(ward => {
        L.circleMarker([ward.lat, ward.lng], {
          radius: 6,
          fillColor: '#14b8a6',
          fillOpacity: 0.3,
          color: '#14b8a6',
          weight: 1,
          opacity: 0.5
        })
          .bindPopup(`<strong>${ward.name}</strong>`)
          .addTo(map);
      });
    }

    // Fix map rendering in hidden containers
    setTimeout(() => {
      map.invalidateSize();
    }, 300);
  }

  // ═══════════════════════════════════════════════════════
  // POPULATE DROPDOWNS
  // ═══════════════════════════════════════════════════════
  function populateWardSelect() {
    const select = document.getElementById('wardSelect');
    const currentValue = select.value;

    // Keep first option (placeholder)
    while (select.options.length > 1) {
      select.remove(1);
    }

    if (window.JanPriority) {
      const wards = window.JanPriority.getWards();
      wards.forEach(ward => {
        const option = document.createElement('option');
        option.value = ward.id;
        option.textContent = ward.name;
        option.dataset.lat = ward.lat;
        option.dataset.lng = ward.lng;
        select.appendChild(option);
      });
    }

    // Restore selection if possible
    if (currentValue) select.value = currentValue;

    // Pan map on ward change
    select.addEventListener('change', (e) => {
      const selected = select.options[select.selectedIndex];
      if (selected && selected.dataset.lat) {
        const lat = parseFloat(selected.dataset.lat);
        const lng = parseFloat(selected.dataset.lng);
        if (map && marker) {
          map.panTo([lat, lng], { animate: true });
          marker.setLatLng([lat, lng]);
          document.getElementById('locationLat').value = lat.toFixed(6);
          document.getElementById('locationLng').value = lng.toFixed(6);
        }
      }
    });
  }

  function populateCategorySelect() {
    const select = document.getElementById('categorySelect');
    const currentValue = select.value;

    // Keep first option (placeholder)
    while (select.options.length > 1) {
      select.remove(1);
    }

    if (window.JanPriority) {
      const categories = window.JanPriority.CATEGORIES;
      categories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.id;
        const icon = window.JanPriority.getCategoryIcon(cat.id);
        const label = window.i18n ? window.i18n.t('cat_' + cat.id) : cat.name;
        option.textContent = icon + ' ' + (label || cat.name);
        select.appendChild(option);
      });
    }

    if (currentValue) select.value = currentValue;
  }

  // ═══════════════════════════════════════════════════════
  // CHARACTER COUNT
  // ═══════════════════════════════════════════════════════
  function setupCharCount() {
    const textarea = document.getElementById('suggestionText');
    const counter = document.getElementById('charCount');

    textarea.addEventListener('input', updateCharCount);
  }

  function updateCharCount() {
    const textarea = document.getElementById('suggestionText');
    const counter = document.getElementById('charCount');
    counter.textContent = textarea.value.length;
  }

  // ═══════════════════════════════════════════════════════
  // URGENCY PILLS
  // ═══════════════════════════════════════════════════════
  function setupUrgencyPills() {
    const pills = document.querySelectorAll('.urgency-pill');
    pills.forEach(pill => {
      const radio = pill.querySelector('input[type="radio"]');
      radio.addEventListener('change', () => {
        pills.forEach(p => p.classList.remove('selected'));
        if (radio.checked) {
          pill.classList.add('selected');
        }
      });
    });
  }

  // ═══════════════════════════════════════════════════════
  // HAMBURGER MENU
  // ═══════════════════════════════════════════════════════
  function setupHamburger() {
    const hamburger = document.getElementById('navHamburger');
    const navLinks = document.getElementById('navLinks');

    if (hamburger && navLinks) {
      hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        hamburger.classList.toggle('active');
      });
    }
  }

  // ═══════════════════════════════════════════════════════
  // FORM SUBMISSION
  // ═══════════════════════════════════════════════════════
  function setupFormSubmission() {
    const form = document.getElementById('submissionForm');

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Get form data
      const text = document.getElementById('suggestionText').value.trim();
      const category = document.getElementById('categorySelect').value;
      const ward = document.getElementById('wardSelect');
      const wardId = ward.value;
      const wardName = ward.options[ward.selectedIndex] ? ward.options[ward.selectedIndex].textContent : '';
      const urgency = document.querySelector('input[name="urgency"]:checked');
      const lat = document.getElementById('locationLat').value;
      const lng = document.getElementById('locationLng').value;

      // Validate
      if (activeMode === 'text' && !text) {
        shakeElement(document.getElementById('suggestionText'));
        document.getElementById('suggestionText').focus();
        return;
      }

      if (activeMode === 'voice' && !voiceTranscript && !text) {
        const statusEl = document.getElementById('voiceStatus');
        statusEl.textContent = window.i18n ? window.i18n.t('voice_no_transcript') || 'Please record your suggestion first' : 'Please record your suggestion first';
        return;
      }

      if (activeMode === 'photo' && !photoFile) {
        shakeElement(document.getElementById('dropZone'));
        return;
      }

      if (!category) {
        shakeElement(document.getElementById('categorySelect'));
        document.getElementById('categorySelect').focus();
        return;
      }

      if (!wardId) {
        shakeElement(document.getElementById('wardSelect'));
        document.getElementById('wardSelect').focus();
        return;
      }

      // Build submission object
      const submission = {
        id: window.JanPriority ? window.JanPriority.generateId() : 'JP-' + Date.now().toString(36).toUpperCase(),
        text: text || voiceTranscript || photoDescription,
        category: category,
        urgency: urgency ? urgency.value : 'medium',
        ward: wardName,
        wardId: wardId,
        lat: parseFloat(lat),
        lng: parseFloat(lng),
        language: window.i18n ? window.i18n.currentLang : 'en',
        mode: activeMode,
        photoDescription: activeMode === 'photo' ? photoDescription : null,
        timestamp: new Date().toISOString(),
        status: 'new'
      };

      // Show loading state
      const submitBtn = document.getElementById('submitBtn');
      const btnText = submitBtn.querySelector('.btn-text');
      const btnIcon = submitBtn.querySelector('.btn-icon');
      const btnLoader = document.getElementById('submitLoader');

      btnText.classList.add('hidden');
      btnIcon.classList.add('hidden');
      btnLoader.classList.remove('hidden');
      submitBtn.disabled = true;

      // Simulate short delay for visual effect
      setTimeout(() => {
        // Save submission
        if (window.JanPriority) {
          window.JanPriority.addSubmission(submission);
        }

        // Reset button
        btnText.classList.remove('hidden');
        btnIcon.classList.remove('hidden');
        btnLoader.classList.add('hidden');
        submitBtn.disabled = false;

        // Show success modal
        showSuccessModal(submission.id);

        // Update stats
        animateStats();
      }, 800);
    });
  }

  function shakeElement(el) {
    el.style.animation = 'none';
    el.offsetHeight; // Trigger reflow
    el.style.animation = 'shake 0.5s ease';
    el.style.borderColor = 'var(--accent-rose)';
    setTimeout(() => {
      el.style.borderColor = '';
      el.style.animation = '';
    }, 2000);
  }

  // ═══════════════════════════════════════════════════════
  // SUCCESS MODAL
  // ═══════════════════════════════════════════════════════
  function showSuccessModal(trackingId) {
    const modal = document.getElementById('successModal');
    const badge = document.getElementById('trackingIdBadge');

    badge.textContent = trackingId;
    modal.classList.add('active');

    // Clear any existing timer
    if (modalTimer) clearTimeout(modalTimer);

    // Auto-close after 5 seconds
    modalTimer = setTimeout(() => {
      hideModal();
    }, 5000);
  }

  function hideModal() {
    const modal = document.getElementById('successModal');
    modal.classList.remove('active');
    if (modalTimer) clearTimeout(modalTimer);
    resetForm();
  }

  // Close modal handlers
  document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('successModal');
    const anotherBtn = document.getElementById('submitAnotherBtn');

    // Close on backdrop click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        hideModal();
      }
    });

    // Submit another
    anotherBtn.addEventListener('click', () => {
      hideModal();
    });
  });

  // ═══════════════════════════════════════════════════════
  // RESET FORM
  // ═══════════════════════════════════════════════════════
  function resetForm() {
    // Clear text
    document.getElementById('suggestionText').value = '';
    updateCharCount();

    // Reset to text tab
    const textTab = document.getElementById('tabText');
    if (textTab) textTab.click();
    activeMode = 'text';

    // Reset voice
    voiceTranscript = '';
    const transcriptEl = document.getElementById('voiceTranscript');
    if (transcriptEl) {
      const placeholder = window.i18n ? window.i18n.t('voice_transcript_placeholder') : 'Your speech will appear here...';
      transcriptEl.innerHTML = '<p class="transcript-placeholder">' + (placeholder || 'Your speech will appear here...') + '</p>';
    }

    // Reset photo
    photoFile = null;
    photoDescription = '';
    const preview = document.getElementById('photoPreview');
    const aiDesc = document.getElementById('aiDescription');
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('photoInput');
    if (preview) preview.classList.add('hidden');
    if (aiDesc) aiDesc.classList.add('hidden');
    if (dropZone) dropZone.classList.remove('hidden');
    if (fileInput) fileInput.value = '';

    // Reset category
    document.getElementById('categorySelect').value = '';

    // Reset urgency to medium
    const mediumRadio = document.getElementById('urgencyMedium');
    if (mediumRadio) {
      mediumRadio.checked = true;
      document.querySelectorAll('.urgency-pill').forEach(p => p.classList.remove('selected'));
      mediumRadio.closest('.urgency-pill').classList.add('selected');
    }

    // Reset ward
    document.getElementById('wardSelect').value = '';

    // Reset map marker to center
    if (map && marker) {
      const center = [28.6200, 77.2100];
      marker.setLatLng(center);
      map.panTo(center, { animate: true });
      document.getElementById('locationLat').value = '28.620000';
      document.getElementById('locationLng').value = '77.210000';
    }
  }

  // ═══════════════════════════════════════════════════════
  // HERO STATS ANIMATION
  // ═══════════════════════════════════════════════════════
  function animateStats() {
    // Update suggestion count from data
    const statSuggestions = document.getElementById('statSuggestions');
    if (window.JanPriority) {
      const count = window.JanPriority.getSubmissions().length;
      statSuggestions.dataset.target = count;
    }

    // Animate all stat numbers
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(el => {
      const target = parseInt(el.dataset.target) || 0;
      animateCountUp(el, target, 2000);
    });
  }

  function animateCountUp(element, target, duration) {
    const start = parseInt(element.textContent) || 0;
    if (start === target) return;

    const startTime = performance.now();
    const diff = target - start;

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + diff * eased);

      element.textContent = current + (target > 10 ? '+' : '');

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  // ═══════════════════════════════════════════════════════
  // HERO PARTICLES
  // ═══════════════════════════════════════════════════════
  function createParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;

    const particleCount = 20;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'hero-particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (6 + Math.random() * 10) + 's';
      particle.style.animationDelay = -(Math.random() * 16) + 's';
      particle.style.width = (2 + Math.random() * 3) + 'px';
      particle.style.height = particle.style.width;
      container.appendChild(particle);
    }
  }

  // ═══════════════════════════════════════════════════════
  // SHAKE ANIMATION (via CSS)
  // ═══════════════════════════════════════════════════════
  // Add shake keyframe dynamically
  const shakeStyle = document.createElement('style');
  shakeStyle.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
      20%, 40%, 60%, 80% { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(shakeStyle);

})();
