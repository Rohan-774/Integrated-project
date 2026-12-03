(function () {
  "use strict";
  var root = document.documentElement;
  function sget(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function sset(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  // Feature 1: dark mode toggle (remembered)
  var btn = $("#themeToggle");
  var theme = sget("theme") || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  function applyTheme(t) { root.setAttribute("data-theme", t); if (btn) btn.textContent = t === "dark" ? "☀ Light" : "🌙 Dark"; }
  applyTheme(theme);
  if (btn) btn.addEventListener("click", function () {
    theme = root.getAttribute("data-theme") === "dark" ? "light" : "dark"; applyTheme(theme); sset("theme", theme);
  });

  // Feature 2: search, filter and sort on station data
  var tbody = $("#stationTable tbody");
  if (tbody && typeof DATA !== "undefined") {
    var q = $("#search"), cf = $("#cityFilter"), tf = $("#typeFilter"), sb = $("#sortBy"), rc = $("#resultCount");
    function render() {
      var term = q.value.trim().toLowerCase();
      var list = DATA.stations.filter(function (s) {
        return (!term || s.name.toLowerCase().indexOf(term) > -1) && (!cf.value || s.city === cf.value) && (!tf.value || s.type === tf.value);
      });
      list.sort(function (a, b) {
        if (sb.value === "name") return a.name.localeCompare(b.name);
        return b[sb.value] - a[sb.value];
      });
      tbody.innerHTML = list.length ? list.map(function (s) {
        return "<tr><td>" + esc(s.name) + "</td><td>" + esc(s.city) + "</td><td>" + esc(s.operator) + "</td><td>" + esc(s.type) + "</td><td>" + s.power + "</td><td>" + s.ports + "</td><td>" + s.sessions + "</td></tr>";
      }).join("") : '<tr><td colspan="7">No stations match. Clear a filter or change the search.</td></tr>';
      rc.textContent = "Showing " + list.length + " of " + DATA.stations.length + " stations";
    }
    [q, cf, tf, sb].forEach(function (el) { el.addEventListener("input", render); });
    render();

    // Feature 3: booking form validation
    var form = $("#bookingForm"), sel = $("#bStation"), when = $("#bWhen");
    DATA.stations.slice().sort(function (a, b) { return a.name.localeCompare(b.name); }).forEach(function (s) {
      var o = document.createElement("option"); o.value = s.id; o.textContent = s.name; sel.appendChild(o);
    });
    function pad(n) { return String(n).padStart(2, "0"); }
    var now = new Date();
    when.min = now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate()) + "T" + pad(now.getHours()) + ":" + pad(now.getMinutes());
    function setErr(id, input, msg) { $(id).textContent = msg; input.classList.toggle("bad", !!msg); return !msg; }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = $("#bName"), m = $("#bEmail");
      var ok = [
        setErr("#eName", n, n.value.trim().length < 3 ? "Enter your full name (at least 3 characters)." : ""),
        setErr("#eEmail", m, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.value.trim()) ? "" : "Enter a valid email such as name@example.com."),
        setErr("#eStation", sel, sel.value ? "" : "Choose a station."),
        setErr("#eWhen", when, when.value && new Date(when.value) > new Date() ? "" : "Pick a date and time in the future.")
      ].every(Boolean);
      if (!ok) return;
      var st = DATA.stations.filter(function (s) { return String(s.id) === sel.value; })[0];
      var list = $("#requests"), empty = list.querySelector(".empty"); if (empty) empty.remove();
      var li = document.createElement("li");
      li.textContent = n.value.trim() + " · " + st.name + " · " + new Date(when.value).toLocaleString() + " · Status: Pending";
      list.prepend(li); form.reset();
    });
  }

  // Feature 4: tabs for sample tables
  var tabs = $(".tabs"), out = $("#sampleOut");
  if (tabs && out && typeof DATA !== "undefined") {
    var names = Object.keys(DATA.sample);
    function show(n) {
      var t = DATA.sample[n];
      out.innerHTML = '<div class="table-wrap"><table><thead><tr>' + t.cols.map(function (c) { return '<th scope="col">' + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        t.rows.map(function (r) { return "<tr>" + r.map(function (v) { return "<td>" + esc(v) + "</td>"; }).join("") + "</tr>"; }).join("") + '</tbody></table></div><p class="note">First 8 rows of ' + esc(n) + ".</p>";
      Array.prototype.forEach.call(tabs.children, function (b) { b.setAttribute("aria-selected", b.textContent === n ? "true" : "false"); });
    }
    names.forEach(function (n) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = n; b.setAttribute("role", "tab");
      b.addEventListener("click", function () { show(n); }); tabs.appendChild(b);
    });
    show(names[0]);
  }

  // Feature 5: show/hide SQL output and copy SQL
  Array.prototype.forEach.call(document.querySelectorAll(".toggle-output"), function (b) {
    b.addEventListener("click", function () {
      var box = document.getElementById(b.dataset.target), hide = !box.hidden;
      box.hidden = hide; b.textContent = hide ? "Show output" : "Hide output"; b.setAttribute("aria-expanded", String(!hide));
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll(".copy-sql"), function (b) {
    b.addEventListener("click", function () {
      var text = document.getElementById(b.dataset.src).textContent;
      function done() { b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy SQL"; }, 1500); }
      try { navigator.clipboard.writeText(text).then(done, function () { b.textContent = "Copy failed"; }); } catch (e) { b.textContent = "Copy failed"; }
    });
  });

  // Feature 6: enlarge charts
  Array.prototype.forEach.call(document.querySelectorAll("img.zoomable"), function (img) {
    img.addEventListener("click", function () {
      var o = document.createElement("div"); o.className = "overlay"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", "Enlarged image");
      var c = document.createElement("img"); c.src = img.src; c.alt = img.alt; o.appendChild(c);
      function close() { o.remove(); document.removeEventListener("keydown", key); }
      function key(e) { if (e.key === "Escape") close(); }
      o.addEventListener("click", close); document.addEventListener("keydown", key); document.body.appendChild(o);
    });
  });
})();
