/* ===== CSS VARIABLES ===== */
:root {
  --bg: #0d0d0f;
  --bg2: #141417;
  --bg3: #1c1c21;
  --border: #2a2a32;
  --text: #f0f0f5;
  --text-muted: #7a7a8c;
  --text-faint: #3a3a48;
  --accent: #e8c547;
  --accent-dim: rgba(232, 197, 71, 0.12);
  --accent-glow: rgba(232, 197, 71, 0.25);
  --lost: #ff6b6b;
  --lost-dim: rgba(255, 107, 107, 0.12);
  --found: #4ecdc4;
  --found-dim: rgba(78, 205, 196, 0.12);
  --radius: 14px;
  --radius-sm: 8px;
  --shadow: 0 4px 24px rgba(0,0,0,0.4);
  --transition: 0.2s ease;
}

/* ===== RESET ===== */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { font-size: 16px; scroll-behavior: smooth; }
body {
  font-family: 'DM Sans', sans-serif;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  overflow-x: hidden;
}

/* ===== UTILITIES ===== */
.hidden { display: none !important; }
.page { min-height: 100vh; }
.view { max-width: 1200px; margin: 0 auto; padding: 32px 24px 64px; }

/* ===== AUTH PAGE ===== */
.auth-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100vh;
}

/* Brand Side */
.auth-brand {
  background: var(--bg2);
  border-right: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 48px;
  position: relative;
  overflow: hidden;
}

.auth-brand::before {
  content: '';
  position: absolute;
  top: -100px; left: -100px;
  width: 400px; height: 400px;
  background: radial-gradient(circle, var(--accent-glow) 0%, transparent 70%);
  pointer-events: none;
}

.auth-brand::after {
  content: '◈';
  position: absolute;
  bottom: 40px; right: 40px;
  font-size: 180px;
  color: var(--text-faint);
  line-height: 1;
  pointer-events: none;
  font-family: 'Syne', sans-serif;
}

.brand-content { position: relative; z-index: 1; max-width: 380px; }

.brand-badge {
  display: inline-block;
  background: var(--accent-dim);
  border: 1px solid var(--accent);
  color: var(--accent);
  font-family: 'Syne', sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 6px 14px;
  border-radius: 100px;
  margin-bottom: 28px;
}

.brand-title {
  font-family: 'Syne', sans-serif;
  font-size: clamp(56px, 7vw, 88px);
  font-weight: 800;
  line-height: 0.9;
  letter-spacing: -3px;
  color: var(--text);
  margin-bottom: 24px;
}

.brand-sub {
  font-size: 15px;
  color: var(--text-muted);
  line-height: 1.6;
  margin-bottom: 40px;
  max-width: 300px;
}

.brand-stats {
  display: flex;
  gap: 32px;
}

.stat { display: flex; flex-direction: column; gap: 4px; }

.stat-num {
  font-family: 'Syne', sans-serif;
  font-size: 28px;
  font-weight: 800;
  color: var(--accent);
}

.stat-label {
  font-size: 12px;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* Auth Form Side */
.auth-form-side {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 48px;
  background: var(--bg);
}

.auth-tabs {
  display: flex;
  gap: 4px;
  background: var(--bg3);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 4px;
  margin-bottom: 40px;
  width: 100%;
  max-width: 420px;
}

.tab-btn {
  flex: 1;
  background: transparent;
  border: none;
  color: var(--text-muted);
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  font-weight: 500;
  padding: 10px;
  border-radius: 8px;
  cursor: pointer;
  transition: all var(--transition);
}

.tab-btn.active {
  background: var(--accent);
  color: #0d0d0f;
  font-weight: 700;
}

.auth-form {
  display: none;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: 420px;
  animation: fadeUp 0.3s ease;
}

.auth-form.active { display: flex; }

.auth-form h2 {
  font-family: 'Syne', sans-serif;
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.form-desc { color: var(--text-muted); font-size: 14px; margin-top: -12px; }

/* ===== FORM ELEMENTS ===== */
.field { display: flex; flex-direction: column; gap: 8px; }

.field label {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-muted);
  letter-spacing: 0.3px;
}

.field input,
.field textarea,
.field select {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--text);
  font-family: 'DM Sans', sans-serif;
  font-size: 15px;
  padding: 12px 16px;
  outline: none;
  transition: border-color var(--transition), box-shadow var(--transition);
  width: 100%;
}

.field input:focus,
.field textarea:focus,
.field select:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-dim);
}

.field textarea { resize: vertical; min-height: 90px; }

.field select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%237a7a8c' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
  padding-right: 40px;
  cursor: pointer;
}

.req { color: var(--lost); }

.form-error {
  color: var(--lost);
  font-size: 13px;
  min-height: 18px;
  background: var(--lost-dim);
  border-radius: 6px;
  padding: 0;
  transition: padding 0.2s;
}

.form-error:not(:empty) { padding: 10px 14px; }

.form-success {
  color: var(--found);
  font-size: 13px;
  min-height: 18px;
  background: var(--found-dim);
  border-radius: 6px;
  padding: 0;
  transition: padding 0.2s;
}

.form-success:not(:empty) { padding: 10px 14px; }

.btn-primary {
  background: var(--accent);
  color: #0d0d0f;
  border: none;
  border-radius: var(--radius-sm);
  font-family: 'Syne', sans-serif;
  font-size: 15px;
  font-weight: 700;
  padding: 14px 28px;
  cursor: pointer;
  transition: all var(--transition);
  letter-spacing: 0.3px;
}

.btn-primary:hover {
  background: #f0d060;
  transform: translateY(-1px);
  box-shadow: 0 8px 24px var(--accent-glow);
}

.btn-primary:active { transform: translateY(0); }

/* ===== NAVBAR ===== */
.navbar {
  background: var(--bg2);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 0 32px;
  height: 64px;
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(10px);
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: 'Syne', sans-serif;
  font-weight: 700;
  font-size: 18px;
  letter-spacing: -0.3px;
  margin-right: auto;
}

.nav-logo {
  color: var(--accent);
  font-size: 22px;
}

.nav-links { display: flex; gap: 4px; }

.nav-btn {
  background: transparent;
  border: none;
  color: var(--text-muted);
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: all var(--transition);
  white-space: nowrap;
}

.nav-btn:hover { background: var(--bg3); color: var(--text); }
.nav-btn.active { background: var(--accent-dim); color: var(--accent); }

.nav-user { display: flex; align-items: center; gap: 12px; }

.user-badge {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-muted);
  background: var(--bg3);
  border: 1px solid var(--border);
  padding: 6px 12px;
  border-radius: 100px;
}

.logout-btn {
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text-muted);
  font-size: 13px;
  font-family: 'DM Sans', sans-serif;
  padding: 7px 14px;
  border-radius: 8px;
  cursor: pointer;
  transition: all var(--transition);
}

.logout-btn:hover { border-color: var(--lost); color: var(--lost); }

.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  color: var(--text);
  font-size: 22px;
  cursor: pointer;
  margin-left: auto;
}

.mobile-menu {
  background: var(--bg2);
  border-bottom: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 16px;
}

/* ===== VIEW HEADER ===== */
.view-header {
  margin-bottom: 28px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--border);
}

.view-title-wrap h2 {
  font-family: 'Syne', sans-serif;
  font-size: 32px;
  font-weight: 800;
  letter-spacing: -1px;
  margin-bottom: 6px;
}

.view-title-wrap p { color: var(--text-muted); font-size: 15px; }

/* ===== FILTERS BAR ===== */
.filters-bar {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 28px;
}

.search-wrap {
  position: relative;
  flex: 1;
  min-width: 220px;
}

.search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
  font-size: 20px;
  pointer-events: none;
}

.search-wrap input {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--text);
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  padding: 11px 16px 11px 42px;
  width: 100%;
  outline: none;
  transition: border-color var(--transition);
}

.search-wrap input:focus { border-color: var(--accent); }

.filter-btns { display: flex; gap: 6px; }

.filter-btn {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text-muted);
  font-size: 13px;
  font-weight: 500;
  font-family: 'DM Sans', sans-serif;
  padding: 9px 16px;
  cursor: pointer;
  transition: all var(--transition);
  white-space: nowrap;
}

.filter-btn.active { background: var(--bg3); color: var(--text); border-color: var(--text-faint); }
.filter-btn.lost-btn.active { background: var(--lost-dim); color: var(--lost); border-color: var(--lost); }
.filter-btn.found-btn.active { background: var(--found-dim); color: var(--found); border-color: var(--found); }

.filter-select {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text);
  font-family: 'DM Sans', sans-serif;
  font-size: 13px;
  padding: 9px 36px 9px 14px;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%237a7a8c' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 10px center;
  outline: none;
}

/* ===== ITEMS GRID ===== */
.items-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
}

.item-card {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  cursor: pointer;
  transition: all var(--transition);
  position: relative;
  overflow: hidden;
  animation: fadeUp 0.3s ease both;
}

.item-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
}

.item-card.lost::before { background: var(--lost); }
.item-card.found::before { background: var(--found); }

.item-card:hover {
  border-color: var(--text-faint);
  transform: translateY(-2px);
  box-shadow: var(--shadow);
}

.item-card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.item-type-badge {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  padding: 4px 10px;
  border-radius: 100px;
  flex-shrink: 0;
}

.item-type-badge.lost { background: var(--lost-dim); color: var(--lost); }
.item-type-badge.found { background: var(--found-dim); color: var(--found); }

.item-category-badge {
  font-size: 11px;
  color: var(--text-muted);
  background: var(--bg3);
  border: 1px solid var(--border);
  padding: 3px 8px;
  border-radius: 6px;
  text-transform: capitalize;
}

.item-name {
  font-family: 'Syne', sans-serif;
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
  line-height: 1.2;
}

.item-desc {
  font-size: 13px;
  color: var(--text-muted);
  line-height: 1.5;
  margin-bottom: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.item-meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 14px;
  border-top: 1px solid var(--border);
}

.item-meta-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--text-muted);
}

.meta-icon { font-size: 14px; width: 16px; text-align: center; }

.item-card-actions {
  display: flex;
  gap: 8px;
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--border);
}

.btn-sm {
  flex: 1;
  padding: 8px 12px;
  font-size: 12px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  border-radius: 8px;
  border: 1px solid var(--border);
  cursor: pointer;
  transition: all var(--transition);
  background: var(--bg3);
  color: var(--text-muted);
}

.btn-sm:hover { background: var(--bg); color: var(--text); }

.btn-sm.resolve {
  background: var(--found-dim);
  color: var(--found);
  border-color: var(--found);
}

.btn-sm.delete {
  background: var(--lost-dim);
  color: var(--lost);
  border-color: var(--lost);
}

/* ===== EMPTY STATE ===== */
.empty-state {
  grid-column: 1 / -1;
  text-align: center;
  padding: 80px 20px;
  color: var(--text-muted);
}

.empty-state .empty-icon { font-size: 56px; margin-bottom: 16px; }
.empty-state h3 { font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 700; color: var(--text); margin-bottom: 8px; }
.empty-state p { font-size: 14px; }

.loading-state {
  grid-column: 1 / -1;
  text-align: center;
  padding: 60px;
  color: var(--text-muted);
  font-size: 14px;
}

/* ===== REPORT CARD ===== */
.report-card {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 32px;
  max-width: 720px;
}

.type-toggle {
  display: flex;
  gap: 12px;
  margin-bottom: 32px;
}

.type-btn {
  flex: 1;
  background: var(--bg3);
  border: 2px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--text-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-family: 'Syne', sans-serif;
  font-size: 15px;
  font-weight: 600;
  padding: 16px 20px;
  transition: all var(--transition);
}

.type-btn .type-icon { font-size: 20px; }
.type-btn.lost-type.active { background: var(--lost-dim); border-color: var(--lost); color: var(--lost); }
.type-btn.found-type.active { background: var(--found-dim); border-color: var(--found); color: var(--found); }
.type-btn:hover { border-color: var(--text-faint); color: var(--text); }

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 24px;
}

.full-width { grid-column: 1 / -1; }

/* ===== MODAL ===== */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.7);
  backdrop-filter: blur(6px);
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  animation: fadeIn 0.2s ease;
}

.modal-card {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 32px;
  max-width: 540px;
  width: 100%;
  position: relative;
  max-height: 90vh;
  overflow-y: auto;
  animation: scaleIn 0.25s ease;
}

.modal-close {
  position: absolute;
  top: 16px; right: 16px;
  background: var(--bg3);
  border: 1px solid var(--border);
  color: var(--text-muted);
  width: 32px; height: 32px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  display: flex; align-items: center; justify-content: center;
  transition: all var(--transition);
}

.modal-close:hover { color: var(--text); }

.modal-type-badge {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  padding: 5px 12px;
  border-radius: 100px;
  margin-bottom: 16px;
}

.modal-type-badge.lost { background: var(--lost-dim); color: var(--lost); }
.modal-type-badge.found { background: var(--found-dim); color: var(--found); }

.modal-title {
  font-family: 'Syne', sans-serif;
  font-size: 26px;
  font-weight: 800;
  letter-spacing: -0.5px;
  margin-bottom: 12px;
}

.modal-desc {
  font-size: 14px;
  color: var(--text-muted);
  line-height: 1.6;
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--border);
}

.modal-details {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.modal-detail-row {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  font-size: 14px;
}

.modal-detail-icon { font-size: 16px; width: 20px; flex-shrink: 0; margin-top: 1px; }
.modal-detail-label { color: var(--text-muted); min-width: 80px; font-size: 13px; }
.modal-detail-value { color: var(--text); }

.contact-box {
  background: var(--accent-dim);
  border: 1px solid var(--accent);
  border-radius: var(--radius-sm);
  padding: 16px 20px;
}

.contact-box-title {
  font-family: 'Syne', sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: var(--accent);
  text-transform: uppercase;
  margin-bottom: 8px;
}

.contact-name {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 4px;
}

.contact-email {
  font-size: 14px;
  color: var(--found);
  text-decoration: none;
}

.contact-email:hover { text-decoration: underline; }

/* ===== ANIMATIONS ===== */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.94); }
  to { opacity: 1; transform: scale(1); }
}

/* ===== RESPONSIVE ===== */
@media (max-width: 900px) {
  .auth-split { grid-template-columns: 1fr; }
  .auth-brand { display: none; }
  .auth-form-side { padding: 40px 24px; }
  .auth-tabs, .auth-form { max-width: 100%; }
}

@media (max-width: 768px) {
  .nav-links, .nav-user { display: none; }
  .mobile-menu-btn { display: block; }
  .form-grid { grid-template-columns: 1fr; }
  .type-toggle { flex-direction: column; }
  .view { padding: 24px 16px 48px; }
  .filters-bar { gap: 8px; }
  .filter-btns { width: 100%; }
  .filter-btn { flex: 1; text-align: center; }
  .report-card { padding: 20px; }
}

@media (max-width: 480px) {
  .items-grid { grid-template-columns: 1fr; }
  .auth-form-side { padding: 32px 16px; }
}
