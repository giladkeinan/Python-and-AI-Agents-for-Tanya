/* קורס פייתון לסוכני AI — סקריפט משותף:
   ניווט, מפת הקורס, בלוקי קוד (צביעה, העתקה, עריכה), והרצת פייתון בדפדפן עם Pyodide. */
(function () {
  "use strict";

  /* שני מקורות לפייתון: אם הראשון חסום או לא זמין, מנסים את השני */
  var PYODIDE_SOURCES = [
    "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/",
    "https://cdn.jsdelivr.net/npm/pyodide@0.26.4/"
  ];

  var STAGES = [
    { id: "a", title: "שלב א׳ — צעדים ראשונים", sub: "הסוכן מדבר ומקשיב" },
    { id: "b", title: "שלב ב׳ — בונים סוכן", sub: "מבני בקרה, נתונים, פונקציות, קבצים ומחלקות" },
    { id: "c", title: "שלב ג׳ — ממשק חלונאי ב־tkinter", sub: "מחלון ריק ועד אפליקציית סוכן" }
  ];

  var LESSONS = [
    { n: 1, file: "py-01-print.html", stage: "a", title: "הסוכן אומר שלום: print",
      desc: "הפקודה הראשונה, מחרוזות, כמה שורות והערות.",
      agent: "סוכן שמציג את עצמו" },
    { n: 2, file: "py-02-input.html", stage: "a", title: "משתנים וקלט: input",
      desc: "שומרים מידע במשתנים, קוראים קלט, מחברים טקסט ומספרים.",
      agent: "סוכן שמברך את המשתמש בשמו" },
    { n: 3, file: "py-03-if.html", stage: "b", title: "תנאים: if / elif / else",
      desc: "השוואות, and/or, וקבלת החלטות לפי מילות מפתח.",
      agent: "צ'אטבוט שעונה לפי כללים" },
    { n: 4, file: "py-04-loops.html", stage: "b", title: "לולאות: while ו־for",
      desc: "חוזרים על פעולה, break, range, ולולאת סוכן.",
      agent: "לולאת \"חשוב, פעל, צפה\"" },
    { n: 5, file: "py-05-lists-dicts.html", stage: "b", title: "רשימות ומילונים",
      desc: "אוספים של נתונים: היסטוריה, הגדרות וטבלת כלים.",
      agent: "זיכרון שיחה ורשימת כלים" },
    { n: 6, file: "py-06-functions.html", stage: "b", title: "פונקציות",
      desc: "def, פרמטרים, return, ופונקציות ככלים של הסוכן.",
      agent: "סוכן שבוחר כלי" },
    { n: 7, file: "py-07-files.html", stage: "b", title: "קבצים",
      desc: "כתיבה וקריאה של קבצים, JSON, ויומן פעולות.",
      agent: "סוכן עם זיכרון שנשמר בין הרצות" },
    { n: 8, file: "py-08-classes.html", stage: "b", title: "מחלקות ואובייקטים",
      desc: "class, __init__, self ושיטות. מרכיבים הכול יחד.",
      agent: "מחלקת Agent עם מודל מדומה" },
    { n: 9, file: "py-09-tk-window.html", stage: "c", title: "tkinter: חלון ותווית",
      desc: "פותחים חלון, מוסיפים Label ומעצבים.",
      agent: "כרטיס הצגה של הסוכן" },
    { n: 10, file: "py-10-tk-button.html", stage: "c", title: "tkinter: כפתור ושדה קלט",
      desc: "Button, Entry ופונקציה שמופעלת בלחיצה.",
      agent: "סוכן ברכות בחלון" },
    { n: 11, file: "py-11-tk-chat.html", stage: "c", title: "tkinter: חלון צ'אט עם סוכן",
      desc: "Text, Scrollbar, מקש Enter ושיחה מתגלגלת.",
      agent: "צ'אט מלא עם הסוכן" },
    { n: 12, file: "py-12-tk-agent.html", stage: "c", title: "tkinter: ממשק סוכן מלא",
      desc: "כלים, היסטוריה, הגדרות ולשוניות. פרויקט הסיום.",
      agent: "אפליקציית סוכן עם כלים והגדרות" }
  ];

  window.PYCOURSE = { LESSONS: LESSONS, STAGES: STAGES };

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "class") e.className = attrs[k];
      else if (k === "text") e.textContent = attrs[k];
      else e.setAttribute(k, attrs[k]);
    }
    if (html != null) e.innerHTML = html;
    return e;
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* ---------- ניווט ---------- */
  function buildNav() {
    var body = document.body;
    var cur = parseInt(body.getAttribute("data-lesson") || "0", 10);

    var bar = el("header", { "class": "topbar" });
    bar.appendChild(el("a", { "class": "brand", href: "py-index.html" },
      "🐍 <span>פייתון</span><span class=\"long\"> לסוכני AI</span>"));
    var sel = el("select", { "aria-label": "מעבר לשיעור" });
    sel.appendChild(el("option", { value: "py-index.html" }, "🗺️ מפת הקורס"));
    LESSONS.forEach(function (l) {
      var o = el("option", { value: l.file }, l.n + ". " + esc(l.title));
      if (l.n === cur) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener("change", function () { location.href = sel.value; });
    bar.appendChild(sel);
    body.insertBefore(bar, body.firstChild);

    if (cur > 0) {
      var prog = el("div", { "class": "progress", title: "שיעור " + cur + " מתוך " + LESSONS.length });
      prog.appendChild(el("div", { style: "width:" + Math.round(cur / LESSONS.length * 100) + "%" }));
      bar.after(prog);

      var main = document.querySelector("main");
      var pager = el("nav", { "class": "pager", "aria-label": "ניווט בין שיעורים" });
      var prev = LESSONS[cur - 2], next = LESSONS[cur];
      pager.appendChild(prev
        ? el("a", { href: prev.file }, "<small>→ השיעור הקודם</small>" + esc(prev.title))
        : el("a", { href: "py-index.html" }, "<small>→ חזרה</small>מפת הקורס"));
      pager.appendChild(next
        ? el("a", { "class": "next", href: next.file }, "<small>השיעור הבא ←</small>" + esc(next.title))
        : el("a", { "class": "next", href: "py-index.html" }, "<small>סיימתם! ←</small>חזרה למפת הקורס"));
      main.appendChild(pager);
    }

    document.body.appendChild(el("footer", { "class": "site" },
      "קורס פייתון למתחילים · כל הדוגמאות מעולם סוכני ה־AI · הסוכנים בקורס מדומים ואינם פונים לשירות חיצוני"));
  }

  /* ---------- מפת הקורס (דף השער) ---------- */
  function buildMap() {
    var host = document.getElementById("course-map");
    if (!host) return;
    STAGES.forEach(function (s) {
      var sec = el("section", { "class": "stage" });
      sec.appendChild(el("h2", { "class": "stage-title" }, esc(s.title) + " <small>" + esc(s.sub) + "</small>"));
      var grid = el("div", { "class": "map" });
      LESSONS.filter(function (l) { return l.stage === s.id; }).forEach(function (l) {
        grid.appendChild(el("a", { href: l.file },
          "<span class=\"num\">" + l.n + "</span><b>" + esc(l.title) + "</b>" +
          "<p>" + esc(l.desc) + "</p><span class=\"agent\">🤖 בונים: " + esc(l.agent) + "</span>"));
      });
      sec.appendChild(grid);
      host.appendChild(sec);
    });
  }

  /* ---------- צביעת תחביר ---------- */
  var KW = "False|None|True|and|as|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|not|or|pass|raise|return|try|while|with|yield";
  var BI = "print|input|len|range|int|float|str|list|dict|set|tuple|open|enumerate|sorted|sum|min|max|round|type|isinstance|self|super|abs|any|all|zip|bool";
  var TOKEN = new RegExp(
    "(#[^\\n]*)" +
    "|([rRfFbB]{0,2}(?:\"\"\"[\\s\\S]*?\"\"\"|'''[\\s\\S]*?'''|\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*'))" +
    "|\\b(\\d+(?:\\.\\d+)?)\\b" +
    "|\\b(" + KW + ")\\b" +
    "|\\b(" + BI + ")\\b", "g");

  function highlight(src) {
    var out = "", last = 0, m;
    TOKEN.lastIndex = 0;
    while ((m = TOKEN.exec(src))) {
      out += esc(src.slice(last, m.index));
      var cls = m[1] ? "tk-com" : m[2] ? "tk-str" : m[3] ? "tk-num" : m[4] ? "tk-kw" : "tk-bi";
      var tok = m[0];
      if (m[2]) {
        // התחילית (f, r) מחוץ למחרוזת, כדי שכיוון המחרוזת ייקבע לפי התוכן שלה
        var pre = tok.match(/^[rRfFbB]*/)[0];
        if (pre) out += "<span class=\"tk-pre\">" + pre + "</span>";
        tok = tok.slice(pre.length);
      }
      out += "<span class=\"" + cls + "\">" + esc(tok) + "</span>";
      last = TOKEN.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  function dedent(s) {
    s = s.replace(/^\s*\n/, "").replace(/\s+$/, "");
    var lines = s.split("\n");
    var min = Infinity;
    lines.forEach(function (l) {
      if (l.trim()) min = Math.min(min, l.match(/^ */)[0].length);
    });
    if (!isFinite(min)) min = 0;
    return lines.map(function (l) { return l.slice(min); }).join("\n");
  }

  /* ---------- העתקה ---------- */
  function copyText(text, btn) {
    function done(ok) {
      var old = btn.textContent;
      btn.textContent = ok ? "✓ הועתק" : "סמנו והעתיקו ידנית";
      setTimeout(function () { btn.textContent = old; }, 1600);
    }
    function fallback() {
      var ta = el("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      ta.remove();
      done(ok);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else {
      fallback();
    }
  }

  /* ---------- Pyodide ---------- */
  var pyReady = null;
  var RUNNER = [
    "import sys, io, builtins, traceback",
    "def __run(code, inputs):",
    "    buf = io.StringIO()",
    "    err = io.StringIO()",
    "    feed = list(inputs)",
    "    def fake_input(prompt=''):",
    "        buf.write(str(prompt))",
    "        if not feed:",
    "            buf.write('\\n')",
    "            raise EOFError('נגמר הקלט: הוסיפו עוד שורה בתיבת הקלט')",
    "        v = feed.pop(0)",
    "        buf.write(v + '\\n')",
    "        return v",
    "    old = (sys.stdout, sys.stderr, builtins.input)",
    "    sys.stdout = buf",
    "    sys.stderr = buf",
    "    builtins.input = fake_input",
    "    try:",
    "        exec(compile(code, 'main.py', 'exec'), {'__name__': '__main__'})",
    "    except SystemExit:",
    "        pass",
    "    except BaseException as e:",
    "        if isinstance(e, SyntaxError):",
    "            err.write(''.join(traceback.format_exception_only(type(e), e)))",
    "        else:",
    "            err.write(''.join(traceback.format_exception(type(e), e, e.__traceback__.tb_next)))",
    "        err.write('\\n@@' + type(e).__name__)",
    "    finally:",
    "        sys.stdout, sys.stderr, builtins.input = old",
    "    return [buf.getvalue(), err.getvalue()]"
  ].join("\n");

  function loadScript(url) {
    return new Promise(function (resolve, reject) {
      var s = el("script", { src: url });
      s.onload = function () { resolve(); };
      s.onerror = function () { s.remove(); reject(new Error("לא נטען הקובץ " + url)); };
      document.head.appendChild(s);
    });
  }

  function tryLoad(i, status) {
    var base = PYODIDE_SOURCES[i];
    var ready = window.loadPyodide ? Promise.resolve() : loadScript(base + "pyodide.js");
    return ready.then(function () {
      return window.loadPyodide({ indexURL: base });
    }).catch(function (e) {
      if (i + 1 < PYODIDE_SOURCES.length) {
        status("⏳ המקור הראשון לא זמין, מנסה מקור נוסף…");
        return tryLoad(i + 1, status);
      }
      throw e;
    });
  }

  function loadPyodideOnce(status) {
    if (pyReady) return pyReady;
    status("⏳ טוען את פייתון לדפדפן (בפעם הראשונה זה לוקח כמה שניות)…");
    pyReady = tryLoad(0, status).then(function (py) {
      py.runPython(RUNNER);
      return py;
    });
    pyReady.catch(function () { pyReady = null; });
    return pyReady;
  }

  function errText(e) {
    var m = (e && (e.message || e.toString())) || "שגיאה לא ידועה";
    return String(m).split("\n")[0].slice(0, 200);
  }

  var HINTS = {
    NameError: "שם לא מוכר. בדקו איות, אותיות גדולות/קטנות, ושהמשתנה הוגדר לפני השימוש בו.",
    SyntaxError: "שגיאת כתיב בקוד: בדקו מרכאות, סוגריים ונקודתיים (:) בסוף שורת if / for / def.",
    IndentationError: "בעיית הזחה: השורות בתוך בלוק צריכות להתחיל באותו מספר רווחים (בדרך כלל 4).",
    TypeError: "ערבוב סוגים: אולי חיברתם טקסט למספר? נסו str() או int().",
    ValueError: "ערך לא מתאים: למשל int() על טקסט שאינו מספר.",
    KeyError: "המפתח לא נמצא במילון. אפשר להשתמש ב־.get() עם ערך ברירת מחדל.",
    IndexError: "אין איבר במקום הזה ברשימה. זכרו שהספירה מתחילה מ־0.",
    ZeroDivisionError: "חילוק באפס.",
    AttributeError: "לאובייקט אין שיטה או תכונה בשם הזה. בדקו איות.",
    EOFError: "התוכנית ביקשה עוד קלט. הוסיפו שורה בתיבת \"קלט לתוכנית\" והריצו שוב.",
    FileNotFoundError: "הקובץ לא נמצא. בדקו את השם, או כתבו אותו קודם."
  };

  function renderOutput(box, text, err) {
    box.innerHTML = "";
    box.appendChild(el("span", { "class": "title" }, "פלט בפועל (הרצה בדפדפן):"));
    var name = "";
    if (err) {
      var i = err.lastIndexOf("\n@@");
      name = err.slice(i + 3).trim();
      err = err.slice(0, i);
    }
    if (!text && !err) text = "(התוכנית רצה ולא הדפיסה כלום)";
    text.replace(/\n$/, "").split("\n").forEach(function (line) {
      if (text) box.appendChild(el("span", { "class": "line", text: line || " " }));
    });
    if (err) {
      box.appendChild(el("span", { "class": "line err", text: err.trim() }));
      if (HINTS[name]) box.appendChild(el("span", { "class": "line in", text: "💡 " + HINTS[name] }));
    }
  }

  /* ---------- בלוקי קוד ---------- */
  function buildCode(block, idx) {
    var srcEl = block.querySelector("script.src, script:not(.expect):not(.stdin)");
    var expEl = block.querySelector("script.expect");
    var inEl = block.querySelector("script.stdin");
    var code = dedent(srcEl ? srcEl.textContent : "");
    var runnable = block.hasAttribute("data-run");
    var label = block.getAttribute("data-title") || (runnable ? "קוד לדוגמה" : "קוד להרצה במחשב");

    var bar = el("div", { "class": "code-bar" });
    bar.appendChild(el("span", { "class": "label", text: label }));
    var pre = el("pre", { spellcheck: "false", "aria-label": "קוד פייתון" });
    pre.innerHTML = highlight(code);

    var copyBtn = el("button", { type: "button", title: "העתקת הקוד" }, "📋 העתק");
    copyBtn.addEventListener("click", function () { copyText(pre.innerText.replace(/ /g, " "), copyBtn); });

    var outBox = null, stdinTa = null;
    if (runnable) {
      try { pre.contentEditable = "plaintext-only"; } catch (e) { pre.contentEditable = "true"; }
      if (pre.contentEditable !== "plaintext-only") pre.contentEditable = "true";
      pre.title = "אפשר לערוך את הקוד ולהריץ שוב";
      pre.addEventListener("keydown", function (ev) {
        if (ev.key === "Tab") { ev.preventDefault(); document.execCommand("insertText", false, "    "); }
        if (ev.key === "Enter" && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); runBtn.click(); }
      });
      // אחרי עריכה: צובעים מחדש, כדי שגם מחרוזות חדשות יוצגו נכון
      pre.addEventListener("blur", function () {
        pre.innerHTML = highlight(pre.innerText.replace(/ /g, " ").replace(/\n$/, ""));
      });
      var runBtn = el("button", { type: "button", "class": "run", title: "הרצה (Ctrl+Enter)" }, "▶ הרץ");
      var resetBtn = el("button", { type: "button", title: "החזרת הקוד המקורי" }, "↺ אפס");
      resetBtn.addEventListener("click", function () {
        pre.innerHTML = highlight(code);
        if (outBox) { outBox.remove(); outBox = null; }
      });
      runBtn.addEventListener("click", function () {
        if (!outBox) {
          outBox = el("div", { "class": "out", "aria-live": "polite" });
          block.appendChild(outBox);
        }
        var status = function (t) { outBox.innerHTML = ""; outBox.appendChild(el("span", { "class": "title", text: t })); };
        runBtn.disabled = true;
        loadPyodideOnce(status).then(function (py) {
          status("⏳ מריץ…");
          var inputs = stdinTa ? stdinTa.value.replace(/\r/g, "").split("\n") : [];
          if (inputs.length && inputs[inputs.length - 1] === "") inputs.pop();
          try {
            var res = py.globals.get("__run")(pre.innerText.replace(/\u00a0/g, " "), py.toPy(inputs));
            var arr = res.toJs();
            res.destroy();
            renderOutput(outBox, arr[0], arr[1]);
          } catch (e) {
            status("⚠️ פייתון נטען, אבל ההרצה נכשלה: " + errText(e));
          }
        }, function (e) {
          status("⚠️ לא הצלחתי לטעון את פייתון לדפדפן. אפשר להעתיק את הקוד ולהריץ במחשב.");
          outBox.appendChild(el("span", { "class": "line err", text: "פרטים טכניים: " + errText(e) }));
          if (window.console) console.error("Pyodide load failed:", e);
        }).then(function () { runBtn.disabled = false; });
      });
      bar.appendChild(runBtn);
      bar.appendChild(copyBtn);
      bar.appendChild(resetBtn);
    } else {
      bar.appendChild(copyBtn);
    }

    block.innerHTML = "";
    block.appendChild(bar);
    block.appendChild(pre);

    if (runnable && (inEl || /\binput\s*\(/.test(code))) {
      var box = el("label", { "class": "stdin-box" }, "⌨️ קלט לתוכנית: כל שורה היא תשובה אחת ל־<code>input()</code>");
      stdinTa = el("textarea", { rows: "2", spellcheck: "false", dir: "auto" });
      stdinTa.value = inEl ? dedent(inEl.textContent) : "";
      box.appendChild(stdinTa);
      block.appendChild(box);
    }
    if (expEl) {
      var exp = el("div", { "class": "out" });
      exp.appendChild(el("span", { "class": "title", text: "פלט צפוי:" }));
      dedent(expEl.textContent).split("\n").forEach(function (line) {
        exp.appendChild(el("span", { "class": "line", text: line || " " }));
      });
      block.appendChild(exp);
    }
  }

  /* ---------- חלונות tkinter מדומים: לשוניות ---------- */
  function buildTkTabs() {
    document.querySelectorAll(".tk-tabs").forEach(function (tabs) {
      var win = tabs.closest(".tkwin");
      tabs.querySelectorAll("button").forEach(function (b) {
        b.addEventListener("click", function () {
          tabs.querySelectorAll("button").forEach(function (x) { x.classList.toggle("on", x === b); });
          win.querySelectorAll(".tk-pane").forEach(function (p) {
            p.classList.toggle("on", p.getAttribute("data-pane") === b.getAttribute("data-pane"));
          });
        });
      });
    });
  }

  function init() {
    buildNav();
    buildMap();
    document.querySelectorAll(".code").forEach(buildCode);
    buildTkTabs();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
