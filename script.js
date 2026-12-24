(() => {
    'use strict';

    const GRAVATAR_HOST = 'https://secure.gravatar.com/avatar/';
    const USER_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.561 8.073a6.005 6.005 0 0 1 3.432 5.142.75.75 0 1 1-1.498.07 4.5 4.5 0 0 0-8.99 0 .75.75 0 0 1-1.498-.07 6.004 6.004 0 0 1 3.431-5.142 3.999 3.999 0 1 1 5.123 0ZM10.5 5a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Z"></path></svg>';
    const SORT_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.75 2.25a.75.75 0 0 1 .75.75v9.19l1.22-1.22a.75.75 0 1 1 1.06 1.06l-2.5 2.5a.75.75 0 0 1-1.06 0l-2.5-2.5a.75.75 0 1 1 1.06-1.06L3 12.19V3a.75.75 0 0 1 .75-.75Zm6.5 11.5a.75.75 0 0 1-.53-1.28L11 11.25V3a.75.75 0 0 1 1.5 0v8.25l1.22-1.22a.75.75 0 1 1 1.06 1.06l-2.5 2.5a.75.75 0 0 1-.53.22Z"></path></svg>';
    const STATUS_SVGS = {
        open: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"></path><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z"></path></svg>',
        closed: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M11.28 6.78a.75.75 0 0 0-1.06-1.06L7.25 8.69 5.78 7.22a.75.75 0 0 0-1.06 1.06l2 2a.75.75 0 0 0 1.06 0l3.5-3.5Z"></path><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z"></path></svg>',
        reopened: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"></path><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z"></path></svg>',
        unconfirmed: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"></path><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z"></path></svg>'
    };

    const STATUS_META = {
        UNCONFIRMED: {
            kind: 'unconfirmed',
            ru: 'Неподтверждена',
            en: 'Unconfirmed'
        },
        NEW: {
            kind: 'open',
            ru: 'Новая',
            en: 'New'
        },
        ASSIGNED: {
            kind: 'open',
            ru: 'Назначена',
            en: 'Assigned'
        },
        REOPENED: {
            kind: 'reopened',
            ru: 'Переоткрыта',
            en: 'Reopened'
        },
        RESOLVED: {
            kind: 'closed',
            ru: 'Решена',
            en: 'Resolved'
        },
        VERIFIED: {
            kind: 'closed',
            ru: 'Проверена',
            en: 'Verified'
        },
        CLOSED: {
            kind: 'closed',
            ru: 'Закрыта',
            en: 'Closed'
        }
    };

    const SEVERITY_META = {
        blocker: {
            color: 'red',
            ru: 'Блокирующая',
            en: 'Blocker'
        },
        critical: {
            color: 'red',
            ru: 'Критическая',
            en: 'Critical'
        },
        major: {
            color: 'orange',
            ru: 'Серьёзная',
            en: 'Major'
        },
        normal: {
            color: 'green',
            ru: 'Нормальная',
            en: 'Normal'
        },
        minor: {
            color: 'blue',
            ru: 'Незначительная',
            en: 'Minor'
        },
        trivial: {
            color: 'purple',
            ru: 'Тривиальная',
            en: 'Trivial'
        },
        enhancement: {
            color: 'teal',
            ru: 'Улучшение',
            en: 'Enhancement'
        }
    };

    const TIME_ZONE_OFFSETS = {
        UTC: 0,
        GMT: 0,
        WET: 0,
        WEST: 60,
        CET: 60,
        CEST: 120,
        EET: 120,
        EEST: 180,
        MSK: 180,
        MSD: 240,
        EST: -300,
        EDT: -240,
        CST: -360,
        CDT: -300,
        MST: -420,
        MDT: -360,
        PST: -480,
        PDT: -420
    };

    const KNOWN_COLUMN_CLASSES = [
        'bz_id_column',
        'bz_bug_status_column',
        'bz_resolution_column',
        'bz_bug_severity_column',
        'bz_product_column',
        'bz_component_column',
        'bz_assigned_to_column',
        'bz_reporter_column',
        'bz_short_desc_column',
        'bz_opendate_column'
    ];

    const MD5_SHIFTS = [
        7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
        5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
        4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
        6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21
    ];
    const MD5_CONSTANTS = new Uint32Array(64);
    for (let i = 0; i < 64; i += 1) {
        MD5_CONSTANTS[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) >>> 0;
    }

    function pageLocale() {
        const language = (document.documentElement.lang || 'ru').toLowerCase();
        return language.startsWith('en') ? 'en' : 'ru';
    }

    function normalizeText(value) {
        return String(value || '')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function createElement(tagName, className, text) {
        const element = document.createElement(tagName);
        if (className) {
            element.className = className;
        }
        if (text !== undefined) {
            element.textContent = text;
        }
        return element;
    }

    function md5Hex(value) {
        const input = String(value).trim().toLowerCase();
        let bytes;
        if (typeof TextEncoder !== 'undefined') {
            bytes = new TextEncoder().encode(input);
        } else {
            const encoded = unescape(encodeURIComponent(input));
            bytes = Uint8Array.from(encoded, (character) => character.charCodeAt(0));
        }

        const bitLength = bytes.length * 8;
        const paddedLength = ((bytes.length + 9 + 63) >> 6) << 6;
        const buffer = new Uint8Array(paddedLength);
        buffer.set(bytes);
        buffer[bytes.length] = 0x80;

        const view = new DataView(buffer.buffer);
        view.setUint32(paddedLength - 8, bitLength >>> 0, true);
        view.setUint32(
            paddedLength - 4,
            Math.floor(bitLength / 4294967296),
            true
        );

        let stateA = 0x67452301;
        let stateB = 0xefcdab89;
        let stateC = 0x98badcfe;
        let stateD = 0x10325476;
        const words = new Uint32Array(16);

        for (let offset = 0; offset < paddedLength; offset += 64) {
            for (let index = 0; index < 16; index += 1) {
                words[index] = view.getUint32(offset + index * 4, true);
            }

            let a = stateA;
            let b = stateB;
            let c = stateC;
            let d = stateD;

            for (let index = 0; index < 64; index += 1) {
                let mix;
                let wordIndex;

                if (index < 16) {
                    mix = (b & c) | (~b & d);
                    wordIndex = index;
                } else if (index < 32) {
                    mix = (d & b) | (~d & c);
                    wordIndex = (5 * index + 1) % 16;
                } else if (index < 48) {
                    mix = b ^ c ^ d;
                    wordIndex = (3 * index + 5) % 16;
                } else {
                    mix = c ^ (b | ~d);
                    wordIndex = (7 * index) % 16;
                }

                const sum = (a + mix + MD5_CONSTANTS[index] + words[wordIndex]) >>> 0;
                const shift = MD5_SHIFTS[index];
                const rotated = ((sum << shift) | (sum >>> (32 - shift))) >>> 0;
                const nextB = (b + rotated) >>> 0;

                a = d;
                d = c;
                c = b;
                b = nextB;
            }

            stateA = (stateA + a) >>> 0;
            stateB = (stateB + b) >>> 0;
            stateC = (stateC + c) >>> 0;
            stateD = (stateD + d) >>> 0;
        }

        const digest = new Uint8Array(16);
        const digestView = new DataView(digest.buffer);
        digestView.setUint32(0, stateA, true);
        digestView.setUint32(4, stateB, true);
        digestView.setUint32(8, stateC, true);
        digestView.setUint32(12, stateD, true);
        return Array.from(digest, (byte) => byte.toString(16).padStart(2, '0')).join('');
    }

    function getTimeZoneOffset(zone) {
        if (!zone) {
            return null;
        }
        const normalizedZone = zone.toUpperCase();
        if (Object.prototype.hasOwnProperty.call(TIME_ZONE_OFFSETS, normalizedZone)) {
            return TIME_ZONE_OFFSETS[normalizedZone];
        }
        const numericMatch = normalizedZone.match(/^([+-])(\d{2}):?(\d{2})$/);
        if (!numericMatch) {
            return null;
        }
        const sign = numericMatch[1] === '-' ? -1 : 1;
        return sign * (Number(numericMatch[2]) * 60 + Number(numericMatch[3]));
    }

    function parseDateString(dateString, now = new Date()) {
        const value = normalizeText(dateString);
        if (!value) {
            return null;
        }

        const dateTimeMatch = value.match(
            /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?(?:\s+([A-Z]{2,5}|[+-]\d{2}:?\d{2}))?)?$/
        );

        if (dateTimeMatch) {
            const year = Number(dateTimeMatch[1]);
            const month = Number(dateTimeMatch[2]) - 1;
            const day = Number(dateTimeMatch[3]);
            const hours = Number(dateTimeMatch[4] || 0);
            const minutes = Number(dateTimeMatch[5] || 0);
            const seconds = Number(dateTimeMatch[6] || 0);
            const zoneOffset = getTimeZoneOffset(dateTimeMatch[7]);

            if (zoneOffset !== null) {
                return new Date(
                    Date.UTC(year, month, day, hours, minutes, seconds) -
                    zoneOffset * 60 * 1000
                );
            }

            const localDate = new Date(year, month, day, hours, minutes, seconds);
            return Number.isNaN(localDate.getTime()) ? null : localDate;
        }

        const timeMatch = value.match(/^(\d{2}):(\d{2})(?::(\d{2}))?$/);
        if (timeMatch) {
            return new Date(
                now.getFullYear(),
                now.getMonth(),
                now.getDate(),
                Number(timeMatch[1]),
                Number(timeMatch[2]),
                Number(timeMatch[3] || 0)
            );
        }

        const weekdayMatch = value.match(/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\s+(\d{2}):(\d{2})$/);
        if (weekdayMatch) {
            const weekdayIndex = {
                Sun: 0,
                Mon: 1,
                Tue: 2,
                Wed: 3,
                Thu: 4,
                Fri: 5,
                Sat: 6
            }[weekdayMatch[1]];
            const result = new Date(now);
            let dayOffset = weekdayIndex - result.getDay();
            if (dayOffset > 0) {
                dayOffset -= 7;
            }
            result.setDate(result.getDate() + dayOffset);
            result.setHours(Number(weekdayMatch[2]), Number(weekdayMatch[3]), 0, 0);
            return result;
        }

        const fallbackDate = new Date(value);
        return Number.isNaN(fallbackDate.getTime()) ? null : fallbackDate;
    }

    function formatRelativeTime(date, locale = pageLocale()) {
        const now = new Date();
        const differenceMs = date.getTime() - now.getTime();
        const absoluteMs = Math.abs(differenceMs);

        if (absoluteMs < 45000) {
            return locale === 'ru' ? 'только что' : 'just now';
        }

        const units = [
            ['year', 365 * 24 * 60 * 60 * 1000],
            ['month', 30 * 24 * 60 * 60 * 1000],
            ['week', 7 * 24 * 60 * 60 * 1000],
            ['day', 24 * 60 * 60 * 1000],
            ['hour', 60 * 60 * 1000],
            ['minute', 60 * 1000]
        ];

        let selectedUnit = units[units.length - 1];
        for (const unit of units) {
            if (absoluteMs >= unit[1]) {
                selectedUnit = unit;
                break;
            }
        }

        const amount = Math.round(differenceMs / selectedUnit[1]);
        if (typeof Intl !== 'undefined' && Intl.RelativeTimeFormat) {
            return new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(
                amount,
                selectedUnit[0]
            );
        }

        return locale === 'ru'
            ? `${Math.abs(amount)} ${selectedUnit[0]} назад`
            : `${Math.abs(amount)} ${selectedUnit[0]}${Math.abs(amount) === 1 ? '' : 's'} ago`;
    }

    function insertAvatar(container, email, size = 80) {
        if (!container) {
            return;
        }

        const target = container.classList && container.classList.contains('vcard')
            ? container
            : container.closest && container.closest('.vcard');
        if (!target || target.querySelector('.bz_avatar')) {
            return;
        }

        const emailHash = md5Hex(email);
        if (!emailHash) {
            return;
        }

        const image = document.createElement('img');
        image.src = `${GRAVATAR_HOST}${emailHash}?s=${size}&d=identicon&r=g`;
        image.alt = '';
        image.setAttribute('aria-hidden', 'true');
        image.loading = 'lazy';
        image.decoding = 'async';
        image.referrerPolicy = 'no-referrer';
        image.classList.add('bz_avatar');
        target.prepend(image);
    }

    function abzAvatars() {
        const emailLinks = document.querySelectorAll('a.email[href^="mailto:"]');

        if (emailLinks.length) {
            emailLinks.forEach((link) => {
                const href = link.getAttribute('href') || '';
                const rawEmail = href.replace(/^mailto:/i, '').split('?')[0];
                let email = rawEmail;
                try {
                    email = decodeURIComponent(rawEmail);
                } catch (error) {
                    console.debug('GitHub-ish skin: invalid mailto link', error);
                }
                email = email.trim();
                if (email) {
                    insertAvatar(link.closest('.vcard') || link.parentElement, email);
                }
            });
            return;
        }

        const bugIdElement = document.querySelector('input[name="id"]');
        if (!bugIdElement || !location.pathname.includes('show_bug.cgi')) {
            return;
        }

        const bugId = bugIdElement.value;
        if (!bugId) {
            return;
        }

        const bugUrl = new URL(`/rest/bug/${encodeURIComponent(bugId)}`, location.origin);
        const commentsUrl = new URL(
            `/rest/bug/${encodeURIComponent(bugId)}/comment`,
            location.origin
        );

        const fetchJson = (url) => fetch(url, {
            credentials: 'same-origin',
            headers: { Accept: 'application/json' }
        }).then((response) => {
            if (!response.ok) {
                throw new Error(`Bugzilla API returned ${response.status}`);
            }
            return response.json();
        });

        Promise.all([fetchJson(bugUrl), fetchJson(commentsUrl)])
            .then(([bugData, commentData]) => {
                const bug = bugData && bugData.bugs && bugData.bugs[0];
                if (!bug) {
                    return;
                }

                const users = [
                    bug.assigned_to_detail,
                    bug.creator_detail,
                    bug.qa_contact_detail
                ].filter(Boolean);

                const userMap = new Map();
                users.forEach((user) => {
                    if (user.real_name && user.email) {
                        userMap.set(normalizeText(user.real_name), user.email);
                    }
                });

                document.querySelectorAll('.vcard').forEach((card) => {
                    const nameElement = card.querySelector('.fn');
                    const realName = normalizeText(nameElement ? nameElement.textContent : card.textContent);
                    const email = userMap.get(realName);
                    if (email) {
                        insertAvatar(card, email);
                    }
                });

                const commentBugs = commentData && commentData.bugs;
                const comments = commentBugs && commentBugs[bugId]
                    ? commentBugs[bugId].comments
                    : [];

                comments.forEach((comment) => {
                    const commentElement = document.getElementById(`c${comment.count}`);
                    const card = commentElement && commentElement.querySelector('.bz_comment_user .vcard');
                    if (card && comment.creator) {
                        insertAvatar(card, comment.creator);
                    }
                });
            })
            .catch((error) => {
                console.debug('GitHub-ish skin: avatars API fallback skipped', error);
            });
    }

    function abzAttachments() {
        const attachmentTable = document.getElementById('attachment_table');
        if (!attachmentTable) {
            return;
        }

        const imageAttachmentIds = new Set();
        attachmentTable.querySelectorAll('tr').forEach((row) => {
            if (!String(row.className).includes('bz_contenttype_image')) {
                return;
            }
            const link = row.querySelector('a[href*="attachment.cgi"]');
            if (!link) {
                return;
            }
            const url = new URL(link.getAttribute('href'), location.href);
            const attachmentId = url.searchParams.get('id');
            if (attachmentId) {
                imageAttachmentIds.add(attachmentId);
            }
        });

        if (!imageAttachmentIds.size) {
            return;
        }

        document.querySelectorAll('pre.bz_comment_text a[href*="attachment.cgi"]').forEach((link) => {
            const href = link.getAttribute('href') || '';
            if (href.includes('action=edit')) {
                return;
            }

            const url = new URL(href, location.href);
            const attachmentId = url.searchParams.get('id');
            if (!attachmentId || !imageAttachmentIds.has(attachmentId)) {
                return;
            }

            if (link.querySelector('img.abz-inline-attachment')) {
                return;
            }

            url.searchParams.set('action', 'view');
            const image = document.createElement('img');
            image.src = url.toString();
            image.alt = pageLocale() === 'ru'
                ? 'Вложенное изображение'
                : 'Inline attachment';
            image.loading = 'lazy';
            image.decoding = 'async';
            image.className = 'abz-inline-attachment';
            link.insertBefore(image, link.firstChild);
        });
    }

    function abzTime() {
        const locale = pageLocale();
        document.querySelectorAll('span.bz_comment_time').forEach((element) => {
            if (element.dataset.abzTime === 'done') {
                return;
            }

            const originalText = normalizeText(element.textContent);
            const date = parseDateString(originalText);
            if (!date) {
                return;
            }

            const timeElement = document.createElement('time');
            timeElement.className = 'abz-relative-time';
            timeElement.dateTime = date.toISOString();
            timeElement.title = originalText;
            timeElement.setAttribute('aria-label', originalText);
            timeElement.textContent = formatRelativeTime(date, locale);

            element.replaceChildren(timeElement);
            element.dataset.abzTime = 'done';
        });
    }

    function statusMeta(statusCode) {
        if (STATUS_META[statusCode]) {
            return STATUS_META[statusCode];
        }
        const unknown = !statusCode || statusCode === 'UNKNOWN';
        return {
            kind: 'unknown',
            ru: unknown ? 'Неизвестно' : statusCode,
            en: unknown ? 'Unknown' : statusCode
        };
    }

    function severityMeta(severity) {
        const normalized = normalizeText(severity).toLowerCase();
        return SEVERITY_META[normalized] || {
            color: 'gray',
            ru: severity,
            en: severity
        };
    }

    function createStatusIcon(statusCode, locale) {
        const meta = statusMeta(statusCode);
        const icon = createElement('span', `gh-status-icon gh-status-icon--${meta.kind}`);
        icon.innerHTML = STATUS_SVGS[meta.kind] || STATUS_SVGS.unconfirmed;
        icon.title = meta[locale];
        icon.setAttribute('role', 'img');
        icon.setAttribute(
            'aria-label',
            locale === 'ru' ? `Статус: ${meta[locale]}` : `Status: ${meta[locale]}`
        );
        return icon;
    }

    function isKnownColumn(cell) {
        return KNOWN_COLUMN_CLASSES.some((className) => cell.classList.contains(className));
    }

    function abzListIssues() {
        const table = document.querySelector('table.bz_buglist');
        if (!table) {
            return;
        }

        const locale = pageLocale();
        const headerRow = table.querySelector('tr.bz_buglist_header');
        const headerLabels = headerRow
            ? Array.from(headerRow.children).map((cell) => normalizeText(cell.textContent).replace(/[▲▼]/g, ''))
            : [];

        table.classList.add('gh-issues-listing');
        if (headerRow) {
            headerRow.classList.add('gh-table-header');
            const sortIndicator = createElement('span', 'gh-sort-indicator');
            sortIndicator.setAttribute('aria-hidden', 'true');
            sortIndicator.innerHTML = SORT_SVG;
            headerRow.prepend(sortIndicator);
            headerRow.querySelectorAll('th').forEach((cell) => {
                cell.classList.add('gh-header-cell');
            });
            headerRow.querySelectorAll('th a').forEach((link) => {
                const label = normalizeText(link.textContent).replace(/[▲▼]/g, '');
                link.setAttribute(
                    'aria-label',
                    locale === 'ru' ? `Сортировать: ${label}` : `Sort by: ${label}`
                );
            });
        }

        table.querySelectorAll('tr.bz_bugitem').forEach((row) => {
            const originalClassName = String(row.className || '');
            const originalCells = Array.from(row.children).filter((cell) => (
                cell.tagName === 'TD' || cell.tagName === 'TH'
            ));
            if (!originalCells.length) {
                return;
            }

            const idCell = row.querySelector('.bz_id_column');
            const statusCell = row.querySelector('.bz_bug_status_column');
            const resolutionCell = row.querySelector('.bz_resolution_column');
            const severityCell = row.querySelector('.bz_bug_severity_column');
            const productCell = row.querySelector('.bz_product_column');
            const componentCell = row.querySelector('.bz_component_column');
            const assigneeCell = row.querySelector('.bz_assigned_to_column');
            const reporterCell = row.querySelector('.bz_reporter_column');
            const titleCell = row.querySelector('.bz_short_desc_column');
            const openDateCell = row.querySelector('.bz_opendate_column');

            const titleLink = (titleCell && titleCell.querySelector('a')) ||
                (idCell && idCell.querySelector('a'));
            if (!titleLink) {
                return;
            }

            const issueNumber = normalizeText(idCell ? idCell.textContent : '').replace(/^#/, '');
            const title = normalizeText(titleCell ? titleCell.textContent : titleLink.textContent) ||
                normalizeText(titleLink.textContent);
            const issueLink = titleLink.getAttribute('href');
            const statusCode = normalizeText(
                (statusCell && statusCell.querySelector('[title]') &&
                    statusCell.querySelector('[title]').getAttribute('title')) ||
                (statusCell && statusCell.textContent) ||
                'UNKNOWN'
            ).toUpperCase();
            const resolution = normalizeText(
                (resolutionCell && resolutionCell.querySelector('[title]') &&
                    resolutionCell.querySelector('[title]').getAttribute('title')) ||
                (resolutionCell && resolutionCell.textContent) ||
                ''
            );
            const severity = normalizeText(
                (severityCell && severityCell.querySelector('[title]') &&
                    severityCell.querySelector('[title]').getAttribute('title')) ||
                (severityCell && severityCell.textContent) ||
                ''
            );
            const product = normalizeText(
                (productCell && productCell.querySelector('[title]') &&
                    productCell.querySelector('[title]').getAttribute('title')) ||
                (productCell && productCell.textContent) ||
                ''
            );
            const component = normalizeText(
                (componentCell && componentCell.querySelector('[title]') &&
                    componentCell.querySelector('[title]').getAttribute('title')) ||
                (componentCell && componentCell.textContent) ||
                ''
            );
            const assignee = normalizeText(assigneeCell ? assigneeCell.textContent : '');
            const reporter = normalizeText(reporterCell ? reporterCell.textContent : '');
            const openDateText = normalizeText(openDateCell ? openDateCell.textContent : '');
            const openDate = openDateText ? parseDateString(openDateText) : null;

            const preservedInputs = Array.from(
                row.querySelectorAll('input[type="checkbox"], input[type="hidden"]')
            );

            const extraColumns = [];
            originalCells.forEach((cell, index) => {
                if (isKnownColumn(cell) || cell.querySelector('input[type="checkbox"]')) {
                    return;
                }
                const value = normalizeText(cell.textContent);
                if (!value || value === '---') {
                    return;
                }
                const label = headerLabels[index] || '';
                extraColumns.push({ label, value });
            });

            const columnCount = originalCells.reduce(
                (total, cell) => total + (Number(cell.colSpan) || 1),
                0
            );

            row.replaceChildren();
            row.className = originalClassName
                .replace(/\s+/g, ' ')
                .replace(/\bbz_row_(?:odd|even)\b/g, '')
                .trim();
            row.classList.add('bz_bugitem', 'gh-issue-row');

            const issueCell = document.createElement('td');
            issueCell.className = 'gh-issue-cell';
            issueCell.colSpan = Math.max(columnCount, 1);

            const container = createElement('div', 'gh-issue-container');
            const firstRow = createElement('div', 'gh-issue-first-row');
            const left = createElement('div', 'gh-issue-left');
            const right = createElement('div', 'gh-issue-right');

            const checkbox = preservedInputs.find((input) => input.type === 'checkbox');
            if (checkbox) {
                const selectWrapper = createElement('span', 'gh-issue-select');
                checkbox.setAttribute(
                    'aria-label',
                    locale === 'ru'
                        ? `Выбрать ошибку #${issueNumber}`
                        : `Select bug #${issueNumber}`
                );
                selectWrapper.appendChild(checkbox);
                left.appendChild(selectWrapper);
            }

            left.appendChild(createStatusIcon(statusCode, locale));

            const titleElement = createElement('a', 'gh-issue-link', title);
            titleElement.href = issueLink || '#';
            left.appendChild(titleElement);

            const labels = createElement('div', 'gh-labels');
            if (severity) {
                const meta = severityMeta(severity);
                const severityLabel = createElement(
                    'span',
                    `gh-label gh-label--severity gh-label--${meta.color}`,
                    meta[locale] || severity
                );
                severityLabel.title = severity;
                labels.appendChild(severityLabel);
            }

            if (product) {
                const productLabel = createElement('span', 'gh-label gh-label--product', product);
                productLabel.title = product;
                labels.appendChild(productLabel);
            }

            if (component) {
                const componentLabel = createElement(
                    'span',
                    'gh-label gh-label--component',
                    component
                );
                componentLabel.title = component;
                labels.appendChild(componentLabel);
            }

            if (labels.childElementCount) {
                left.appendChild(labels);
            }

            if (assignee) {
                const assigneeElement = createElement('span', 'gh-assignee');
                assigneeElement.innerHTML = USER_SVG;
                assigneeElement.appendChild(createElement('span', '', assignee));
                assigneeElement.title = locale === 'ru'
                    ? `Исполнитель: ${assignee}`
                    : `Assignee: ${assignee}`;
                right.appendChild(assigneeElement);
            }

            firstRow.appendChild(left);
            if (right.childElementCount) {
                firstRow.appendChild(right);
            }

            const secondRow = createElement('div', 'gh-issue-second-row');
            const idElement = createElement('span', 'gh-issue-id', `#${issueNumber}`);
            secondRow.appendChild(idElement);

            if (openDate) {
                secondRow.appendChild(createElement('span', 'gh-meta-separator', '·'));
                const timeElement = document.createElement('time');
                timeElement.className = 'gh-time-ago';
                timeElement.dateTime = openDate.toISOString();
                timeElement.title = openDateText;
                timeElement.setAttribute('aria-label', openDateText);
                timeElement.textContent = locale === 'ru'
                    ? `открыта ${formatRelativeTime(openDate, locale)}`
                    : `opened ${formatRelativeTime(openDate, locale)}`;
                secondRow.appendChild(timeElement);
            } else if (resolution && resolution !== '---') {
                secondRow.appendChild(createElement('span', 'gh-meta-separator', '·'));
                secondRow.appendChild(createElement('span', 'gh-extra-meta', resolution));
            }

            if (reporter) {
                secondRow.appendChild(createElement('span', 'gh-meta-separator', '·'));
                secondRow.appendChild(
                    createElement(
                        'span',
                        'gh-reporter',
                        locale === 'ru' ? `от ${reporter}` : `by ${reporter}`
                    )
                );
            }

            extraColumns.forEach((column) => {
                secondRow.appendChild(createElement('span', 'gh-meta-separator', '·'));
                const extra = createElement('span', 'gh-extra-meta');
                if (column.label) {
                    extra.appendChild(createElement('strong', '', `${column.label}: `));
                }
                extra.appendChild(document.createTextNode(column.value));
                secondRow.appendChild(extra);
            });

            container.appendChild(firstRow);
            container.appendChild(secondRow);
            issueCell.appendChild(container);

            preservedInputs
                .filter((input) => input.type === 'hidden')
                .forEach((input) => issueCell.appendChild(input));

            row.appendChild(issueCell);
        });
    }

    function removeSeparatorTextNodes() {
        const roots = document.querySelectorAll(
            '#header, #footer, .status-line, .related_actions'
        );
        const separatorPattern = /^\s*\|\s*$/;

        roots.forEach((root) => {
            const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
            const matches = [];
            while (walker.nextNode()) {
                if (separatorPattern.test(walker.currentNode.nodeValue || '')) {
                    matches.push(walker.currentNode);
                }
            }
            matches.forEach((node) => node.remove());
        });
    }

    function enhancePackageLink() {
        const locale = pageLocale();
        document
            .querySelectorAll('#field_container_component a[href*="packages.altlinux.org"]')
            .forEach((link) => {
                link.classList.add('abz-package-link');
                const icon = link.querySelector('img');
                if (icon) {
                    const removeBrokenIcon = () => icon.remove();
                    icon.addEventListener('error', removeBrokenIcon, { once: true });
                    if (icon.complete && icon.naturalWidth === 0) {
                        removeBrokenIcon();
                    }
                }
                if (!link.querySelector('.abz-package-link-text')) {
                    const label = createElement(
                        'span',
                        'abz-package-link-text',
                        locale === 'ru' ? 'Пакет' : 'Package'
                    );
                    link.appendChild(label);
                }
                if (!link.getAttribute('aria-label')) {
                    link.setAttribute(
                        'aria-label',
                        locale === 'ru'
                            ? 'Открыть информацию о пакете на packages.altlinux.org'
                            : 'Open package information on packages.altlinux.org'
                    );
                }
            });
    }

    function syncFooterVisibility() {
        const footer = document.getElementById('footer');
        if (!footer) {
            return;
        }
        const hasSavedLinks = Boolean(
            footer.querySelector('#links-saved, #links-shared, #reports-saved')
        );
        footer.classList.toggle('abz-footer-empty', !hasSavedLinks);
    }

    function abzChrome() {
        const locale = pageLocale();
        removeSeparatorTextNodes();
        enhancePackageLink();
        syncFooterVisibility();

        document.querySelectorAll('#page-index > ul > li').forEach((item) => {
            Array.from(item.childNodes).forEach((node) => {
                if (node.nodeType === Node.TEXT_NODE && node.nodeValue.trim() === '/') {
                    node.remove();
                }
            });
        });

        ['quicksearchForm', 'quicksearch_top'].forEach((id) => {
            const target = document.getElementById(id);
            const form = target && (target.tagName === 'FORM' ? target : target.closest('form'));
            if (form) {
                form.setAttribute('role', 'search');
            }
        });

        document.querySelectorAll('a[target="_blank"]').forEach((link) => {
            const rel = new Set((link.getAttribute('rel') || '').split(/\s+/).filter(Boolean));
            rel.add('noopener');
            rel.add('noreferrer');
            link.setAttribute('rel', Array.from(rel).join(' '));
        });

        document.querySelectorAll('select[multiple]').forEach((select) => {
            const optionCount = select.options.length;
            const currentSize = Number(select.size) || 0;
            if (optionCount > 0 && optionCount < currentSize) {
                select.size = Math.max(2, optionCount);
            }
        });

        const comments = document.getElementById('comments');
        if (comments && !comments.querySelector('.abz-comments-title')) {
            const heading = createElement(
                'h2',
                'abz-comments-title',
                locale === 'ru' ? 'Обсуждение' : 'Discussion'
            );
            comments.prepend(heading);
        }
    }

    function abzInit() {
        document.documentElement.classList.add('abz-themed');
        abzChrome();
        abzAvatars();
        abzTime();
        abzAttachments();
        abzListIssues();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', abzInit, { once: true });
    } else {
        abzInit();
    }
})();
