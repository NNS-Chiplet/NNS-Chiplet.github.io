(function () {
  var data = window.SiteData || {};

  function byId(id) {
    return document.getElementById(id);
  }

  function setCopyrightYear() {
    var node = byId("copyright-year");
    if (!node) return;
    node.textContent = String(new Date().getFullYear());
  }

  function setLastModified() {
    var node = byId("last-modified");
    if (!node) return;
    var d = new Date(document.lastModified);
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    node.textContent = y + "-" + m + "-" + day;
  }

  function isClickableUrl(url) {
    if (typeof url !== "string") return false;
    var normalized = url.trim();
    return normalized !== "" && normalized !== "#";
  }

  function createLinkOrText(text, href) {
    if (isClickableUrl(href)) {
      var a = document.createElement("a");
      a.href = href.trim();
      a.textContent = text;
      return a;
    }

    var span = document.createElement("span");
    span.textContent = text;
    return span;
  }

  function createInlineMarkdownFragment(text) {
    var fragment = document.createDocumentFragment();
    var source = String(text || "");
    var pattern = /(\[[^\]]+\]\([^\s)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|<u>[\s\S]*?<\/u>)/gi;
    var lastIndex = 0;
    var match;

    function appendFormatted(parent, value) {
      parent.appendChild(createInlineMarkdownFragment(value));
    }

    while ((match = pattern.exec(source)) !== null) {
      if (match.index > lastIndex) {
        fragment.appendChild(document.createTextNode(source.slice(lastIndex, match.index)));
      }

      var token = match[0];
      if (token.slice(0, 2) === "**" && token.slice(-2) === "**") {
        var strong = document.createElement("strong");
        appendFormatted(strong, token.slice(2, -2));
        fragment.appendChild(strong);
      } else if (token.charAt(0) === "*" && token.slice(-1) === "*") {
        var em = document.createElement("em");
        appendFormatted(em, token.slice(1, -1));
        fragment.appendChild(em);
      } else if (token.slice(0, 3).toLowerCase() === "<u>" && token.slice(-4).toLowerCase() === "</u>") {
        var underline = document.createElement("u");
        appendFormatted(underline, token.slice(3, -4));
        fragment.appendChild(underline);
      } else {
        var linkMatch = token.match(/^\[([^\]]+)\]\(([^\s)]+)\)$/);
        if (linkMatch && isClickableUrl(linkMatch[2])) {
          var link = document.createElement("a");
          link.href = linkMatch[2].trim();
          appendFormatted(link, linkMatch[1]);
          fragment.appendChild(link);
        } else {
          fragment.appendChild(document.createTextNode(token));
        }
      }

      lastIndex = pattern.lastIndex;
    }

    if (lastIndex < source.length) {
      fragment.appendChild(document.createTextNode(source.slice(lastIndex)));
    }

    return fragment;
  }

  function createFormattedLinkOrText(text, href) {
    var node = isClickableUrl(href) ? document.createElement("a") : document.createElement("span");
    if (node.tagName === "A") node.href = href.trim();
    node.appendChild(createInlineMarkdownFragment(text));
    return node;
  }

  function toListItemWithLink(itemText, href) {
    var li = document.createElement("li");
    li.appendChild(createFormattedLinkOrText(itemText, href));
    return li;
  }

  function renderHighlights() {
    var root = byId("research-highlights");
    if (!root || !Array.isArray(data.highlights)) return;

    data.highlights.forEach(function (h) {
      root.appendChild(toListItemWithLink(h.text, h.url));
    });
  }

  function renderResearchInterests() {
    var root = byId("research-interests");
    if (!root || !Array.isArray(data.researchInterests)) return;

    data.researchInterests.forEach(function (item) {
      var li = document.createElement("li");
      li.appendChild(createInlineMarkdownFragment(item.text));
      root.appendChild(li);
    });
  }

  function renderNews(containerId) {
    var root = byId(containerId);
    if (!root || !data.news) return;

    Object.keys(data.news)
      .sort(function (a, b) {
        return Number(b) - Number(a);
      })
      .forEach(function (year) {
        var wrapper = document.createElement("article");
        wrapper.className = "news-year";

        var title = document.createElement("h3");
        title.textContent = year;
        wrapper.appendChild(title);

        var ul = document.createElement("ul");
        data.news[year].forEach(function (n) {
          var li = document.createElement("li");
          li.appendChild(createFormattedLinkOrText(n.text, n.url));
          ul.appendChild(li);
        });

        wrapper.appendChild(ul);
        root.appendChild(wrapper);
      });
  }

  function renderPeople() {
    var root = byId("people-groups");
    if (!root || !data.people) return;

    var order = [
      ["faculty", "Faculty"],
      ["phd", "PhD Students"],
      ["undergrad", "Undergraduate Students"],
      ["alumni", "Alumni"]
    ];

    order.forEach(function (entry) {
      var key = entry[0];
      var title = entry[1];
      var list = data.people[key];
      if (!Array.isArray(list) || list.length === 0) return;

      var section = document.createElement("section");
      section.className = "people-group";

      var h2 = document.createElement("h2");
      h2.textContent = title;
      section.appendChild(h2);

      var ul = document.createElement("ul");
      ul.className = "people-list";
      list.forEach(function (person) {
        var li = document.createElement("li");
        li.className = "person-card";

        if (person.photo) {
          var img = document.createElement("img");
          img.src = person.photo;
          img.alt = person.name;
          img.className = "person-photo";
          li.appendChild(img);
        }

        var info = document.createElement("div");
        info.className = "person-info";
        info.appendChild(createLinkOrText(person.name, person.url));
        if (person.role) {
          var span = document.createElement("span");
          span.className = "person-role";
          span.textContent = person.role;
          info.appendChild(span);
        }
        li.appendChild(info);
        ul.appendChild(li);
      });

      section.appendChild(ul);
      root.appendChild(section);
    });
  }

  function renderPublications() {
    var root = byId("publications-by-year");
    if (!root || !data.publications) return;

    Object.keys(data.publications)
      .sort(function (a, b) {
        return Number(b) - Number(a);
      })
      .forEach(function (year) {
        var wrapper = document.createElement("article");
        wrapper.className = "news-year";

        var title = document.createElement("h3");
        title.textContent = year;
        wrapper.appendChild(title);

        var ul = document.createElement("ul");
        ul.className = "pub-list";
        data.publications[year].forEach(function (paper) {
          var li = document.createElement("li");
          li.className = "pub-item";

          // Title
          var titleEl = document.createElement("div");
          titleEl.className = "pub-title";
          titleEl.textContent = paper.title;
          li.appendChild(titleEl);

          // Authors
          if (Array.isArray(paper.authors) && paper.authors.length > 0) {
            var authorsEl = document.createElement("div");
            authorsEl.className = "pub-authors";
            paper.authors.forEach(function (author, idx) {
              if (idx > 0) {
                authorsEl.appendChild(document.createTextNode(", "));
              }
              if (author === paper.firstAuthor) {
                var u = document.createElement("u");
                u.textContent = author;
                authorsEl.appendChild(u);
              } else {
                authorsEl.appendChild(document.createTextNode(author));
              }
            });
            li.appendChild(authorsEl);
          }

          // Venue
          if (paper.venue) {
            var venueEl = document.createElement("div");
            venueEl.className = "pub-venue";
            venueEl.textContent = paper.venue;
            li.appendChild(venueEl);
          }

          // Action buttons
          var actions = document.createElement("div");
          actions.className = "pub-actions";
          [
            { key: "url",    icon: "🔗", label: "Link"   },
            { key: "pdf",    icon: "📄", label: "PDF"    },
            { key: "slides", icon: "📊", label: "Slides" },
            { key: "code",   icon: "💻", label: "Code"   }
          ].forEach(function (btn) {
            if (!paper[btn.key]) return;
            var a = document.createElement("a");
            a.href = paper[btn.key];
            a.className = "pub-btn";
            a.target = "_blank";
            a.rel = "noopener";
            a.textContent = btn.icon + " " + btn.label;
            actions.appendChild(a);
          });
          if (actions.childElementCount > 0) li.appendChild(actions);

          ul.appendChild(li);
        });

        wrapper.appendChild(ul);
        root.appendChild(wrapper);
      });
  }

  function normalizePath(path) {
    return String(path || "").replace(/\\/g, "/");
  }

  function resolveRelativePath(baseDir, rawPath) {
    var rel = normalizePath(rawPath).trim();
    if (
      rel === "" ||
      rel.startsWith("#") ||
      rel.startsWith("/") ||
      /^(?:[a-z]+:)?\/\//i.test(rel) ||
      rel.startsWith("data:") ||
      rel.startsWith("mailto:")
    ) {
      return rel;
    }

    var base = normalizePath(baseDir || ".");
    var prefix = "";
    if (base.startsWith("./")) {
      prefix = "./";
      base = base.slice(2);
    }

    var stack = base.split("/").filter(Boolean);
    rel.split("/").forEach(function (part) {
      if (!part || part === ".") return;
      if (part === "..") {
        if (stack.length > 0) stack.pop();
        return;
      }
      stack.push(part);
    });

    return prefix + stack.join("/");
  }

  function rewriteMarkdownRelativeUrls(markdown, articlePath) {
    var normalizedPath = normalizePath(articlePath || "");
    var slashIndex = normalizedPath.lastIndexOf("/");
    var baseDir = slashIndex >= 0 ? normalizedPath.slice(0, slashIndex) : ".";

    var output = String(markdown || "");

    output = output.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, function (_, alt, url) {
      var cleanUrl = String(url).trim().replace(/^<|>$/g, "");
      return "![" + alt + "](" + resolveRelativePath(baseDir, cleanUrl) + ")";
    });

    output = output.replace(/(<img\b[^>]*\bsrc=["'])([^"']+)(["'][^>]*>)/gi, function (_, head, src, tail) {
      return head + resolveRelativePath(baseDir, src) + tail;
    });

    output = output.replace(/(<a\b[^>]*\bhref=["'])([^"']+)(["'][^>]*>)/gi, function (_, head, href, tail) {
      return head + resolveRelativePath(baseDir, href) + tail;
    });

    return output;
  }

  function renderSingleArticle(container, article, index) {
    var card = document.createElement("article");
    card.className = "article-entry";

    var articleUrl = article.enPath || article.cnPath || article.htmlPath || article.path || "#";

    var title = document.createElement("h2");
    var indexLabel = document.createElement("span");
    indexLabel.className = "article-index";
    indexLabel.textContent = String(index + 1) + ". ";
    title.appendChild(indexLabel);

    var titleLink = document.createElement("a");
    titleLink.href = articleUrl;
    titleLink.textContent = article.title || "Untitled Article";
    title.appendChild(titleLink);
    card.appendChild(title);

    var meta = document.createElement("p");
    meta.className = "article-meta";
    meta.textContent = article.summary || "";
    card.appendChild(meta);

    var actions = document.createElement("div");
    actions.className = "article-actions";

    if (isClickableUrl(article.enPath) || isClickableUrl(article.cnPath)) {
      if (isClickableUrl(article.enPath)) {
        var enBtn = document.createElement("a");
        enBtn.className = "article-btn";
        enBtn.href = article.enPath.trim();
        enBtn.textContent = "English";
        enBtn.setAttribute("lang", "en");
        actions.appendChild(enBtn);
      }

      if (isClickableUrl(article.cnPath)) {
        var cnBtn = document.createElement("a");
        cnBtn.className = "article-btn";
        cnBtn.href = article.cnPath.trim();
        cnBtn.textContent = "中文";
        cnBtn.setAttribute("lang", "zh-CN");
        actions.appendChild(cnBtn);
      }
    } else {
      var rawLink = document.createElement("a");
      rawLink.className = "article-btn";
      rawLink.href = articleUrl;
      rawLink.textContent = article.actionLabel || "Read article";
      actions.appendChild(rawLink);
    }

    card.appendChild(actions);
    container.appendChild(card);
  }

  function formatArticleGroupTitle(key) {
    var label = String(key || "").trim();
    if (!label) return "Articles";
    return label
      .replace(/[._-]+/g, " ")
      .replace(/\s+/g, " ")
      .replace(/\b\w/g, function (ch) {
        return ch.toUpperCase();
      });
  }

  function renderArticleGroup(container, groupName, articles) {
    if (!Array.isArray(articles) || articles.length === 0) return;

    var section = document.createElement("section");
    section.className = "article-group";

    var title = document.createElement("h2");
    title.textContent = formatArticleGroupTitle(groupName);
    section.appendChild(title);

    articles.forEach(function (article, index) {
      renderSingleArticle(section, article, index);
    });

    container.appendChild(section);
  }

  function renderArticles() {
    var root = byId("articles-container");
    if (!root) return;

    if (!data.articles) {
      root.textContent = "No articles available yet.";
      return;
    }

    if (Array.isArray(data.articles)) {
      if (data.articles.length === 0) {
        root.textContent = "No articles available yet.";
        return;
      }

      data.articles.forEach(function (article, index) {
        renderSingleArticle(root, article, index);
      });
      return;
    }

    var groupNames = Object.keys(data.articles);
    if (groupNames.length === 0) {
      root.textContent = "No articles available yet.";
      return;
    }

    groupNames.forEach(function (groupName) {
      renderArticleGroup(root, groupName, data.articles[groupName]);
    });
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function normalizeTimezoneOffset(tzRaw) {
    var tz = String(tzRaw || "AoE").trim();
    if (/^aoe$/i.test(tz)) return "-12:00";
    if (/^(utc|gmt|z)$/i.test(tz)) return "+00:00";

    var match = tz.match(/^(?:utc|gmt)?\s*([+-])\s*(\d{1,2})(?::?(\d{2}))?$/i);
    if (match) {
      var sign = match[1];
      var hh = pad2(Number(match[2]));
      var mm = pad2(Number(match[3] || 0));
      return sign + hh + ":" + mm;
    }
    return "-12:00";
  }

  function parseDeadlineTimestamp(dateStr, tzStr) {
    if (!dateStr) return null;
    var raw = String(dateStr).trim();
    if (!raw || /^tbd$/i.test(raw)) return null;

    var m = raw.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T\s](\d{2}):(\d{2})(?::(\d{2}))?)?$/);
    if (!m) {
      var fallback = Date.parse(raw);
      return isNaN(fallback) ? null : fallback;
    }

    var hh = m[4] || "23";
    var mm = m[5] || "59";
    var ss = m[6] || "59";
    var offset = normalizeTimezoneOffset(tzStr);
    var iso = m[1] + "-" + m[2] + "-" + m[3] + "T" + hh + ":" + mm + ":" + ss + offset;
    var parsed = Date.parse(iso);
    return isNaN(parsed) ? null : parsed;
  }

  function getLocalOffsetLabel(dateObj) {
    var totalMinutes = -dateObj.getTimezoneOffset();
    var sign = totalMinutes >= 0 ? "+" : "-";
    var absMin = Math.abs(totalMinutes);
    var hh = Math.floor(absMin / 60);
    var mm = absMin % 60;
    return "UTC" + sign + hh + (mm > 0 ? ":" + pad2(mm) : "");
  }

  function formatDateTimeInLocal(ms) {
    var d = new Date(ms);
    return (
      d.getFullYear() +
      "-" +
      pad2(d.getMonth() + 1) +
      "-" +
      pad2(d.getDate()) +
      " " +
      pad2(d.getHours()) +
      ":" +
      pad2(d.getMinutes()) +
      ":" +
      pad2(d.getSeconds()) +
      " (" +
      getLocalOffsetLabel(d) +
      ")"
    );
  }

  function formatDateTimeInAoE(ms) {
    var d = new Date(ms - 12 * 3600 * 1000);
    return (
      d.getUTCFullYear() +
      "-" +
      pad2(d.getUTCMonth() + 1) +
      "-" +
      pad2(d.getUTCDate()) +
      " " +
      pad2(d.getUTCHours()) +
      ":" +
      pad2(d.getUTCMinutes()) +
      ":" +
      pad2(d.getUTCSeconds()) +
      " (AoE)"
    );
  }

  function splitDuration(deltaMs) {
    var totalSec = Math.max(0, Math.floor(deltaMs / 1000));
    var days = Math.floor(totalSec / 86400);
    var hours = Math.floor((totalSec % 86400) / 3600);
    var minutes = Math.floor((totalSec % 3600) / 60);
    var seconds = totalSec % 60;
    return { days: days, hours: hours, minutes: minutes, seconds: seconds };
  }

  function getRankClass(rank) {
    var r = String(rank || "").toLowerCase();
    if (r.indexOf("a") !== -1 && r.indexOf("ccf") !== -1) return "ddl-badge-rank-a";
    if (r.indexOf("b") !== -1 && r.indexOf("ccf") !== -1) return "ddl-badge-rank-b";
    if (r.indexOf("c") !== -1 && r.indexOf("ccf") !== -1) return "ddl-badge-rank-c";
    return "ddl-badge-rank-other";
  }

  function addYearsToDateString(dateStr, years, tzStr) {
    if (!dateStr) return null;
    var raw = String(dateStr).trim();
    var m = raw.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T\s](\d{2}):(\d{2})(?::(\d{2}))?)?$/);
    if (!m) return null;

    var year = Number(m[1]) + years;
    var month = Number(m[2]);
    var day = Number(m[3]);
    var maxDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
    if (day > maxDay) day = maxDay;

    var hh = m[4] || "23";
    var mm = m[5] || "59";
    var ss = m[6] || "59";
    var shiftedStr = year + "-" + pad2(month) + "-" + pad2(day) + " " + hh + ":" + mm + ":" + ss;
    var ms = parseDeadlineTimestamp(shiftedStr, tzStr);
    if (ms === null) return null;
    return { str: shiftedStr, ms: ms };
  }

  function formatShortMonthDay(ms) {
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var d = new Date(ms);
    return months[d.getMonth()] + " " + d.getDate();
  }

  function formatShortMonthYear(dateObj) {
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return months[dateObj.getMonth()] + " '" + String(dateObj.getFullYear()).slice(-2);
  }

  function resolveConferenceSchedule(item, nowMs) {
    if (item.deadlineMs !== null && item.deadlineMs > nowMs) {
      var notifMs = item.notificationMs;
      var notifStr = item.notification;
      var notifEstimated = false;
      if (notifMs === null && item.lastNotificationMs !== null) {
        var nYears = 1;
        var projNotif = addYearsToDateString(item.lastNotification, nYears, item.timezone);
        while (projNotif && projNotif.ms <= item.deadlineMs && nYears < 10) {
          nYears++;
          projNotif = addYearsToDateString(item.lastNotification, nYears, item.timezone);
        }
        if (projNotif) {
          notifMs = projNotif.ms;
          notifStr = projNotif.str.slice(0, 10);
          notifEstimated = true;
        }
      }
      return {
        isEstimated: false,
        sourceStatus: "confirmed",
        effectiveMs: item.deadlineMs,
        effectiveStr: item.deadline,
        effectiveAbstractMs: item.abstractMs,
        effectiveAbstractStr: item.abstractDeadline,
        effectiveNotifMs: notifMs,
        effectiveNotifStr: notifStr,
        notifEstimated: notifEstimated,
        lastPastMs: item.lastDeadlineMs,
        lastPastStr: item.lastDeadline,
        yearsAdded: 0,
        displayYear: item.year
      };
    }

    var pastCandidate = null;
    if (item.deadlineMs !== null && item.deadlineMs <= nowMs) {
      pastCandidate = {
        str: item.deadline,
        ms: item.deadlineMs,
        absStr: item.abstractDeadline,
        absMs: item.abstractMs,
        notifStr: item.notification || item.lastNotification,
        reason: "ended"
      };
    }
    if (item.lastDeadlineMs !== null && item.lastDeadlineMs <= nowMs) {
      if (!pastCandidate || item.lastDeadlineMs > pastCandidate.ms) {
        pastCandidate = {
          str: item.lastDeadline,
          ms: item.lastDeadlineMs,
          absStr: item.lastAbstractDeadline || item.abstractDeadline,
          absMs: item.lastAbstractMs !== null ? item.lastAbstractMs : item.abstractMs,
          notifStr: item.lastNotification || item.notification,
          reason: item.deadlineMs === null ? "tbd" : "ended"
        };
      }
    }

    if (pastCandidate) {
      var years = 1;
      var projected = addYearsToDateString(pastCandidate.str, years, item.timezone);
      while (projected && projected.ms <= nowMs && years < 10) {
        years++;
        projected = addYearsToDateString(pastCandidate.str, years, item.timezone);
      }

      if (projected) {
        var projectedAbs = pastCandidate.absStr
          ? addYearsToDateString(pastCandidate.absStr, years, item.timezone)
          : null;
        var projectedNotif = pastCandidate.notifStr
          ? addYearsToDateString(pastCandidate.notifStr, years, item.timezone)
          : null;
        var nextYear = item.year;
        if (pastCandidate.reason === "ended" && typeof item.year === "number") {
          nextYear = item.year + years;
        }
        return {
          isEstimated: true,
          sourceStatus: pastCandidate.reason,
          effectiveMs: projected.ms,
          effectiveStr: projected.str,
          effectiveAbstractMs: projectedAbs ? projectedAbs.ms : null,
          effectiveAbstractStr: projectedAbs ? projectedAbs.str : "",
          effectiveNotifMs: projectedNotif ? projectedNotif.ms : null,
          effectiveNotifStr: projectedNotif ? projectedNotif.str.slice(0, 10) : "",
          notifEstimated: true,
          lastPastMs: pastCandidate.ms,
          lastPastStr: pastCandidate.str,
          yearsAdded: years,
          displayYear: nextYear
        };
      }
    }

    return {
      isEstimated: false,
      sourceStatus: "tbd",
      effectiveMs: null,
      effectiveStr: "TBD",
      effectiveAbstractMs: null,
      effectiveAbstractStr: "",
      effectiveNotifMs: null,
      effectiveNotifStr: "",
      notifEstimated: false,
      lastPastMs: null,
      lastPastStr: "",
      yearsAdded: 0,
      displayYear: item.year
    };
  }

  function renderDeadlines() {
    var listRoot = byId("deadlines-list");
    if (!listRoot) return;

    var rawList = Array.isArray(data.deadlines) ? data.deadlines : [];
    var clockRoot = byId("ddl-clock");
    var catRoot = byId("ddl-category-filters");
    var rankRoot = byId("ddl-rank-filters");
    var searchInput = byId("ddl-search");
    var showEstimatedInput = byId("ddl-show-estimated");
    var summaryRoot = byId("ddl-summary");
    var timelineRoot = byId("ddl-timeline");
    var rangeRoot = byId("ddl-timeline-ranges");

    var items = rawList.map(function (conf, idx) {
      var tz = conf.timezone || "AoE";
      return {
        index: idx,
        title: conf.title || "Untitled",
        fullName: conf.fullName || "",
        year: conf.year || "",
        cycle: conf.cycle || "",
        category: conf.category || "General",
        rank: conf.rank || "Other",
        deadline: conf.deadline || "TBD",
        abstractDeadline: conf.abstractDeadline || "",
        notification: conf.notification || "",
        lastDeadline: conf.lastDeadline || "",
        lastAbstractDeadline: conf.lastAbstractDeadline || "",
        lastNotification: conf.lastNotification || "",
        timezone: tz,
        date: conf.date || "",
        place: conf.place || "",
        link: conf.link || "",
        note: conf.note || "",
        deadlineMs: parseDeadlineTimestamp(conf.deadline, tz),
        abstractMs: parseDeadlineTimestamp(conf.abstractDeadline, tz),
        notificationMs: parseDeadlineTimestamp(conf.notification, tz),
        lastDeadlineMs: parseDeadlineTimestamp(conf.lastDeadline, tz),
        lastAbstractMs: parseDeadlineTimestamp(conf.lastAbstractDeadline, tz),
        lastNotificationMs: parseDeadlineTimestamp(conf.lastNotification, tz)
      };
    });

    var state = {
      category: "ALL",
      rank: "ALL",
      query: "",
      showEstimated: showEstimatedInput ? Boolean(showEstimatedInput.checked) : true,
      rangeMonths: 12
    };

    var activeCards = [];

    function updateClock(nowMs) {
      if (!clockRoot) return;
      clockRoot.innerHTML = "";

      var localSpan = document.createElement("span");
      localSpan.className = "ddl-clock-item";
      localSpan.innerHTML = "<strong>Local:</strong> " + formatDateTimeInLocal(nowMs);
      clockRoot.appendChild(localSpan);

      var sep = document.createElement("span");
      sep.className = "ddl-clock-sep";
      sep.textContent = "·";
      clockRoot.appendChild(sep);

      var aoeSpan = document.createElement("span");
      aoeSpan.className = "ddl-clock-item";
      aoeSpan.innerHTML = "<strong>AoE:</strong> " + formatDateTimeInAoE(nowMs);
      clockRoot.appendChild(aoeSpan);
    }

    function collectUnique(field, preferredOrder) {
      var seen = {};
      var result = [];
      items.forEach(function (item) {
        var val = String(item[field] || "").trim();
        if (val && !seen[val]) {
          seen[val] = true;
          result.push(val);
        }
      });
      if (Array.isArray(preferredOrder)) {
        result.sort(function (a, b) {
          var ia = preferredOrder.indexOf(a);
          var ib = preferredOrder.indexOf(b);
          if (ia !== -1 && ib !== -1) return ia - ib;
          if (ia !== -1) return -1;
          if (ib !== -1) return 1;
          return a.localeCompare(b);
        });
      }
      return result;
    }

    function buildFilterPills(root, values, stateKey) {
      if (!root) return;
      root.innerHTML = "";
      var allValues = ["ALL"].concat(values);
      allValues.forEach(function (val) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ddl-pill" + (state[stateKey] === val ? " is-active" : "");
        btn.textContent = val === "ALL" ? "All" : val;
        btn.setAttribute("aria-pressed", String(state[stateKey] === val));
        btn.addEventListener("click", function () {
          state[stateKey] = val;
          buildFilterPills(root, values, stateKey);
          renderList();
        });
        root.appendChild(btn);
      });
    }

    function classifySchedule(sched, nowMs) {
      if (sched.effectiveMs === null) return "tbd";
      if (sched.isEstimated) return "estimated";
      var diff = sched.effectiveMs - nowMs;
      if (diff <= 0) return "ended";
      var days = diff / 86400000;
      if (days <= 14) return "urgent";
      if (days <= 45) return "soon";
      return "upcoming";
    }

    function scrollToCard(index) {
      var target = byId("ddl-card-" + index);
      if (!target) return;
      if (typeof target.scrollIntoView === "function") {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      target.classList.add("is-highlighted");
      window.setTimeout(function () {
        target.classList.remove("is-highlighted");
      }, 1500);
    }

    function renderTimeline(entries, nowMs) {
      if (!timelineRoot) return;
      timelineRoot.innerHTML = "";

      var plottable = entries.filter(function (e) {
        return e.sched.effectiveMs !== null;
      });

      if (plottable.length === 0) {
        var empty = document.createElement("div");
        empty.className = "ddl-timeline-empty";
        empty.textContent = "No deadlines to plot in the current filter.";
        timelineRoot.appendChild(empty);
        return;
      }

      var nowDate = new Date(nowMs);
      var startDate = new Date(nowDate.getFullYear(), nowDate.getMonth(), 1);
      var endDate = new Date(nowDate.getFullYear(), nowDate.getMonth() + state.rangeMonths, 1);
      var startMs = startDate.getTime();
      var endMs = endDate.getTime();
      var spanMs = Math.max(1, endMs - startMs);

      function toPct(ms) {
        return ((ms - startMs) / spanMs) * 100;
      }

      var todayPct = Math.max(0, Math.min(100, toPct(nowMs)));

      var months = [];
      for (var i = 0; i < state.rangeMonths; i++) {
        var mStart = new Date(startDate.getFullYear(), startDate.getMonth() + i, 1);
        var mNext = new Date(startDate.getFullYear(), startDate.getMonth() + i + 1, 1);
        months.push({
          label: formatShortMonthYear(mStart),
          leftPct: toPct(mStart.getTime()),
          widthPct: ((mNext.getTime() - mStart.getTime()) / spanMs) * 100
        });
      }

      var inner = document.createElement("div");
      inner.className = "ddl-tl-inner";

      // Axis header
      var axisRow = document.createElement("div");
      axisRow.className = "ddl-tl-row ddl-tl-axis-row";

      var axisLabel = document.createElement("div");
      axisLabel.className = "ddl-tl-label ddl-tl-axis-label";
      axisLabel.textContent = "Conference";
      axisRow.appendChild(axisLabel);

      var axisTrack = document.createElement("div");
      axisTrack.className = "ddl-tl-track ddl-tl-axis-track";

      months.forEach(function (m) {
        var tick = document.createElement("div");
        tick.className = "ddl-tl-month";
        tick.style.left = m.leftPct.toFixed(3) + "%";
        tick.style.width = m.widthPct.toFixed(3) + "%";
        tick.textContent = m.label;
        axisTrack.appendChild(tick);
      });

      var todayBadge = document.createElement("div");
      todayBadge.className = "ddl-tl-today-badge";
      todayBadge.style.left = todayPct.toFixed(3) + "%";
      todayBadge.textContent = "Today";
      axisTrack.appendChild(todayBadge);

      axisRow.appendChild(axisTrack);
      inner.appendChild(axisRow);

      // Conference rows
      plottable.forEach(function (entry) {
        var item = entry.item;
        var sched = entry.sched;
        var status = classifySchedule(sched, nowMs);

        var row = document.createElement("div");
        row.className = "ddl-tl-row ddl-tl-row--" + status;

        var labelBtn = document.createElement("button");
        labelBtn.type = "button";
        labelBtn.className = "ddl-tl-label ddl-tl-label-btn";
        labelBtn.title = "Jump to " + item.title + (sched.displayYear ? " " + sched.displayYear : "");
        labelBtn.addEventListener("click", function () {
          scrollToCard(item.index);
        });

        var dot = document.createElement("span");
        dot.className = "ddl-tl-rank-dot " + getRankClass(item.rank);
        labelBtn.appendChild(dot);

        var nameSpan = document.createElement("span");
        nameSpan.className = "ddl-tl-name";
        nameSpan.textContent =
          item.title +
          (sched.displayYear ? " '" + String(sched.displayYear).slice(-2) : "") +
          (item.cycle ? " (" + item.cycle + ")" : "") +
          (sched.isEstimated ? "*" : "");
        labelBtn.appendChild(nameSpan);
        row.appendChild(labelBtn);

        var track = document.createElement("div");
        track.className = "ddl-tl-track";

        // Month vertical guides
        months.forEach(function (m, idx) {
          if (idx === 0) return;
          var guide = document.createElement("span");
          guide.className = "ddl-tl-gridline";
          guide.style.left = m.leftPct.toFixed(3) + "%";
          track.appendChild(guide);
        });

        // Today vertical line
        var todayLine = document.createElement("span");
        todayLine.className = "ddl-tl-today-line";
        todayLine.style.left = todayPct.toFixed(3) + "%";
        track.appendChild(todayLine);

        var ddlPct = toPct(sched.effectiveMs);
        var inWindow = ddlPct >= 0 && ddlPct <= 100;
        var clampedEnd = Math.max(todayPct, Math.min(100, ddlPct));
        var hasNotif = sched.effectiveNotifMs !== null && sched.effectiveNotifMs > sched.effectiveMs;
        var notifPct = hasNotif ? toPct(sched.effectiveNotifMs) : null;
        var notifInWindow = hasNotif && notifPct >= 0 && notifPct <= 100;

        // Lead bar from Today to DDL
        if (ddlPct > todayPct) {
          var bar = document.createElement("span");
          bar.className =
            "ddl-tl-bar ddl-tl-bar--" + status + (sched.isEstimated ? " is-estimated" : "");
          bar.style.left = todayPct.toFixed(3) + "%";
          bar.style.width = Math.max(0.8, clampedEnd - todayPct).toFixed(3) + "%";
          track.appendChild(bar);
        }

        // Review span bar from Paper DDL to Notification
        if (hasNotif && ddlPct < 100 && notifPct > 0) {
          var revStart = Math.max(0, ddlPct);
          var revEnd = Math.min(100, notifPct);
          if (revEnd > revStart) {
            var revBar = document.createElement("span");
            revBar.className =
              "ddl-tl-review-bar" + (sched.notifEstimated ? " is-estimated" : "");
            revBar.style.left = revStart.toFixed(3) + "%";
            revBar.style.width = Math.max(0.8, revEnd - revStart).toFixed(3) + "%";
            revBar.title =
              "Review period → " +
              (sched.notifEstimated ? "Est. Notification: ~" : "Notification: ") +
              sched.effectiveNotifStr;
            track.appendChild(revBar);
          }
        }

        // Abstract DDL marker
        if (sched.effectiveAbstractMs !== null && sched.effectiveAbstractMs > nowMs) {
          var absPct = toPct(sched.effectiveAbstractMs);
          if (absPct >= 0 && absPct <= 100) {
            var absMark = document.createElement("span");
            absMark.className =
              "ddl-tl-marker ddl-tl-marker--abstract" + (sched.isEstimated ? " is-estimated" : "");
            absMark.style.left = absPct.toFixed(3) + "%";
            absMark.title =
              (sched.isEstimated ? "Est. Abstract DDL: " : "Abstract DDL: ") +
              formatDateTimeInLocal(sched.effectiveAbstractMs);
            track.appendChild(absMark);
          }
        }

        if (inWindow) {
          var ddlMark = document.createElement("button");
          ddlMark.type = "button";
          ddlMark.className =
            "ddl-tl-marker ddl-tl-marker--" + status + (sched.isEstimated ? " is-estimated" : "");
          ddlMark.style.left = ddlPct.toFixed(3) + "%";
          ddlMark.title =
            item.title +
            (sched.isEstimated ? " (Est. from past DDL " + sched.lastPastStr + "): " : " DDL: ") +
            formatDateTimeInLocal(sched.effectiveMs);
          ddlMark.addEventListener("click", function () {
            scrollToCard(item.index);
          });
          track.appendChild(ddlMark);

          var placeDdlLeft = ddlPct > 84 || (hasNotif && ddlPct > 14);
          var dateTag = document.createElement("span");
          dateTag.className = "ddl-tl-date-tag" + (placeDdlLeft ? " is-left" : "");
          dateTag.style.left = ddlPct.toFixed(3) + "%";
          dateTag.textContent = (sched.isEstimated ? "~" : "") + formatShortMonthDay(sched.effectiveMs);
          track.appendChild(dateTag);
        } else if (ddlPct > 100) {
          var overflowTag = document.createElement("span");
          overflowTag.className = "ddl-tl-overflow";
          overflowTag.textContent =
            (sched.isEstimated ? "~" : "") + formatShortMonthDay(sched.effectiveMs) + " →";
          overflowTag.title = "Beyond current window (" + formatDateTimeInLocal(sched.effectiveMs) + ")";
          track.appendChild(overflowTag);
        }

        // Notification marker
        if (notifInWindow) {
          var notifMark = document.createElement("span");
          notifMark.className =
            "ddl-tl-marker ddl-tl-marker--notif" + (sched.notifEstimated ? " is-estimated" : "");
          notifMark.style.left = notifPct.toFixed(3) + "%";
          notifMark.title =
            item.title +
            (sched.notifEstimated ? " Est. Notification: ~" : " Notification: ") +
            sched.effectiveNotifStr;
          track.appendChild(notifMark);

          var notifTag = document.createElement("span");
          notifTag.className =
            "ddl-tl-date-tag ddl-tl-notif-tag" + (notifPct > 84 ? " is-left" : "");
          notifTag.style.left = notifPct.toFixed(3) + "%";
          notifTag.textContent =
            (sched.notifEstimated ? "~" : "") + formatShortMonthDay(sched.effectiveNotifMs);
          track.appendChild(notifTag);
        } else if (hasNotif && inWindow && notifPct > 100 && ddlPct < 78) {
          var notifOverflow = document.createElement("span");
          notifOverflow.className = "ddl-tl-overflow ddl-tl-overflow--notif";
          notifOverflow.textContent =
            "Notif " + (sched.notifEstimated ? "~" : "") + formatShortMonthDay(sched.effectiveNotifMs) + " →";
          notifOverflow.title = "Notification beyond current window (" + sched.effectiveNotifStr + ")";
          track.appendChild(notifOverflow);
        }

        row.appendChild(track);
        inner.appendChild(row);
      });

      timelineRoot.appendChild(inner);
    }

    function buildCard(entry, nowMs) {
      var item = entry.item;
      var sched = entry.sched;
      var status = classifySchedule(sched, nowMs);
      var card = document.createElement("article");
      card.id = "ddl-card-" + item.index;
      card.className = "ddl-card ddl-card--" + status;

      var left = document.createElement("div");
      left.className = "ddl-card-info";

      var header = document.createElement("div");
      header.className = "ddl-card-header";

      var heading = document.createElement("h2");
      heading.className = "ddl-card-title";
      var titleLabel = sched.displayYear ? item.title + " " + sched.displayYear : item.title;
      if (isClickableUrl(item.link)) {
        var link = document.createElement("a");
        link.href = item.link.trim();
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = titleLabel;
        heading.appendChild(link);
      } else {
        heading.textContent = titleLabel;
      }
      header.appendChild(heading);

      var badges = document.createElement("div");
      badges.className = "ddl-badges";

      if (item.rank) {
        var rankBadge = document.createElement("span");
        rankBadge.className = "ddl-badge " + getRankClass(item.rank);
        rankBadge.textContent = item.rank;
        badges.appendChild(rankBadge);
      }

      if (item.category) {
        var catBadge = document.createElement("span");
        catBadge.className = "ddl-badge ddl-badge-cat";
        catBadge.textContent = item.category;
        badges.appendChild(catBadge);
      }

      if (item.cycle) {
        var cycleBadge = document.createElement("span");
        cycleBadge.className = "ddl-badge ddl-badge-cycle";
        cycleBadge.textContent = item.cycle;
        badges.appendChild(cycleBadge);
      }

      if (sched.isEstimated) {
        var estBadge = document.createElement("span");
        estBadge.className = "ddl-badge ddl-badge-est";
        estBadge.textContent =
          sched.sourceStatus === "tbd" ? "TBD · Est. from Past DDL" : "Ended · Est. Next Cycle";
        badges.appendChild(estBadge);
      }

      header.appendChild(badges);
      left.appendChild(header);

      if (item.fullName) {
        var fullNameEl = document.createElement("p");
        fullNameEl.className = "ddl-fullname";
        fullNameEl.textContent = item.fullName;
        left.appendChild(fullNameEl);
      }

      var meta = document.createElement("div");
      meta.className = "ddl-meta";

      if (item.date || item.place) {
        var whenWhere = document.createElement("span");
        whenWhere.className = "ddl-meta-item";
        var parts = [];
        if (item.date) parts.push(item.date);
        if (item.place) parts.push(item.place);
        whenWhere.textContent = parts.join(" · ");
        meta.appendChild(whenWhere);
      }

      if (sched.isEstimated) {
        var estLocal = document.createElement("span");
        estLocal.className = "ddl-meta-item ddl-meta-time ddl-meta-est-time";
        estLocal.innerHTML = "<strong>Est. DDL:</strong> ~" + formatDateTimeInLocal(sched.effectiveMs);
        meta.appendChild(estLocal);

        var lastRef = document.createElement("span");
        lastRef.className = "ddl-meta-item ddl-meta-last";
        lastRef.innerHTML =
          "<strong>Latest Past DDL:</strong> " + sched.lastPastStr + " (" + item.timezone + ")";
        meta.appendChild(lastRef);
      } else if (sched.effectiveMs !== null) {
        var ddlLocal = document.createElement("span");
        ddlLocal.className = "ddl-meta-item ddl-meta-time";
        ddlLocal.innerHTML = "<strong>DDL:</strong> " + formatDateTimeInLocal(sched.effectiveMs);
        meta.appendChild(ddlLocal);

        var ddlRaw = document.createElement("span");
        ddlRaw.className = "ddl-meta-item ddl-meta-orig";
        ddlRaw.textContent = "(" + sched.effectiveStr + " " + item.timezone + ")";
        meta.appendChild(ddlRaw);
      } else {
        var ddlTbd = document.createElement("span");
        ddlTbd.className = "ddl-meta-item";
        ddlTbd.innerHTML = "<strong>DDL:</strong> TBD";
        meta.appendChild(ddlTbd);
      }

      if (sched.effectiveAbstractMs !== null) {
        var absLine = document.createElement("span");
        absLine.className = "ddl-meta-item ddl-meta-abs";
        absLine.innerHTML =
          "<strong>" +
          (sched.isEstimated ? "Est. Abstract:" : "Abstract:") +
          "</strong> " +
          (sched.isEstimated ? "~" : "") +
          formatDateTimeInLocal(sched.effectiveAbstractMs);
        meta.appendChild(absLine);
      }

      if (sched.effectiveNotifMs !== null) {
        var notifLine = document.createElement("span");
        notifLine.className = "ddl-meta-item ddl-meta-notif";
        notifLine.innerHTML =
          "<strong>" +
          (sched.notifEstimated ? "Est. Notification:" : "Notification:") +
          "</strong> " +
          (sched.notifEstimated ? "~" : "") +
          sched.effectiveNotifStr;
        meta.appendChild(notifLine);
      }

      left.appendChild(meta);

      if (item.note) {
        var noteEl = document.createElement("p");
        noteEl.className = "ddl-note";
        noteEl.textContent = item.note;
        left.appendChild(noteEl);
      }

      var right = document.createElement("div");
      right.className = "ddl-card-countdown";

      var statusTag = document.createElement("div");
      statusTag.className = "ddl-status-tag";
      right.appendChild(statusTag);

      var timerWrap = document.createElement("div");
      timerWrap.className = "ddl-timer";
      right.appendChild(timerWrap);

      var subCountdown = document.createElement("div");
      subCountdown.className = "ddl-sub-countdown";
      right.appendChild(subCountdown);

      card.appendChild(left);
      card.appendChild(right);

      var ref = {
        item: item,
        sched: sched,
        card: card,
        status: status,
        statusTag: statusTag,
        timerWrap: timerWrap,
        subCountdown: subCountdown
      };
      updateCardTimer(ref, nowMs);
      return ref;
    }

    function updateCardTimer(ref, nowMs) {
      var sched = ref.sched;
      var status = classifySchedule(sched, nowMs);
      if (status !== ref.status) {
        ref.card.className = "ddl-card ddl-card--" + status;
        ref.status = status;
      }

      if (status === "tbd") {
        ref.statusTag.textContent = "To Be Announced";
        ref.timerWrap.innerHTML = '<div class="ddl-timer-tbd">TBD</div>';
        ref.subCountdown.textContent = "";
        return;
      }

      var remaining = splitDuration(sched.effectiveMs - nowMs);
      if (sched.isEstimated) {
        ref.statusTag.textContent = "Projected (+" + sched.yearsAdded + "y from past DDL)";
      } else if (status === "urgent") {
        ref.statusTag.textContent = "Due Soon";
      } else if (status === "soon") {
        ref.statusTag.textContent = "Approaching";
      } else {
        ref.statusTag.textContent = "Upcoming";
      }

      ref.timerWrap.innerHTML =
        '<div class="ddl-unit"><span class="ddl-num">' + remaining.days + '</span><span class="ddl-lbl">Days</span></div>' +
        '<div class="ddl-unit"><span class="ddl-num">' + pad2(remaining.hours) + '</span><span class="ddl-lbl">Hrs</span></div>' +
        '<div class="ddl-unit"><span class="ddl-num">' + pad2(remaining.minutes) + '</span><span class="ddl-lbl">Min</span></div>' +
        '<div class="ddl-unit"><span class="ddl-num">' + pad2(remaining.seconds) + '</span><span class="ddl-lbl">Sec</span></div>';

      if (sched.isEstimated && sched.lastPastMs !== null) {
        var sinceLast = splitDuration(nowMs - sched.lastPastMs);
        ref.subCountdown.textContent =
          "Last DDL was " +
          (sinceLast.days > 0 ? sinceLast.days + "d ago" : sinceLast.hours + "h ago") +
          " (" +
          sched.lastPastStr.slice(0, 10) +
          ")";
      } else if (sched.effectiveAbstractMs !== null && sched.effectiveAbstractMs > nowMs) {
        var absRem = splitDuration(sched.effectiveAbstractMs - nowMs);
        ref.subCountdown.textContent =
          "Abstract in " +
          absRem.days +
          "d " +
          pad2(absRem.hours) +
          ":" +
          pad2(absRem.minutes) +
          ":" +
          pad2(absRem.seconds);
      } else if (sched.effectiveAbstractMs !== null && sched.effectiveAbstractMs <= nowMs) {
        ref.subCountdown.textContent = "Abstract DDL passed";
      } else {
        ref.subCountdown.textContent = "";
      }
    }

    function renderList() {
      var nowMs = Date.now();
      var q = state.query.trim().toLowerCase();

      var resolved = items.map(function (item) {
        return { item: item, sched: resolveConferenceSchedule(item, nowMs) };
      });

      var filtered = resolved.filter(function (entry) {
        var item = entry.item;
        var sched = entry.sched;
        if (state.category !== "ALL" && item.category !== state.category) return false;
        if (state.rank !== "ALL" && item.rank !== state.rank) return false;
        if (!state.showEstimated && sched.isEstimated) return false;
        if (q) {
          var haystack = (
            item.title +
            " " +
            sched.displayYear +
            " " +
            item.cycle +
            " " +
            item.fullName +
            " " +
            item.category +
            " " +
            item.rank +
            " " +
            item.place +
            " " +
            item.note
          ).toLowerCase();
          if (haystack.indexOf(q) === -1) return false;
        }
        return true;
      });

      var confirmedCount = 0;
      var estimatedCount = 0;
      var tbdCount = 0;
      filtered.forEach(function (entry) {
        if (entry.sched.effectiveMs === null) tbdCount++;
        else if (entry.sched.isEstimated) estimatedCount++;
        else confirmedCount++;
      });

      if (summaryRoot) {
        var parts = [confirmedCount + " confirmed", estimatedCount + " estimated (past DDL)"];
        if (tbdCount > 0) parts.push(tbdCount + " TBD");
        summaryRoot.textContent = parts.join(" · ");
      }

      filtered.sort(function (a, b) {
        var ga = a.sched.effectiveMs === null ? 1 : 0;
        var gb = b.sched.effectiveMs === null ? 1 : 0;
        if (ga !== gb) return ga - gb;
        if (ga === 0) return a.sched.effectiveMs - b.sched.effectiveMs;
        return a.item.title.localeCompare(b.item.title);
      });

      renderTimeline(filtered, nowMs);

      listRoot.innerHTML = "";
      activeCards = [];

      if (filtered.length === 0) {
        var empty = document.createElement("div");
        empty.className = "ddl-empty";
        empty.textContent = "No conferences match the current filters.";
        listRoot.appendChild(empty);
        return;
      }

      filtered.forEach(function (entry) {
        var ref = buildCard(entry, nowMs);
        activeCards.push(ref);
        listRoot.appendChild(ref.card);
      });
    }

    buildFilterPills(catRoot, collectUnique("category", ["ARCH", "NET", "EDA", "SYS"]), "category");
    buildFilterPills(rankRoot, collectUnique("rank", ["CCF A", "CCF B", "CCF C", "Other"]), "rank");

    if (rangeRoot) {
      Array.prototype.forEach.call(rangeRoot.querySelectorAll("button[data-range]"), function (btn) {
        btn.addEventListener("click", function () {
          var months = Number(btn.getAttribute("data-range")) || 12;
          state.rangeMonths = months;
          Array.prototype.forEach.call(rangeRoot.querySelectorAll("button[data-range]"), function (b) {
            var active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", String(active));
          });
          renderList();
        });
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.query = searchInput.value || "";
        renderList();
      });
    }

    if (showEstimatedInput) {
      showEstimatedInput.addEventListener("change", function () {
        state.showEstimated = Boolean(showEstimatedInput.checked);
        renderList();
      });
    }

    var nowInit = Date.now();
    updateClock(nowInit);
    renderList();

    window.setInterval(function () {
      var nowMs = Date.now();
      updateClock(nowMs);
      var needsResort = false;
      activeCards.forEach(function (ref) {
        if (ref.sched.effectiveMs !== null && ref.sched.effectiveMs <= nowMs) {
          needsResort = true;
          return;
        }
        updateCardTimer(ref, nowMs);
      });
      if (needsResort) {
        renderList();
      }
    }, 1000);
  }

  function runByPage() {
    var page = document.body.getAttribute("data-page");

    if (page === "home") {
      renderResearchInterests();
      renderHighlights();
      renderNews("news-by-year");
    }

    if (page === "people") {
      renderPeople();
    }

    if (page === "publications") {
      renderPublications();
    }

    if (page === "articles") {
      renderArticles();
    }

    if (page === "deadlines") {
      renderDeadlines();
    }
  }

  setCopyrightYear();
  setLastModified();
  runByPage();
})();
