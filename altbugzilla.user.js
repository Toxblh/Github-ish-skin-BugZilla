// ==UserScript==
// @name           Github-ish skin BugZilla
// @name:ru        BugZilla скин под Github
// @description    Modern GitHub-inspired light/dark theme for ALT Bugzilla.
// @description:ru Современная светлая и тёмная тема ALT Bugzilla в стиле GitHub.
// @grant          GM_getResourceText
// @connect        raw.githubusercontent.com
// @require        https://raw.githubusercontent.com/CatSema/Github-ish-skin-BugZilla/refs/heads/master/script.js
// @resource css   https://raw.githubusercontent.com/CatSema/Github-ish-skin-BugZilla/refs/heads/master/styles.css
// @match          https://bugzilla.altlinux.org/*
// @match          https://bugzilla.altlinux.com/*
// @match          https://bugzilla.altlinux.ru/*
// @run-at         document-start
// @namespace      altbugzilla
// @version        2.0.1
// @icon           https://bugzilla.altlinux.org/images/favicon.svg
// @author         Toxblh
// @homepageURL    https://github.com/CatSema/Github-ish-skin-BugZilla
// @updateURL      https://raw.githubusercontent.com/CatSema/Github-ish-skin-BugZilla/refs/heads/master/altbugzilla.user.js
// @downloadURL    https://raw.githubusercontent.com/CatSema/Github-ish-skin-BugZilla/refs/heads/master/altbugzilla.user.js
// @supportURL     https://github.com/CatSema/Github-ish-skin-BugZilla/issues
// ==/UserScript==

(function () {
    "use strict";

    const css = GM_getResourceText("css");

    function mountStyles() {
        const target = document.head || document.documentElement;
        if (!target) {
            return;
        }

        let style = document.getElementById("github-ish-bugzilla-style");
        if (!style) {
            style = document.createElement("style");
            style.id = "github-ish-bugzilla-style";
            style.textContent = css;
        }

        // Re-append so the theme stays after Bugzilla's own stylesheets.
        target.appendChild(style);
    }

    mountStyles();

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountStyles, { once: true });
    }

    window.addEventListener("load", mountStyles, { once: true });
})();
