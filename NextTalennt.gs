<!DOCTYPE html>
<html>
<head>
  <base target="_top">
  <meta charset="utf-8">
  <title>NextTalent</title>
  <style>
    /* ธีมหลัก */
    :root {
      --primary: #ea580c;
      --primary-light: #f59e0b;
      --bg: #fff7ed;
      --text-muted: #78716c;
      --border: #fed7aa;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: var(--bg); color: #292524;
    }
    .container { max-width: 900px; margin: 0 auto; padding: 20px; }

    /* Navigation */
    nav {
      background: #fff;
      border-bottom: 1px solid var(--border);
      padding: 10px 20px;
      display: flex;
      gap: 15px;
    }
    nav button {
      background: none;
      border: none;
      padding: 8px 16px;
      font-size: 1rem;
      font-weight: 600;
      color: #57534e;
      cursor: pointer;
      border-radius: 8px;
      transition: 0.2s;
    }
    nav button.active { color: var(--primary); background: #ffedd5; }

    .view { display: none; }
    .view.active { display: block; }

    /* Badge Shelf */
    .badge-shelf { display: flex; gap: 16px; margin: 16px 0; }
    .badge-slot { display: flex; flex-direction: column; align-items: center; gap: 4px; width: 72px; }
    .badge-slot svg { width: 48px; height: 48px; }
    .badge-slot .badge-label { font-size: 0.7rem; text-align: center; color: var(--text-muted); }
    .badge-icon.locked path { fill: #e7e5e4; }
    .badge-icon.unlocked path { fill: var(--badge-color); }
    .pending-xp { color: var(--primary); font-weight: 600; font-size: 0.85rem; }
    .special-list { display: flex; flex-direction: column; gap: 12px; margin: 12px 0; }
    .special-block {
      background: #fff7ed;
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 10px 12px;
    }
    .special-header { font-size: 0.875rem; margin-bottom: 6px; }
    .special-block .badge-shelf { gap: 10px; margin: 6px 0 0; }
    .special-block .badge-slot { width: 56px; }
    .special-block .badge-slot svg { width: 32px; height: 32px; }

    .xp-popup {
      position: fixed; top: 50%; left: 50%;
      transform: translate(-50%, -50%) scale(0.5);
      background: linear-gradient(135deg, #f59e0b, #ea580c);
      color: #fff; font-weight: 800; font-size: 2rem;
      padding: 20px 36px; border-radius: 16px;
      box-shadow: 0 10px 30px rgba(234,88,12,0.4);
      opacity: 0; pointer-events: none; z-index: 1000;
    }
    .xp-popup.show { animation: xpPopIn 1.6s ease forwards; }
    @keyframes xpPopIn {
      0%   { opacity: 0; transform: translate(-50%, -50%) scale(0.3) rotate(-8deg); }
      15%  { opacity: 1; transform: translate(-50%, -50%) scale(1.15) rotate(3deg); }
      30%  { opacity: 1; transform: translate(-50%, -50%) scale(1) rotate(0deg); }
      75%  { opacity: 1; transform: translate(-50%, -55%) scale(1); }
      100% { opacity: 0; transform: translate(-50%, -70%) scale(0.9); }
    }
  </style>
</head>
<body>

  <!-- Navigation Bar (shared) -->
  <nav>
    <button id="navHome" class="active" onclick="switchView('home')">🏠 หน้าหลัก</button>
    <button id="navAdmin" onclick="switchView('admin')">⚙️ Admin (Part 2)</button>
    <button id="navSearch" onclick="switchView('search')">🔍 ค้นหา (Part 2)</button>
  </nav>

  <div class="container">
    <!-- ========== View หน้าหลัก (Home) ========== -->
    <div id="view-home" class="view active">
      <select id="userSelect"></select>

      <div id="userCard"></div>
      <div id="specialList" class="special-list"></div>

      <div style="margin-top: 20px;">
        <input type="file" id="pdfFile" accept="application/pdf">
        <button onclick="analyzeCertificate()">อัพโหลดและวิเคราะห์</button>
        <div id="analyzeResult"></div>
        <button id="submitBtn" style="display:none" onclick="submitResult()">ส่งผล</button>
      </div>

      <div id="submissionsList"></div>
    </div>

    <!-- ========== View Admin (Placeholder) ========== -->
    <div id="view-admin" class="view">
      <h2>หน้า Admin</h2>
      <p>กำลังพัฒนาใน Part 2</p>
    </div>

    <!-- ========== View ค้นหา (Placeholder) ========== -->
    <div id="view-search" class="view">
      <h2>ค้นหา</h2>
      <p>กำลังพัฒนาใน Part 2</p>
    </div>
  </div>

  <!-- POPUP XP Animation -->
  <div id="xpPopup" class="xp-popup"></div>

  <script>
    // ----- View Switching -----
    function switchView(viewName) {
      document.querySelectorAll('.view').forEach(el => el.classList.remove('active'));
      document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
      document.getElementById('view-' + viewName).classList.add('active');
      document.getElementById('nav' + viewName.charAt(0).toUpperCase() + viewName.slice(1)).classList.add('active');
    }

    // ----- Home Logic -----
    let currentUserId = null;
    let pendingResult = null;

    const BADGE_TIERS = [
      { name: 'Rookie', minLevel: 1, color: '#65a30d',
        path: 'M12 21V10M12 10C12 6 9 4 5 4c0 4 3 7 7 7zM12 10c0-3 2-5 5-5 0 3-2 5-5 5z' },
      { name: 'Rising Star', minLevel: 5, color: '#f59e0b',
        path: 'M12 2l2.9 6.9L22 9.6l-5.5 5.1L18 22l-6-3.6L6 22l1.5-7.3L2 9.6l7.1-0.7L12 2z' },
      { name: 'Expert', minLevel: 10, color: '#ea580c',
        path: 'M12 2c-3 4-6 7-6 11a6 6 0 0 0 12 0c0-2-1-3.5-2-5 .5 2-1 3-2 2 .5-2-1-4-2-8z' },
      { name: 'Master', minLevel: 20, color: '#eab308',
        path: 'M3 8l4 4 5-7 5 7 4-4-2 10H5L3 8z' }
    ];

    window.onload = function () {
      google.script.run
        .withSuccessHandler(renderUsersDropdown)
        .withFailureHandler(onHomeError)
        .getUsersList();
    };

    function renderUsersDropdown(users) {
      const select = document.getElementById('userSelect');
      select.innerHTML = '<option value="">-- เลือก user --</option>' +
        users.map(u => `<option value="${u.userId}">${u.name} (${u.department})</option>`).join('');
      select.onchange = () => loadUserState(select.value);
    }

    function loadUserState(userId) {
      if (!userId) return;
      currentUserId = userId;
      google.script.run
        .withSuccessHandler(renderUserCard)
        .withFailureHandler(onHomeError)
        .getUserState(userId);
    }

    function renderUserCard(state) {
      const g = state.growupLevel;
      const pendingBadge = g.pendingXp > 0 ? ` <span class="pending-xp">+${g.pendingXp} XP (รออนุมัติ)</span>` : '';
      const tier = BADGE_TIERS.find(t => t.name === g.badge.name);
      const badgeIcon = tier
        ? `<svg class="badge-icon unlocked" style="--badge-color:${tier.color}" viewBox="0 0 24 24" width="28" height="28"><path d="${tier.path}"/></svg>`
        : '';
      document.getElementById('userCard').innerHTML =
        `<h3>${state.name} — ${state.department}</h3>
         <p>${badgeIcon} Level ${g.level} (${g.badge.name}) — XP ${g.xpIntoLevel}/${g.xpForNextLevel}${pendingBadge}</p>`;
      renderSpecialList(state.specialList);
      renderSubmissions(state.submissions);
    }

    function badgeShelfHtml(level) {
      return BADGE_TIERS.map(tier => {
        const unlocked = level >= tier.minLevel;
        return `
          <div class="badge-slot">
            <svg class="badge-icon ${unlocked ? 'unlocked' : 'locked'}"
                 style="--badge-color:${tier.color}" viewBox="0 0 24 24">
              <path d="${tier.path}"/>
            </svg>
            <span class="badge-label">${tier.name}Lv.${tier.minLevel}+</span>
          </div>`;
      }).join('');
    }

    function renderSpecialList(specialList) {
      document.getElementById('specialList').innerHTML = specialList.map(s => {
        const pending = s.pendingXp > 0 ? ` <span class="pending-xp">+${s.pendingXp}</span>` : '';
        return `<div class="special-block">
          <div class="special-header"><strong>${s.skill}</strong> — Level ${s.level} (XP ${s.xpIntoLevel}/${s.xpForNextLevel})${pending}</div>
          <div class="badge-shelf">${badgeShelfHtml(s.level)}</div>
        </div>`;
      }).join('');
    }

    function renderSubmissions(submissions) {
      document.getElementById('submissionsList').innerHTML = submissions
        .map(s => `<div>${s.skill} / ${s.level} — XP ${s.xp} — [${s.status}]</div>`)
        .join('') || '<p>ยังไม่มีรายการที่ส่งผล</p>';
    }

    async function analyzeCertificate() {
      if (!currentUserId) return onHomeError({ message: 'กรุณาเลือก user ก่อน' });
      const fileInput = document.getElementById('pdfFile');
      if (!fileInput.files.length) return onHomeError({ message: 'เลือกไฟล์ PDF ก่อน' });
      const file = fileInput.files[0];
      const fileBase64 = await fileToBase64(file);
      const resultEl = document.getElementById('analyzeResult');
      resultEl.textContent = 'กำลังวิเคราะห์... (OCR + AI อาจใช้เวลาสักครู่)';
      google.script.run
        .withSuccessHandler(onAnalyzeSuccess)
        .withFailureHandler(onHomeError)
        .analyzeCertificate(fileBase64, file.name, file.type);
    }

    function onAnalyzeSuccess(result) {
      pendingResult = result;
      document.getElementById('analyzeResult').innerHTML =
        `ทักษะ: ${result.skill}ระดับ: ${result.level}Rarity: x${result.rarity}XP ที่จะได้: ${result.xp}`;
      document.getElementById('submitBtn').style.display = 'inline-block';
    }

    function submitResult() {
      if (!currentUserId || !pendingResult) return;
      const xpGained = pendingResult.xp;
      google.script.run
        .withSuccessHandler(function (state) {
          pendingResult = null;
          document.getElementById('submitBtn').style.display = 'none';
          document.getElementById('analyzeResult').textContent = '✅ ส่งผลเรียบร้อย';
          showXpPopup(xpGained);
          renderUserCard(state);
        })
        .withFailureHandler(onHomeError)
        .submitResult(currentUserId, pendingResult);
    }

    function showXpPopup(xp) {
      const el = document.getElementById('xpPopup');
      el.textContent = '+' + xp + ' XP';
      el.classList.remove('show');
      void el.offsetWidth;
      el.classList.add('show');
      setTimeout(() => el.classList.remove('show'), 1600);
    }

    function onHomeError(error) {
      document.getElementById('analyzeResult').textContent = '❌ ' + error.message;
    }

    function fileToBase64(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    }
  </script>
</body>
</html>