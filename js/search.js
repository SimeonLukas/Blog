// Blog-Suche auf Basis des Zola-Suchindex (elasticlunr).
// Der Index (search_index.<lang>.js) wird erst beim ersten Öffnen der
// Suche geladen, damit normale Seitenaufrufe leicht bleiben.
(function () {
    "use strict";

    var lang = window.location.pathname.indexOf("/en/") === 0 ||
               window.location.pathname === "/en" ? "en" : "de";

    var texts = {
        de: {
            label: "/Suche",
            title: "Suche",
            placeholder: "Artikel suchen …",
            close: "Suche schließen",
            loading: "Suchindex wird geladen …",
            error: "Suche konnte nicht geladen werden.",
            empty: "Keine Treffer für „{q}“.",
            results: "{n} Treffer",
            oneResult: "1 Treffer",
            hint: "↑↓ auswählen · Enter öffnen · Esc schließen"
        },
        en: {
            label: "/Search",
            title: "Search",
            placeholder: "Search articles …",
            close: "Close search",
            loading: "Loading search index …",
            error: "Search could not be loaded.",
            empty: "No results for “{q}”.",
            results: "{n} results",
            oneResult: "1 result",
            hint: "↑↓ select · Enter open · Esc close"
        }
    }[lang];

    var toggle = document.getElementById("search-toggle");
    var overlay = document.getElementById("search-overlay");
    var backdrop = document.getElementById("search-backdrop");
    var panel = document.getElementById("search-panel");
    var input = document.getElementById("search-input");
    var resultsEl = document.getElementById("search-results");
    var statusEl = document.getElementById("search-status");
    if (!toggle || !overlay || !input || !resultsEl) return;

    // UI-Texte in der aktuellen Sprache
    var labelEl = toggle.querySelector(".search-label");
    if (labelEl) labelEl.textContent = texts.label;
    toggle.setAttribute("aria-label", texts.title);
    toggle.title = texts.title + " (Ctrl+K)";
    document.getElementById("search-title").textContent = texts.title;
    document.getElementById("search-close").setAttribute("aria-label", texts.close);
    document.getElementById("search-hint").textContent = texts.hint;
    input.placeholder = texts.placeholder;
    input.setAttribute("aria-label", texts.placeholder);

    var index = null;
    var loading = null;
    var activeIdx = -1;
    var currentResults = [];
    var lastFocus = null;

    function loadScript(src) {
        return new Promise(function (resolve, reject) {
            var s = document.createElement("script");
            s.src = src;
            s.onload = resolve;
            s.onerror = reject;
            document.head.appendChild(s);
        });
    }

    function ensureIndex() {
        if (index) return Promise.resolve(index);
        if (loading) return loading;
        statusEl.textContent = texts.loading;
        loading = loadScript("/elasticlunr.min.js")
            .then(function () {
                // Der deutsche Index braucht die Stemmer-Funktionen
                // (trimmer-de/stemmer-de) aus lunr-languages.
                if (lang !== "de") return null;
                return loadScript("/js/lunr.stemmer.support.js")
                    .then(function () { return loadScript("/js/lunr.de.js"); });
            })
            .then(function () { return loadScript("/search_index." + lang + ".js"); })
            .then(function () {
                index = window.elasticlunr.Index.load(window.searchIndex);
                statusEl.textContent = "";
                return index;
            })
            .catch(function () {
                loading = null;
                statusEl.textContent = texts.error;
                throw new Error("search index failed");
            });
        return loading;
    }

    function escapeHtml(str) {
        return str.replace(/[&<>"']/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
        });
    }

    // Der Index enthält HTML-Entities (z. B. &amp;), für die Anzeige dekodieren.
    function decodeEntities(str) {
        var ta = document.createElement("textarea");
        ta.innerHTML = str || "";
        return ta.value;
    }

    function highlight(text, terms) {
        var out = escapeHtml(text);
        terms.forEach(function (term) {
            if (term.length < 2) return;
            var re = new RegExp("(" + term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
            out = out.replace(re, "<mark>$1</mark>");
        });
        return out;
    }

    function excerpt(doc, terms) {
        var body = decodeEntities(doc.body || "").replace(/\s+/g, " ").trim();
        var desc = decodeEntities(doc.description || "").trim();
        var lower = body.toLowerCase();
        var pos = -1;
        terms.forEach(function (term) {
            var p = lower.indexOf(term.toLowerCase());
            if (p !== -1 && (pos === -1 || p < pos)) pos = p;
        });
        if (pos === -1) {
            var fallback = desc || body;
            return fallback.length > 180 ? fallback.slice(0, 180) + " …" : fallback;
        }
        var start = Math.max(0, pos - 70);
        var end = Math.min(body.length, pos + 130);
        return (start > 0 ? "… " : "") + body.slice(start, end) + (end < body.length ? " …" : "");
    }

    // Übersichtsseiten (Start, /posts, /pages) sind keine sinnvollen Treffer.
    function isSectionPage(ref) {
        try {
            var path = new URL(ref).pathname.replace(/\/$/, "");
            return path === "" || path === "/posts" || path === "/pages" ||
                   path === "/en" || path === "/en/posts" || path === "/en/pages";
        } catch (e) {
            return false;
        }
    }

    function render(results, query) {
        currentResults = results;
        activeIdx = results.length ? 0 : -1;
        resultsEl.innerHTML = "";
        var terms = query.split(/\s+/).filter(Boolean);

        results.forEach(function (res, i) {
            var doc = index.documentStore.getDoc(res.ref) || {};
            var li = document.createElement("li");
            li.className = "search-result" + (i === activeIdx ? " active" : "");
            li.setAttribute("role", "option");
            li.id = "search-result-" + i;

            var a = document.createElement("a");
            a.href = res.ref;

            var title = document.createElement("span");
            title.className = "search-result-title";
            title.innerHTML = highlight(decodeEntities(doc.title || res.ref), terms);
            a.appendChild(title);

            var text = excerpt(doc, terms);
            if (text) {
                var p = document.createElement("span");
                p.className = "search-result-excerpt";
                p.innerHTML = highlight(text, terms);
                a.appendChild(p);
            }

            li.appendChild(a);
            li.addEventListener("mouseenter", function () { setActive(i); });
            resultsEl.appendChild(li);
        });

        if (!query) {
            statusEl.textContent = "";
        } else if (!results.length) {
            statusEl.textContent = texts.empty.replace("{q}", query);
        } else {
            statusEl.textContent = results.length === 1
                ? texts.oneResult
                : texts.results.replace("{n}", results.length);
        }
        updateActiveDescendant();
    }

    function setActive(i) {
        var items = resultsEl.children;
        if (!items.length) return;
        activeIdx = Math.max(0, Math.min(i, items.length - 1));
        for (var j = 0; j < items.length; j++) {
            items[j].classList.toggle("active", j === activeIdx);
        }
        items[activeIdx].scrollIntoView({ block: "nearest" });
        updateActiveDescendant();
    }

    function updateActiveDescendant() {
        if (activeIdx >= 0) {
            input.setAttribute("aria-activedescendant", "search-result-" + activeIdx);
        } else {
            input.removeAttribute("aria-activedescendant");
        }
    }

    var debounce = null;
    function doSearch() {
        var query = input.value.trim();
        if (!query) {
            render([], "");
            return;
        }
        ensureIndex().then(function () {
            if (input.value.trim() !== query) return;
            var results = index.search(query, {
                fields: {
                    title: { boost: 3 },
                    description: { boost: 2 },
                    body: { boost: 1 }
                },
                bool: "AND",
                expand: true
            }).filter(function (res) { return !isSectionPage(res.ref); })
              .slice(0, 20);
            render(results, query);
        }).catch(function () { /* Status zeigt den Fehler schon an */ });
    }

    function open() {
        lastFocus = document.activeElement;
        overlay.hidden = false;
        document.body.classList.add("search-open");
        input.focus();
        input.select();
        ensureIndex().then(function () {
            if (input.value.trim()) doSearch();
        }).catch(function () {});
    }

    function close() {
        overlay.hidden = true;
        document.body.classList.remove("search-open");
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    toggle.addEventListener("click", function (e) {
        e.preventDefault();
        open();
    });
    backdrop.addEventListener("click", close);
    document.getElementById("search-close").addEventListener("click", close);

    input.addEventListener("input", function () {
        clearTimeout(debounce);
        debounce = setTimeout(doSearch, 120);
    });

    input.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive(activeIdx + 1);
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive(activeIdx - 1);
        } else if (e.key === "Enter") {
            if (activeIdx >= 0 && currentResults[activeIdx]) {
                e.preventDefault();
                window.location.href = currentResults[activeIdx].ref;
            }
        }
    });

    document.addEventListener("keydown", function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            if (overlay.hidden) open(); else close();
        } else if (e.key === "Escape" && !overlay.hidden) {
            close();
        }
    });
})();
