<style>
  :root {
    --bg-primary: #0f172a;
    --bg-secondary: #1e293b;
    --accent: #f59e0b;
    --accent-dark: #ea580c;
    --text-main: #e2e8f0;
    --text-muted: #94a3b8;
    --border: #334155;
    --glow: 0 0 8px rgba(245, 158, 11, 0.5);
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: var(--bg-primary);
    background-image: 
      linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
    background-size: 30px 30px;
    color: var(--text-main);
    min-height: 100vh;
  }
  .container { max-width: 1000px; margin: 0 auto; padding: 20px; }

  /* Navigation */
  nav {
    background: rgba(15, 23, 42, 0.95);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
    padding: 10px 20px;
    display: flex;
    gap: 15px;
  }
  nav button {
    background: transparent;
    border: 1px solid transparent;
    padding: 8px 20px;
    font-size: 1rem;
    font-weight: 700;
    color: var(--text-muted);
    cursor: pointer;
    border-radius: 8px;
    transition: all 0.2s ease;
    text-shadow: 0 0 8px rgba(255,255,255,0.1);
  }
  nav button:hover {
    color: var(--accent);
    border-color: var(--accent);
    box-shadow: var(--glow);
  }
  nav button.active {
    color: var(--accent);
    background: rgba(245, 158, 11, 0.15);
    border-color: var(--accent);
    box-shadow: var(--glow);
  }

  .view { display: none; animation: fadeIn 0.3s ease forwards; }
  .view.active { display: block; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

  /* Badge shelf */
  .badge-shelf { display: flex; gap: 16px; margin: 16px 0; }
  .badge-slot { display: flex; flex-direction: column; align-items: center; gap: 4px; width: 72px; }
  .badge-slot svg { width: 48px; height: 48px; filter: drop-shadow(0 0 6px currentColor); }
  .badge-slot .badge-label { font-size: 0.7rem; text-align: center; color: var(--text-muted); }
  .badge-icon.locked path { fill: #374151; }
  .badge-icon.unlocked path { fill: var(--badge-color); }
  .pending-xp { color: var(--accent); font-weight: 600; font-size: 0.85rem; text-shadow: 0 0 8px var(--accent-dark); }
  .special-list { display: flex; flex-direction: column; gap: 12px; margin: 12px 0; }
  .special-block {
    background: rgba(30, 41, 59, 0.8);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 12px 16px;
    backdrop-filter: blur(8px);
    transition: all 0.2s;
  }
  .special-block:hover {
    border-color: var(--accent);
    box-shadow: var(--glow);
  }
  .special-header { font-size: 0.875rem; margin-bottom: 6px; color: var(--accent); }
  .special-block .badge-shelf { gap: 10px; margin: 6px 0 0; }
  .special-block .badge-slot { width: 56px; }
  .special-block .badge-slot svg { width: 32px; height: 32px; }

  /* XP Popup */
  .xp-popup {
    position: fixed; top: 50%; left: 50%;
    transform: translate(-50%, -50%) scale(0.5);
    background: linear-gradient(135deg, var(--accent), var(--accent-dark));
    color: #0f172a;
    font-weight: 900; font-size: 2rem;
    padding: 24px 48px; border-radius: 20px;
    box-shadow: 0 0 40px rgba(245, 158, 11, 0.7), 0 20px 40px rgba(0,0,0,0.6);
    opacity: 0; pointer-events: none; z-index: 1000;
    text-shadow: 0 2px 4px rgba(0,0,0,0.3);
  }
  .xp-popup.show { animation: xpPopIn 1.6s ease forwards; }
  @keyframes xpPopIn {
    0%   { opacity: 0; transform: translate(-50%, -50%) scale(0.3) rotate(-8deg); }
    15%  { opacity: 1; transform: translate(-50%, -50%) scale(1.15) rotate(3deg); }
    30%  { opacity: 1; transform: translate(-50%, -50%) scale(1) rotate(0deg); }
    75%  { opacity: 1; transform: translate(-50%, -55%) scale(1); }
    100% { opacity: 0; transform: translate(-50%, -70%) scale(0.9); }
  }

  /* Admin table */
  .admin-table {
    width: 100%;
    border-collapse: collapse;
    background: var(--bg-secondary);
    border-radius: 12px;
    overflow: hidden;
    border: 1px solid var(--border);
  }
  .admin-table th, .admin-table td { padding: 12px; text-align: left; border-bottom: 1px solid var(--border); }
  .admin-table th { background: rgba(245, 158, 11, 0.1); color: var(--accent); font-weight: 700; }
  .admin-table tr:hover { background: rgba(255,255,255,0.03); }

  /* Modal */
  .modal { display: none; position: fixed; z-index: 2000; left: 0; top: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); backdrop-filter: blur(4px); }
  .modal-content {
    background: var(--bg-secondary);
    margin: 5% auto;
    padding: 20px;
    border-radius: 16px;
    width: 90%;
    max-width: 700px;
    max-height: 80vh;
    overflow-y: auto;
    border: 1px solid var(--accent);
    box-shadow: 0 0 30px rgba(245, 158, 11, 0.3);
  }
  .close { color: var(--text-muted); float: right; font-size: 28px; font-weight: bold; cursor: pointer; transition: 0.2s; }
  .close:hover { color: var(--accent); text-shadow: 0 0 10px var(--accent); }

  /* Search cards */
  .user-card {
    background: var(--bg-secondary);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 12px;
    transition: all 0.2s;
  }
  .user-card:hover {
    border-color: var(--accent);
    box-shadow: var(--glow);
  }
  .skill-tags { display: flex; gap: 8px; margin-top: 8px; }
  .skill-tag {
    background: rgba(245, 158, 11, 0.2);
    color: var(--accent);
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 700;
    border: 1px solid var(--accent);
    text-shadow: 0 0 5px var(--accent);
    box-shadow: 0 0 5px rgba(245, 158, 11, 0.2);
  }

  /* Buttons & Inputs */
  button, select, input[type="file"] {
    background: rgba(30, 41, 59, 0.8);
    border: 1px solid var(--border);
    padding: 10px 20px;
    border-radius: 8px;
    color: var(--text-main);
    font-family: inherit;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.2s;
    backdrop-filter: blur(4px);
  }
  button:hover, select:hover {
    border-color: var(--accent);
    box-shadow: var(--glow);
  }
  button:active { transform: scale(0.97); }
  input[type="text"] {
    background: rgba(30, 41, 59, 0.8);
    border: 1px solid var(--border);
    padding: 10px 16px;
    border-radius: 8px;
    color: var(--text-main);
    width: 100%;
    max-width: 300px;
    backdrop-filter: blur(4px);
  }
  input[type="text"]:focus {
    outline: none;
    border-color: var(--accent);
    box-shadow: 0 0 10px rgba(245, 158, 11, 0.3);
  }
  #submitBtn {
    background: linear-gradient(135deg, var(--accent), var(--accent-dark));
    border: none;
    color: #0f172a;
    font-weight: 700;
    text-shadow: 0 1px 2px rgba(0,0,0,0.2);
    box-shadow: 0 0 15px rgba(245, 158, 11, 0.5);
  }
  #submitBtn:hover {
    box-shadow: 0 0 25px rgba(245, 158, 11, 0.8);
    transform: translateY(-2px);
  }
</style>