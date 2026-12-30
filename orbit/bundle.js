/* Orbit behaviours: window.Orbit. Plain DOM, no dependencies. Pairs with bundle.css (ob- classes). */
(function () {
  'use strict';
  var I = {
    waffle: '<circle cx="3" cy="3" r=".9"/><circle cx="8" cy="3" r=".9"/><circle cx="13" cy="3" r=".9"/><circle cx="3" cy="8" r=".9"/><circle cx="8" cy="8" r=".9"/><circle cx="13" cy="8" r=".9"/><circle cx="3" cy="13" r=".9"/><circle cx="8" cy="13" r=".9"/><circle cx="13" cy="13" r=".9"/>',
    search: '<circle cx="9.5" cy="6.5" r="4.5"/><path d="M6.3 9.7 2 14"/>',
    plus: '<path d="M8 2v12M2 8h12"/>',
    trash: '<path d="M3 4h10M6 4V2.5h4V4M4.5 4l.7 9.5h5.6l.7-9.5M7 6.5v5M9 6.5v5"/>',
    flow: '<path d="M13 6a5 5 0 0 0-9-1.5M3 10a5 5 0 0 0 9 1.5M4 2v2.5h2.5M12 14v-2.5H9.5"/>',
    chev: '<path d="m3 6 5 5 5-5"/>',
    chevr: '<path d="m6 3 5 5-5 5"/>',
    back: '<path d="M14 8H2.5M7 3.5 2.5 8 7 12.5"/>',
    home: '<path d="M2.5 7.5 8 2.5l5.5 5M4 6.5V13.5h3V10h2v3.5h3V6.5"/>',
    star: '<path d="m8 2 1.8 3.8 4.2.5-3.1 2.9.8 4.1L8 11.3 4.3 13.3l.8-4.1L2 6.3l4.2-.5z"/>',
    clock: '<circle cx="8" cy="8" r="6"/><path d="M8 4.5V8l2.5 1.5"/>',
    board: '<rect x="2" y="3" width="12" height="10" rx="1"/><path d="M2 6h12M6 6v7"/>',
    list: '<path d="M2.5 4h1M2.5 8h1M2.5 12h1M6 4h7.5M6 8h7.5M6 12h7.5"/>',
    filter: '<path d="M2 3h12L9.5 8.5V13l-3-1.5v-3z"/>',
    info: '<circle cx="8" cy="8" r="6"/><path d="M8 7.5V11M8 5v.2"/>',
    gear: '<circle cx="8" cy="8" r="2.2"/><path d="M8 1.8v1.8M8 12.4v1.8M1.8 8h1.8M12.4 8h1.8M3.6 3.6l1.3 1.3M11.1 11.1l1.3 1.3M3.6 12.4l1.3-1.3M11.1 4.9l1.3-1.3"/>',
    help: '<path d="M5.5 5.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V10M8 12.6v.2"/>',
    bell: '<path d="M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3zM6.5 14h3"/>',
    check: '<path d="m3 8.5 3 3 7-7"/>',
    xcircle: '<circle cx="8" cy="8" r="6"/><path d="m5.8 5.8 4.4 4.4M10.2 5.8l-4.4 4.4"/>',
    okcircle: '<circle cx="8" cy="8" r="6"/><path d="m5.3 8.2 1.9 1.9 3.6-3.8"/>',
    warn: '<path d="M8 2 14.5 13.5h-13zM8 6.5v3.5M8 11.8v.2"/>',
    up: '<path d="M8 13.5V3M4 7l4-4 4 4"/>',
    down: '<path d="M8 2.5V13M4 9l4 4 4-4"/>',
    menu: '<path d="M2 4h12M2 8h12M2 12h12"/>',
    print: '<path d="M4.5 6V2.5h7V6M4.5 11.5H2.5V6h11v5.5h-2M4.5 9.5h7v4h-7z"/>',
    office: '<rect x="3" y="2.5" width="10" height="11" rx="1"/><path d="M6 2.5v11"/>',
    refresh: '<path d="M13 8a5 5 0 1 1-1.5-3.6M13 2.5v3h-3"/>',
    expand: '<path d="M9 2.5h4.5V7M13.5 2.5 8.5 7.5M7 13.5H2.5V9M2.5 13.5l5-5"/>',
    close: '<path d="m4 4 8 8M12 4l-8 8"/>',
    grip: '<circle cx="6" cy="4" r=".8"/><circle cx="10" cy="4" r=".8"/><circle cx="6" cy="8" r=".8"/><circle cx="10" cy="8" r=".8"/><circle cx="6" cy="12" r=".8"/><circle cx="10" cy="12" r=".8"/>'
  };
  function icon(n, cls) { return '<svg class="i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 16 16" aria-hidden="true">' + (I[n] || '') + '</svg>'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  var uid = 0; function nextId(p) { uid += 1; return (p || 'ob') + '-' + uid; }

  /* ---------- Popup layer: one open popup at a time, closes on outside click / Esc ---------- */
  var openPop = null;
  function place(pop, anchor, align) {
    var r = anchor.getBoundingClientRect();
    pop.style.position = 'fixed';
    pop.style.top = Math.round(r.bottom + 2) + 'px';
    var left = align === 'right' ? r.right - pop.offsetWidth : r.left;
    left = Math.max(4, Math.min(left, window.innerWidth - pop.offsetWidth - 4));
    pop.style.left = Math.round(left) + 'px';
    var bottom = r.bottom + 2 + pop.offsetHeight;
    if (bottom > window.innerHeight - 4 && r.top - pop.offsetHeight - 2 > 4) pop.style.top = Math.round(r.top - pop.offsetHeight - 2) + 'px';
  }
  function showPop(pop, anchor, opts) {
    closePop();
    opts = opts || {};
    pop.classList.add('ob', 'ob-pop');
    document.body.appendChild(pop);
    place(pop, anchor, opts.align);
    openPop = { pop: pop, anchor: anchor, onClose: opts.onClose };
    if (anchor) anchor.setAttribute('aria-expanded', 'true');
    return pop;
  }
  function closePop(restoreFocus) {
    if (!openPop) return;
    var p = openPop; openPop = null;
    if (p.pop.parentNode) p.pop.parentNode.removeChild(p.pop);
    if (p.anchor) p.anchor.setAttribute('aria-expanded', 'false');
    if (p.onClose) p.onClose();
    if (restoreFocus && p.anchor) p.anchor.focus();
  }
  document.addEventListener('mousedown', function (e) {
    if (openPop && !openPop.pop.contains(e.target) && !(openPop.anchor && openPop.anchor.contains(e.target))) closePop();
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && openPop) { e.stopPropagation(); closePop(true); } }, true);
  window.addEventListener('resize', function () { closePop(); });

  /* ---------- Menu (dropdown) ---------- */
  // items: [{label, value, disabled, checked, separator, heading, onSelect}]
  function openMenu(anchor, items, opts, focusFirst) {
    opts = opts || {};
    var list = typeof items === 'function' ? items() : items;
    var pop = el('<div class="ob-menu" role="menu"></div>');
    list.forEach(function (it) {
      if (it.separator) { pop.appendChild(el('<div class="ob-menu__sep" role="separator"></div>')); return; }
      if (it.heading) { pop.appendChild(el('<div class="ob-menu__head">' + esc(it.heading) + '</div>')); return; }
      var b = el('<button class="ob-menu__item" role="menuitem" tabindex="-1">' +
        '<span class="ob-menu__check">' + (it.checked ? icon('check') : '') + '</span><span>' + esc(it.label) + '</span>' +
        (it.hint ? '<span class="ob-menu__hint">' + esc(it.hint) + '</span>' : '') + '</button>');
      if (it.disabled) b.disabled = true;
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });
      b.addEventListener('click', function () { closePop(opts.restoreFocus !== false); if (it.onSelect) it.onSelect(it); if (opts.onSelect) opts.onSelect(it); });
      pop.appendChild(b);
    });
    pop.addEventListener('keydown', function (e) {
      var bs = [].slice.call(pop.querySelectorAll('.ob-menu__item:not([disabled])'));
      if (!bs.length) return;
      var i = bs.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); bs[(i + 1) % bs.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); bs[(i - 1 + bs.length) % bs.length].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); bs[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); bs[bs.length - 1].focus(); }
      else if (e.key === 'Tab') { closePop(); }
    });
    showPop(pop, anchor, { align: opts.align });
    var first = pop.querySelector('.ob-menu__item:not([disabled])');
    if (focusFirst && first) first.focus();
    return pop;
  }
  function menu(button, items, opts) {
    opts = opts || {};
    button.setAttribute('aria-haspopup', 'menu');
    button.setAttribute('aria-expanded', 'false');
    function open(focusFirst) { if (opts.onOpen) opts.onOpen(); return openMenu(button, items, opts, focusFirst); }
    button.addEventListener('click', function () { if (openPop && openPop.anchor === button) closePop(); else open(false); });
    button.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); open(true); } });
    return { open: open };
  }

  /* ---------- Tooltip: any [data-tip] (title) + optional [data-tip-desc] ---------- */
  var tipEl = null, tipTimer = null, tipFor = null;
  function hideTip() { clearTimeout(tipTimer); tipTimer = null; tipFor = null; if (tipEl && tipEl.parentNode) tipEl.parentNode.removeChild(tipEl); }
  function showTip(t) {
    hideTip(); tipFor = t;
    tipTimer = setTimeout(function () {
      if (tipFor !== t || !document.body.contains(t)) return;
      var d = t.getAttribute('data-tip-desc');
      tipEl = el('<div class="ob ob-tooltip ob-tooltip--float" role="tooltip"><strong>' + esc(t.getAttribute('data-tip')) + '</strong>' + (d ? esc(d) : '') + '</div>');
      tipEl.id = 'ob-tip'; document.body.appendChild(tipEl);
      t.setAttribute('aria-describedby', 'ob-tip');
      document.dispatchEvent(new CustomEvent('orbit:tooltip', { detail: t }));
      var r = t.getBoundingClientRect();
      var top = r.bottom + 6; if (top + tipEl.offsetHeight > window.innerHeight - 4) top = r.top - tipEl.offsetHeight - 6;
      var left = Math.max(4, Math.min(r.left + r.width / 2 - tipEl.offsetWidth / 2, window.innerWidth - tipEl.offsetWidth - 4));
      tipEl.style.top = Math.round(top) + 'px'; tipEl.style.left = Math.round(left) + 'px';
    }, 450);
  }
  function tooltips(root) {
    root = root || document;
    if (root.__obTips) return; root.__obTips = true;
    root.addEventListener('mouseover', function (e) { var t = e.target.closest && e.target.closest('[data-tip]'); if (t && t !== tipFor) showTip(t); });
    root.addEventListener('mouseout', function (e) { var t = e.target.closest && e.target.closest('[data-tip]'); if (t && !t.contains(e.relatedTarget)) hideTip(); });
    root.addEventListener('focusin', function (e) { var t = e.target.closest && e.target.closest('[data-tip]'); if (t) showTip(t); });
    root.addEventListener('focusout', hideTip);
    root.addEventListener('mousedown', hideTip);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hideTip(); });
  }

  /* ---------- Message bar ---------- */
  var MSG_ICON = { info: 'info', warning: 'warn', error: 'xcircle', success: 'okcircle' };
  function message(container, type, text, opts) {
    opts = opts || {};
    var m = el('<div class="ob-msg ob-msg--' + type + '" role="' + (type === 'error' ? 'alert' : 'status') + '">' + icon(MSG_ICON[type] || 'info') +
      '<span class="ob-msg__text">' + esc(text) + '</span><button class="ob-msg__close" aria-label="Dismiss" data-tip="Dismiss">' + icon('close') + '</button></div>');
    m.querySelector('.ob-msg__close').addEventListener('click', function () { m.remove(); });
    container.insertBefore(m, container.firstChild);
    var all = container.querySelectorAll('.ob-msg');
    for (var i = 3; i < all.length; i++) all[i].remove();
    if (opts.timeout) setTimeout(function () { if (m.parentNode) m.remove(); }, opts.timeout);
    return m;
  }

  /* ---------- Action pane tabs → flyouts ---------- */
  // tabs: <button class="ob-tab" data-flyout="id">, flyouts: <div class="ob-flyout" id="id" hidden>
  function actionPane(pane) {
    var tabs = [].slice.call(pane.querySelectorAll('.ob-tab'));
    function closeAll() { tabs.forEach(function (t) { t.setAttribute('aria-expanded', 'false'); }); pane.querySelectorAll('.ob-flyout').forEach(function (f) { f.hidden = true; }); }
    tabs.forEach(function (t) {
      t.setAttribute('aria-expanded', 'false');
      t.addEventListener('click', function () {
        var was = t.getAttribute('aria-expanded') === 'true';
        closeAll();
        if (!was) { t.setAttribute('aria-expanded', 'true'); var f = pane.querySelector('#' + t.getAttribute('data-flyout')); if (f) f.hidden = false; }
      });
    });
    pane.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var o = pane.querySelector('.ob-tab[aria-expanded="true"]'); closeAll(); if (o) o.focus(); } });
    document.addEventListener('mousedown', function (e) { if (!pane.contains(e.target)) closeAll(); });
    pane.querySelectorAll('.ob-flyout__item').forEach(function (b) { b.addEventListener('click', function () { if (!b.disabled) closeAll(); }); });
    return { close: closeAll };
  }

  /* ---------- Lookup (combobox) ---------- */
  // field: .ob-input containing <input> and .ob-input__btn; opts.options [{value, label}]
  function lookup(field, opts) {
    var input = field.querySelector('input');
    var btn = field.querySelector('.ob-input__btn');
    var wrap = field.closest('.ob-field');
    var errEl = null;
    var listId = nextId('lk');
    input.setAttribute('role', 'combobox'); input.setAttribute('aria-autocomplete', 'list'); input.setAttribute('aria-expanded', 'false'); input.setAttribute('aria-controls', listId);
    input.setAttribute('autocomplete', 'off');
    var active = -1, shown = [];
    function setError(msg) {
      field.classList.toggle('ob-input--invalid', !!msg);
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (errEl) { errEl.remove(); errEl = null; }
      if (msg && wrap) { errEl = el('<span class="ob-field__error">' + esc(msg) + '</span>'); wrap.appendChild(errEl); }
    }
    function render(filterText) {
      var q = (filterText || '').toLowerCase();
      shown = opts.options.filter(function (o) { return !q || o.value.toLowerCase().indexOf(q) === 0 || (o.label || '').toLowerCase().indexOf(q) > -1; });
      var pop = el('<div class="ob-lookup" role="listbox" id="' + listId + '"></div>');
      pop.style.minWidth = field.offsetWidth + 'px';
      pop.appendChild(el('<div class="ob-lookup__head"><span>' + esc(opts.valueLabel || 'Value') + '</span><span>' + esc(opts.descLabel || 'Name') + '</span></div>'));
      if (!shown.length) pop.appendChild(el('<div class="ob-lookup__empty">No matches</div>'));
      shown.forEach(function (o, i) {
        var r = el('<div class="ob-lookup__row" role="option" id="' + listId + '-' + i + '"><span>' + esc(o.value) + '</span><span>' + esc(o.label || '') + '</span></div>');
        r.addEventListener('mousedown', function (e) { e.preventDefault(); choose(o); });
        pop.appendChild(r);
      });
      active = shown.length ? 0 : -1;
      showPop(pop, field, { onClose: function () { input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); } });
      input.setAttribute('aria-expanded', 'true');
      paint();
    }
    function paint() {
      if (!openPop) return;
      var rows = openPop.pop.querySelectorAll('.ob-lookup__row');
      rows.forEach(function (r, i) { r.classList.toggle('is-active', i === active); r.setAttribute('aria-selected', i === active ? 'true' : 'false'); });
      if (rows[active]) { rows[active].scrollIntoView({ block: 'nearest' }); input.setAttribute('aria-activedescendant', rows[active].id); }
    }
    function isOpen() { return openPop && openPop.anchor === field; }
    function choose(o) { input.value = o ? o.value : ''; setError(null); closePop(); if (opts.onChange) opts.onChange(o ? o.value : '', o); }
    input.addEventListener('input', function () { setError(null); render(input.value); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); if (!isOpen()) render(''); else { active = Math.min(active + 1, shown.length - 1); paint(); } }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (isOpen()) { active = Math.max(active - 1, 0); paint(); } }
      else if (e.key === 'Enter') { if (isOpen() && shown[active]) { e.preventDefault(); choose(shown[active]); } else validate(); }
    });
    input.addEventListener('blur', function () { setTimeout(function () { if (!isOpen()) validate(); }, 120); });
    if (btn) {
      btn.setAttribute('aria-label', btn.getAttribute('aria-label') || 'Open lookup');
      btn.addEventListener('mousedown', function (e) { e.preventDefault(); });
      btn.addEventListener('click', function () { if (isOpen()) closePop(); else { input.focus(); render(''); } });
    }
    function validate() {
      var v = input.value.trim();
      if (!v) { setError(null); if (opts.onChange) opts.onChange('', null); return true; }
      var hit = opts.options.filter(function (o) { return o.value.toLowerCase() === v.toLowerCase(); })[0];
      if (!hit) { setError((opts.noun || 'Value') + ' ' + v + ' does not exist.'); return false; }
      input.value = hit.value; setError(null); if (opts.onChange) opts.onChange(hit.value, hit); return true;
    }
    return { validate: validate, set: function (v) { input.value = v || ''; setError(null); } };
  }

  /* ---------- Grid ---------- */
  var OPS = [
    { id: 'contains', label: 'contains', test: function (v, q) { return v.indexOf(q) > -1; } },
    { id: 'notcontains', label: 'does not contain', test: function (v, q) { return v.indexOf(q) === -1; } },
    { id: 'begins', label: 'begins with', test: function (v, q) { return v.indexOf(q) === 0; } },
    { id: 'is', label: 'is exactly', test: function (v, q) { return v === q; } },
    { id: 'isnot', label: 'is not', test: function (v, q) { return v !== q; } }
  ];
  function opById(id) { return OPS.filter(function (o) { return o.id === id; })[0] || OPS[0]; }

  // opts: {columns:[{key,label,width,link,align}], rows:[{id,...}], mark:fn(row)->'ok'|'done'|'error'|'warn'|'', status:fn(row)->'done'|'error'|'warn'|'', onOpen, onSelect, height}
  function grid(host, opts) {
    var st = {
      cols: opts.columns.map(function (c) { return Object.assign({ width: 120 }, c); }),
      rows: opts.rows.slice(), sort: null, filters: {}, quick: null, pred: null, sel: {}, anchor: null, active: 0, view: []
    };
    host.classList.add('ob-grid');
    host.innerHTML = '<div class="ob-grid__scroll" tabindex="0" role="grid" aria-multiselectable="true"' + (opts.label ? ' aria-label="' + esc(opts.label) + '"' : '') + '><table><colgroup></colgroup><thead></thead><tbody></tbody></table></div><div class="ob-grid__foot" aria-live="polite"></div>';
    var scroll = host.querySelector('.ob-grid__scroll');
    if (opts.height) scroll.style.maxHeight = opts.height + 'px';
    var table = host.querySelector('table'), cg = host.querySelector('colgroup'), thead = host.querySelector('thead'), tbody = host.querySelector('tbody'), foot = host.querySelector('.ob-grid__foot');
    var listeners = {};
    function emit(n, a) { (listeners[n] || []).forEach(function (f) { f(a); }); }

    function val(r, k) { return String(r[k] == null ? '' : r[k]); }
    function compute() {
      var v = st.rows.filter(function (r) {
        if (st.pred && !st.pred(r)) return false;
        for (var k in st.filters) { var f = st.filters[k]; if (!opById(f.op).test(val(r, k).toLowerCase(), f.value.toLowerCase())) return false; }
        if (st.quick && st.quick.text) {
          var q = st.quick.text.toLowerCase();
          if (st.quick.key) { if (val(r, st.quick.key).toLowerCase().indexOf(q) === -1) return false; }
          else if (!st.cols.some(function (c) { return val(r, c.key).toLowerCase().indexOf(q) > -1; })) return false;
        }
        return true;
      });
      if (st.sort) {
        var k = st.sort.key, d = st.sort.dir === 'asc' ? 1 : -1;
        v.sort(function (a, b) { return val(a, k).localeCompare(val(b, k), undefined, { numeric: true, sensitivity: 'base' }) * d; });
      }
      st.view = v;
      if (st.active >= v.length) st.active = Math.max(0, v.length - 1);
    }
    function selIds() { return Object.keys(st.sel).filter(function (k) { return st.sel[k]; }); }
    function renderHead() {
      cg.innerHTML = '<col style="width:28px"><col style="width:24px">' + st.cols.map(function (c) { return '<col style="width:' + c.width + 'px">'; }).join('');
      var all = st.view.length && st.view.every(function (r) { return st.sel[r.id]; });
      thead.innerHTML = '<tr><th class="col-sel"><button class="ob-sel ob-sel--btn' + (all ? ' is-on' : '') + '" aria-label="Select all rows" data-tip="Select all">' + icon('check') + '</button></th><th class="col-mark"></th>' +
        st.cols.map(function (c, i) {
          var s = st.sort && st.sort.key === c.key ? st.sort.dir : '';
          var f = st.filters[c.key];
          return '<th draggable="true" data-key="' + esc(c.key) + '" data-i="' + i + '" aria-sort="' + (s === 'asc' ? 'ascending' : s === 'desc' ? 'descending' : 'none') + '"' + (c.align ? ' style="text-align:' + c.align + '"' : '') + '>' +
            '<button class="ob-th" aria-haspopup="dialog" data-tip="' + esc(c.label) + '" data-tip-desc="Click to sort or filter. Drag to move, drag the edge to resize.">' +
            '<span class="ob-th__label">' + esc(c.label) + '</span>' + (s ? icon(s === 'asc' ? 'up' : 'down', 'sort') : '') + (f ? icon('filter', 'filt') : '') + '</button>' +
            '<span class="ob-th__resize" aria-hidden="true"></span></th>';
        }).join('') + '</tr>';
    }
    function markHtml(r) {
      var m = opts.status ? opts.status(r) : '';
      var map = { done: ['okcircle', 'ob-mark--done', 'Completed'], error: ['xcircle', 'ob-mark--error', 'Rejected'], warn: ['warn', 'ob-mark--warn', 'Needs attention'] };
      return map[m] ? '<span class="ob-mark ' + map[m][1] + '" data-tip="' + map[m][2] + '">' + icon(map[m][0]) + '</span>' : '';
    }
    function renderBody() {
      if (!st.view.length) {
        tbody.innerHTML = '<tr class="ob-grid__empty"><td colspan="' + (st.cols.length + 2) + '">No records match the current filters. <button class="ob-linkbtn" data-act="clear">Clear filters</button></td></tr>';
      } else {
        tbody.innerHTML = st.view.map(function (r, i) {
          var s = !!st.sel[r.id];
          var mk = markHtml(r);
          return '<tr data-id="' + esc(r.id) + '" role="row" aria-selected="' + s + '"' + (i === st.active ? ' class="is-active"' : '') + '>' +
            '<td class="col-sel">' + (mk && !s ? '<span class="ob-sel-wrap has-mark">' + mk + '<button class="ob-sel ob-sel--btn" tabindex="-1" aria-label="Select row">' + icon('check') + '</button></span>' : '<button class="ob-sel ob-sel--btn" tabindex="-1" aria-label="Select row">' + icon('check') + '</button>') + '</td>' +
            '<td class="col-mark">' + (opts.mark && opts.mark(r) ? '<span class="ob-mark ob-mark--ok">' + icon('check') + '</span>' : '') + '</td>' +
            st.cols.map(function (c) {
              var v = val(r, c.key);
              var inner = c.link ? '<a href="#" tabindex="-1" data-open="1">' + esc(v) + '</a>' : esc(v);
              return '<td' + (c.align ? ' style="text-align:' + c.align + '"' : '') + ' title="' + esc(v) + '">' + inner + '</td>';
            }).join('') + '</tr>';
        }).join('');
      }
      var n = selIds().length, fc = Object.keys(st.filters).length + (st.quick && st.quick.text ? 1 : 0);
      foot.textContent = st.view.length + ' of ' + st.rows.length + ' records' + (fc ? ' · ' + fc + ' filter' + (fc > 1 ? 's' : '') : '') + (n ? ' · ' + n + ' selected' : '');
    }
    function render() { compute(); renderHead(); renderBody(); }

    function setSel(ids, additive) { if (!additive) st.sel = {}; ids.forEach(function (id) { st.sel[id] = true; }); }
    function changed() { renderHead(); renderBody(); emit('select', api.selection()); if (opts.onSelect) opts.onSelect(api.selection()); }
    function clickRow(i, e) {
      var r = st.view[i]; if (!r) return;
      if (e.shiftKey && st.anchor != null) {
        var a = st.view.findIndex(function (x) { return x.id === st.anchor; }); if (a < 0) a = i;
        var lo = Math.min(a, i), hi = Math.max(a, i);
        setSel(st.view.slice(lo, hi + 1).map(function (x) { return x.id; }), e.ctrlKey || e.metaKey);
      } else if (e.ctrlKey || e.metaKey || e.toggle) {
        st.sel[r.id] = !st.sel[r.id]; st.anchor = r.id;
      } else { setSel([r.id]); st.anchor = r.id; }
      st.active = i; changed();
    }
    function open(r) { if (opts.onOpen) opts.onOpen(r); emit('open', r); }

    tbody.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act="clear"]'); if (b) { api.clearFilters(); return; }
      var tr = e.target.closest('tr[data-id]'); if (!tr) return;
      var i = [].indexOf.call(tbody.children, tr);
      if (e.target.closest('a[data-open]')) { e.preventDefault(); st.active = i; open(st.view[i]); return; }
      if (e.target.closest('.ob-sel')) { clickRow(i, { toggle: true, shiftKey: e.shiftKey }); return; }
      clickRow(i, e);
      scroll.focus({ preventScroll: true });
    });
    tbody.addEventListener('dblclick', function (e) { var tr = e.target.closest('tr[data-id]'); if (tr && !e.target.closest('.ob-sel')) open(st.view[[].indexOf.call(tbody.children, tr)]); });
    scroll.addEventListener('keydown', function (e) {
      if (e.target !== scroll) return;
      var n = st.view.length; if (!n) return;
      var go = null;
      if (e.key === 'ArrowDown') go = Math.min(st.active + 1, n - 1);
      else if (e.key === 'ArrowUp') go = Math.max(st.active - 1, 0);
      else if (e.key === 'Home') go = 0; else if (e.key === 'End') go = n - 1;
      else if (e.key === 'PageDown') go = Math.min(st.active + 10, n - 1); else if (e.key === 'PageUp') go = Math.max(st.active - 10, 0);
      if (go != null) {
        e.preventDefault();
        if (e.ctrlKey || e.metaKey) { st.active = go; renderBody(); }
        else clickRow(go, { shiftKey: e.shiftKey });
        var row = tbody.children[st.active]; if (row) row.scrollIntoView({ block: 'nearest' });
        return;
      }
      if (e.key === ' ') { e.preventDefault(); clickRow(st.active, { toggle: true }); }
      else if (e.key === 'Enter') { e.preventDefault(); open(st.view[st.active]); }
      else if ((e.ctrlKey || e.metaKey) && (e.key === 'a' || e.key === 'A')) { e.preventDefault(); setSel(st.view.map(function (r) { return r.id; })); changed(); }
    });

    // header: select all, column menu, drag reorder, resize
    thead.addEventListener('click', function (e) {
      if (e.target.closest('.ob-sel')) {
        var all = st.view.length && st.view.every(function (r) { return st.sel[r.id]; });
        if (all) st.sel = {}; else setSel(st.view.map(function (r) { return r.id; }));
        changed(); return;
      }
      var b = e.target.closest('.ob-th'); if (b && !resizing) columnMenu(b.closest('th').getAttribute('data-key'), b);
    });
    var dragKey = null, resizing = null;
    thead.addEventListener('dragstart', function (e) {
      var th = e.target.closest('th[data-key]'); if (!th || resizing) { e.preventDefault(); return; }
      dragKey = th.getAttribute('data-key'); th.classList.add('is-dragging'); hideTip(); closePop();
      try { e.dataTransfer.setData('text/plain', dragKey); e.dataTransfer.effectAllowed = 'move'; } catch (x) {}
    });
    thead.addEventListener('dragover', function (e) {
      var th = e.target.closest('th[data-key]'); if (!th || !dragKey) return;
      e.preventDefault();
      thead.querySelectorAll('th').forEach(function (t) { t.classList.remove('drop-before', 'drop-after'); });
      var r = th.getBoundingClientRect(); th.classList.add(e.clientX < r.left + r.width / 2 ? 'drop-before' : 'drop-after');
    });
    thead.addEventListener('dragleave', function (e) { var th = e.target.closest('th'); if (th && !th.contains(e.relatedTarget)) th.classList.remove('drop-before', 'drop-after'); });
    thead.addEventListener('drop', function (e) {
      var th = e.target.closest('th[data-key]'); if (!th || !dragKey) return;
      e.preventDefault();
      var after = th.classList.contains('drop-after');
      api.moveColumn(dragKey, th.getAttribute('data-key'), after);
    });
    thead.addEventListener('dragend', function () { dragKey = null; thead.querySelectorAll('th').forEach(function (t) { t.classList.remove('drop-before', 'drop-after', 'is-dragging'); }); });
    thead.addEventListener('mousedown', function (e) {
      var h = e.target.closest('.ob-th__resize'); if (!h) return;
      e.preventDefault(); e.stopPropagation();
      var th = h.closest('th'), key = th.getAttribute('data-key');
      var col = st.cols.filter(function (c) { return c.key === key; })[0];
      var x0 = e.clientX, w0 = col.width, colEl = cg.children[2 + st.cols.indexOf(col)];
      resizing = true; document.body.classList.add('ob-resizing');
      function mv(ev) { col.width = Math.max(48, Math.round(w0 + ev.clientX - x0)); colEl.style.width = col.width + 'px'; }
      function up() { document.removeEventListener('mousemove', mv); document.removeEventListener('mouseup', up); document.body.classList.remove('ob-resizing'); setTimeout(function () { resizing = null; }, 0); emit('change'); emit('resize', key); }
      document.addEventListener('mousemove', mv); document.addEventListener('mouseup', up);
    });
    thead.addEventListener('dblclick', function (e) {
      var h = e.target.closest('.ob-th__resize'); if (!h) return;
      var key = h.closest('th').getAttribute('data-key'), col = st.cols.filter(function (c) { return c.key === key; })[0];
      var m = document.createElement('span'); m.className = 'ob'; m.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font-size:12px'; document.body.appendChild(m);
      var w = 0; st.view.concat([{}]).forEach(function (r) { m.textContent = r.id ? val(r, key) : col.label; w = Math.max(w, m.offsetWidth); }); m.remove();
      col.width = Math.min(480, w + 24); renderHead();
    });

    function columnMenu(key, anchor) {
      if (openPop && openPop.anchor === anchor) { closePop(); return; }
      var col = st.cols.filter(function (c) { return c.key === key; })[0];
      var f = st.filters[key] || { op: col.op || 'begins', value: '' };
      var opSel = f.op;
      var pop = el('<div class="ob-callout" role="dialog" aria-label="' + esc(col.label) + ' column options">' +
        '<button class="ob-callout__row" data-sort="asc">' + icon('up') + 'Sort A to Z</button>' +
        '<button class="ob-callout__row" data-sort="desc">' + icon('down') + 'Sort Z to A</button>' +
        '<form class="ob-callout__body"><span class="lbl">' + esc(col.label) + '</span>' +
        '<button type="button" class="ob-callout__op"><span>' + esc(opById(opSel).label) + '</span>' + icon('chev') + '</button>' +
        '<div class="ob-input" style="width:100%"><input aria-label="Filter value" value="' + esc(f.value) + '"></div>' +
        '<div class="ob-callout__actions"><button class="ob-btn ob-btn--primary" type="submit">Apply</button><button class="ob-btn ob-btn--default" type="button" data-clear>Clear</button></div></form></div>');
      pop.querySelectorAll('[data-sort]').forEach(function (b) {
        if (st.sort && st.sort.key === key && st.sort.dir === b.getAttribute('data-sort')) b.classList.add('is-on');
        b.addEventListener('click', function () { api.sort(key, b.getAttribute('data-sort')); closePop(); });
      });
      var input = pop.querySelector('input'), opBtn = pop.querySelector('.ob-callout__op');
      opBtn.addEventListener('click', function () {
        var old = pop.querySelector('.ob-callout__opmenu');
        if (old) { old.remove(); return; }
        var m = el('<div class="ob-menu ob-callout__opmenu" role="menu"></div>');
        OPS.forEach(function (o) {
          var b = el('<button type="button" class="ob-menu__item" role="menuitem"><span class="ob-menu__check">' + (o.id === opSel ? icon('check') : '') + '</span><span>' + esc(o.label) + '</span></button>');
          b.addEventListener('click', function () { opSel = o.id; opBtn.querySelector('span').textContent = o.label; m.remove(); input.focus(); });
          m.appendChild(b);
        });
        opBtn.after(m); m.querySelector('.ob-menu__item').focus();
      });
      pop.querySelector('form').addEventListener('submit', function (e) {
        e.preventDefault();
        var v = input.value.trim();
        if (v) st.filters[key] = { op: opSel, value: v }; else delete st.filters[key];
        closePop(); render(); emit('change'); emit('filter', key);
      });
      pop.querySelector('[data-clear]').addEventListener('click', function () { delete st.filters[key]; closePop(); render(); emit('change'); });
      showPop(pop, anchor);
      input.focus(); input.select();
    }

    var api = {
      el: host,
      render: render,
      sort: function (key, dir) { st.sort = key ? { key: key, dir: dir || 'asc' } : null; render(); emit('change'); emit('sort', st.sort); },
      setPredicate: function (fn) { st.pred = fn || null; render(); emit('change'); },
      setFilter: function (key, op, value) { if (value) st.filters[key] = { op: op, value: value }; else delete st.filters[key]; render(); emit('change'); emit('filter', key); },
      setQuickFilter: function (text, key) { st.quick = text ? { text: text, key: key || null } : null; render(); emit('change'); if (text) emit('quick', text); },
      clearFilters: function () { st.filters = {}; st.quick = null; st.pred = null; render(); emit('change'); emit('cleared'); },
      filters: function () { return JSON.parse(JSON.stringify(st.filters)); },
      moveColumn: function (from, to, after) {
        var fi = st.cols.findIndex(function (c) { return c.key === from; }); if (fi < 0 || from === to) return;
        var c = st.cols.splice(fi, 1)[0];
        var ti = st.cols.findIndex(function (x) { return x.key === to; });
        st.cols.splice(after ? ti + 1 : ti, 0, c); render(); emit('change'); emit('move', from);
      },
      columns: function () { return st.cols.map(function (c) { return { key: c.key, label: c.label, width: c.width }; }); },
      selection: function () { return st.rows.filter(function (r) { return st.sel[r.id]; }); },
      clearSelection: function () { st.sel = {}; changed(); },
      removeRows: function (ids) { st.rows = st.rows.filter(function (r) { return ids.indexOf(r.id) === -1; }); ids.forEach(function (i) { delete st.sel[i]; }); render(); emit('select', api.selection()); },
      addRow: function (r, select) { st.rows.unshift(r); if (select) { st.sel = {}; st.sel[r.id] = true; st.active = 0; } render(); emit('select', api.selection()); },
      updateRow: function (id, patch) { var r = st.rows.filter(function (x) { return x.id === id; })[0]; if (r) Object.assign(r, patch); render(); },
      on: function (n, f) { (listeners[n] = listeners[n] || []).push(f); return api; },
      focus: function () { scroll.focus(); }
    };
    tooltips(host);
    render();
    return api;
  }

  /* ---------- Quick filter box with column suggestions ---------- */
  function quickFilter(field, g) {
    var input = field.querySelector('input');
    input.setAttribute('role', 'combobox'); input.setAttribute('aria-expanded', 'false'); input.setAttribute('autocomplete', 'off');
    var active = 0;
    function suggest() {
      var q = input.value.trim();
      g.setQuickFilter(q, null);
      if (!q) { if (openPop && openPop.anchor === field) closePop(); return; }
      var pop = el('<div class="ob-menu ob-suggest" role="listbox"></div>');
      g.columns().forEach(function (c, i) {
        var b = el('<button class="ob-menu__item" role="option" tabindex="-1"><span>' + 'Search "<strong>' + esc(q) + '</strong>" in <strong>' + esc(c.label) + '</strong></span></button>');
        b.addEventListener('mousedown', function (e) { e.preventDefault(); pick(c); });
        pop.appendChild(b);
      });
      active = 0;
      showPop(pop, field, { onClose: function () { input.setAttribute('aria-expanded', 'false'); } });
      input.setAttribute('aria-expanded', 'true'); paint();
    }
    function paint() { if (!openPop) return; openPop.pop.querySelectorAll('.ob-menu__item').forEach(function (b, i) { b.classList.toggle('is-active', i === active); }); }
    function pick(c) { var q = input.value.trim(); closePop(); g.setFilter(c.key, 'contains', q); g.setQuickFilter('', null); input.value = ''; }
    input.addEventListener('input', suggest);
    input.addEventListener('keydown', function (e) {
      var open = openPop && openPop.anchor === field; if (!open) return;
      var n = openPop.pop.querySelectorAll('.ob-menu__item').length;
      if (e.key === 'ArrowDown') { e.preventDefault(); active = (active + 1) % n; paint(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); active = (active - 1 + n) % n; paint(); }
      else if (e.key === 'Enter') { e.preventDefault(); pick(g.columns()[active]); }
    });
    g.on('cleared', function () { input.value = ''; });
  }

  /* ---------- Nav pane ---------- */
  function navPane(root) {
    root.querySelectorAll('[data-nav-toggle]').forEach(function (b) {
      b.addEventListener('click', function () { var on = root.classList.toggle('is-open'); b.setAttribute('aria-expanded', on); });
    });
    root.querySelectorAll('[data-section]').forEach(function (h) {
      h.setAttribute('role', 'button'); h.setAttribute('tabindex', '0'); h.setAttribute('aria-expanded', 'true');
      function t() { var on = h.getAttribute('aria-expanded') !== 'true'; h.setAttribute('aria-expanded', on); var s = h.nextElementSibling; while (s && s.tagName === 'A') { s.hidden = !on; s = s.nextElementSibling; } }
      h.addEventListener('click', t); h.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t(); } });
    });
  }

  window.Orbit = { icon: icon, esc: esc, menu: menu, openMenu: openMenu, isOpen: function (a) { return !!(openPop && (!a || openPop.anchor === a)); }, tooltips: tooltips, message: message, actionPane: actionPane, lookup: lookup, grid: grid, quickFilter: quickFilter, navPane: navPane, closePopup: closePop, operators: OPS.map(function (o) { return { id: o.id, label: o.label }; }) };
})();
