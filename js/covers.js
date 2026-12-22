/* Project illustrations, 640 x 400. Each one sketches what the system does.
   Colours come from the theme, through these classes in css/style.css:
   l = accent line, d = faint line, f = accent fill, s = soft fill, p = panel,
   i = text-coloured fill, t = label, tb = strong label */
window.COVERS = (() => {
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const text = (x, y, str, cls = 't', anchor = 'middle') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${str}</text>`;
  const box = (x, y, w, h, cls = 'p', r = 3) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  const line = (d, cls = 'l') => `<path class="${cls}" d="${d}"/>`;
  const dot = (x, y, r = 4, cls = 'f') => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/>`;
  const bars = (x, y, widths, gap = 14, cls = 'i', h = 4) => widths.map((w, k) => `<rect class="${cls}" x="${x}" y="${y + k * gap}" width="${w}" height="${h}" rx="2"/>`).join('');
  const tick = (x, y) => line(`M${x} ${y}l5 5 9-11`);
  const page = (x, y, w, h, cls = 'p') => `<path class="${cls}" d="M${x} ${y}h${w - 16}l16 16v${h - 16}h-${w}z"/>${line(`M${x + w - 16} ${y}v16h16`, 'd')}`;

  return {
    // Messy rows go in, pass the AI layer and rule engine, and come out aligned.
    etl: () => {
      const nudge = [0, 16, -8, 22, 4, -12, 12, 0];
      const w = [70, 44, 88, 36, 62, 80, 50, 66];
      return `
        ${range(8).map((k) => `<rect class="${k % 3 ? 'i' : 's'}" x="${62 + nudge[k]}" y="${98 + k * 24}" width="${w[k]}" height="10" rx="2"/><rect class="i" x="${140 + nudge[7 - k]}" y="${98 + k * 24}" width="${w[7 - k] / 2}" height="10" rx="2"/>`).join('')}
        ${line('M206 190h36M390 190h36')}${line('M234 184l8 6-8 6M418 184l8 6-8 6')}
        ${box(250, 112, 132, 66)}${text(316, 142, 'AI LAYER', 'tb')}${text(316, 162, 'normalize')}
        ${box(250, 202, 132, 66)}${text(316, 232, 'RULE ENGINE', 'tb')}${text(316, 252, 'parallel C#')}
        ${line('M316 178v24')}
        ${range(8).map((k) => `<rect class="f" opacity="${1 - k * 0.06}" x="442" y="${98 + k * 24}" width="66" height="10" rx="2"/><rect class="i" x="516" y="${98 + k * 24}" width="62" height="10" rx="2"/>`).join('')}
        ${text(316, 324, '12M ROWS', 't')}${text(316, 350, '13 MIN &#8594; 4 S', 'tx')}`;
    },

    // Question in, nearest passages found, cited answer out.
    rag: () => {
      const pts = [[276, 108], [306, 142], [262, 168], [330, 102], [352, 152], [296, 206], [342, 222], [268, 250], [372, 196], [318, 262], [362, 258], [286, 290], [388, 118]];
      const near = [1, 4, 5];
      return `
        ${page(62, 96, 92, 118, 'p')}${page(78, 124, 92, 118, 'p')}${page(94, 152, 92, 118, 'p')}${bars(108, 186, [52, 62, 44, 58, 36], 14)}
        ${text(124, 318, 'DOCUMENTS')}
        ${line('M200 196h32', 'l')}${line('M224 190l8 6-8 6')}
        ${near.map((k) => line(`M322 176L${pts[k][0]} ${pts[k][1]}`)).join('')}
        ${pts.map((p, k) => dot(p[0], p[1], near.includes(k) ? 7 : 4, near.includes(k) ? 'f' : 'i')).join('')}
        <circle class="l" cx="322" cy="176" r="10"/>${dot(322, 176, 4)}<circle class="d" cx="322" cy="180" r="62" stroke-dasharray="3 5"/>
        ${text(322, 318, 'VECTOR SEARCH')}
        ${line('M402 196h30')}${line('M424 190l8 6-8 6')}
        ${box(446, 104, 138, 34, 's')}${bars(460, 119, [84])}
        ${box(446, 154, 138, 116, 'p')}${bars(460, 172, [108, 96, 104, 58], 15)}
        ${[0, 1, 2].map((k) => `${box(460 + k * 30, 240, 22, 18, 'l')}${text(471 + k * 30, 253, k + 1)}`).join('')}
        ${text(515, 318, 'CITED ANSWER')}`;
    },

    // Four agents feed a gate where a person approves.
    agents: () => {
      const jobs = ['CONTRACTS', 'CLAIMS', 'PRIOR AUTH', 'CREDENTIALS'];
      return `
        ${dot(84, 200, 8)}<circle class="l" cx="84" cy="200" r="16"/>${text(84, 244, 'CASE IN')}
        ${jobs.map((j, k) => {
          const y = 92 + k * 72;
          return `${line(`M100 200C140 200 140 ${y} 176 ${y}`)}${box(176, y - 24, 158, 48)}<circle class="l" cx="200" cy="${y}" r="9"/>${dot(200, y, 3)}${text(220, y + 5, j, 'tb', 'start')}${line(`M334 ${y}C380 ${y} 372 200 406 200`)}`;
        }).join('')}
        ${line('M406 200l44-44 44 44-44 44z', 'gate')}
        <circle class="l" cx="450" cy="192" r="8"/>${line('M434 216c2-12 30-12 32 0')}
        ${text(450, 274, 'HUMAN APPROVAL', 'tb')}
        ${line('M494 200h50')}${line('M536 194l8 6-8 6')}
        <circle class="s" cx="568" cy="200" r="20"/>${tick(561, 200)}${text(568, 244, 'DONE')}`;
    },

    // A chat in the middle, linked to six business systems.
    copilot: () => {
      const left = ['SHAREPOINT', 'SQL SERVER', 'SNOWFLAKE'];
      const right = ['JIRA', 'OUTLOOK', 'SALESFORCE'];
      const side = (names, x, from, to) => names.map((n, k) => {
        const y = 110 + k * 90;
        return `${line(`M${from} ${y}C${(from + to) / 2} ${y} ${(from + to) / 2} 200 ${to} 200`, 'd')}${box(x, y - 18, 124, 36)}${text(x + 62, y + 5, n)}`;
      }).join('');
      return `
        ${side(left, 46, 170, 212)}${side(right, 470, 470, 428)}
        ${box(212, 66, 216, 268)}
        ${box(296, 84, 116, 30, 's')}${bars(308, 97, [84])}
        ${bars(230, 136, [150, 118], 14)}
        ${box(230, 170, 180, 104, 'l')}
        ${[34, 52, 44, 68, 58, 80].map((h, k) => `<rect class="${k === 5 ? 'f' : 's'}" x="${244 + k * 26}" y="${262 - h}" width="16" height="${h}"/>`).join('')}
        ${box(230, 290, 148, 26, 'l')}${bars(240, 301, [64])}${box(386, 290, 24, 26, 'f')}${line('M393 303h10M399 298l5 5-5 5', 'on')}`;
    },

    // Everyone in the data is narrowed by rules, then split into checked output files.
    campaign: () => {
      const keep = [2, 5, 9, 10, 14, 18, 21, 23, 26, 29];
      const steps = [['ELIGIBLE', 168], ['DEDUPED', 132], ['SUPPRESSED', 104]];
      return `
        ${range(30).map((k) => {
          const x = 70 + (k % 5) * 28;
          const y = 92 + Math.floor(k / 5) * 34;
          const c = keep.includes(k) ? 'f' : 'i';
          return `${dot(x, y, 5, c)}<path class="${c}" d="M${x - 9} ${y + 17}a9 9 0 0 1 18 0z"/>`;
        }).join('')}
        ${text(126, 326, 'PERSON-LEVEL DATA')}
        ${line('M210 190h24')}${line('M226 184l8 6-8 6')}
        ${steps.map(([n, w], k) => `${box(332 - w / 2, 106 + k * 62, w, 42, k === 2 ? 's' : 'p')}${text(332, 131 + k * 62, n, 'tb')}${k < 2 ? line(`M332 ${148 + k * 62}v20`) : ''}`).join('')}
        ${text(332, 326, 'AUDIENCE RULES')}
        ${line('M430 190h24')}${line('M446 184l8 6-8 6')}
        ${['WAVE 1', 'WAVE 2', 'HOLDOUT'].map((n, k) => `${box(468, 98 + k * 68, 122, 50, k < 2 ? 'p' : 'l')}${text(482, 128 + k * 68, n, 'tb', 'start')}${k < 2 ? tick(562, 123 + k * 68) : ''}`).join('')}
        ${text(529, 326, 'CHECKED FILES')}`;
    },

    // Membership tiers are billed on repeat, and each payment adds entries to the ledger.
    membership: () => `
        ${[[0, 1], [1, 2], [2, 3]].map(([k, n]) => `${box(58, 86 + k * 70, 142, 54, k === 1 ? 's' : 'p')}${range(n).map((j) => dot(78 + j * 16, 106 + k * 70, 5)).join('')}${bars(72, 122 + k * 70, [[64], [86], [108]][k])}`).join('')}
        ${text(129, 326, 'MEMBER TIERS')}
        ${line('M212 183h26')}${line('M230 177l8 6-8 6')}
        ${line('M258 160A64 64 0 0 1 377 152M382 206A64 64 0 0 1 263 214', 'l b')}${line('M379 136l-1 17-17-3M261 230l1-17 17 3', 'l b')}
        ${box(284, 158, 72, 50, 'p')}<rect class="f" x="284" y="170" width="72" height="9"/>${bars(294, 192, [28])}
        ${text(320, 326, 'RECURRING BILLING')}
        ${line('M402 183h26')}${line('M420 177l8 6-8 6')}
        ${box(442, 78, 142, 212)}${line('M442 110h142', 'd')}${text(456, 99, 'ENTRIES', 'tb', 'start')}
        ${[[40, 22], [56, 44], [34, 30], [50, 62], [44, 38]].map(([a, v], k) => `${bars(456, 126 + k * 24, [a])}<rect class="f" x="516" y="${125 + k * 24}" width="${v * 0.85}" height="6" rx="2"/>`).join('')}
        ${box(456, 252, 114, 24, 'f')}${text(513, 268, 'EXPORT', 'ton')}
        ${text(513, 326, 'AUDITED LEDGER')}`,

    // Guided form steps become a finished report.
    report: () => `
        ${box(62, 72, 232, 256)}
        ${range(5).map((k) => {
          const y = 100 + k * 44;
          const done = k < 4;
          return `${box(82, y, 20, 20, done ? 's' : 'l')}${done ? tick(85, y + 10) : ''}${bars(116, y + 2, [[108, 70], [136, 92], [94, 120], [126, 60], [80, 104]][k], 12)}`;
        }).join('')}
        ${text(178, 358, '20+ CLINICAL FORMS')}
        ${line('M312 200h46')}${line('M350 194l8 6-8 6')}
        ${page(392, 56, 176, 250)}
        <circle class="l" cx="480" cy="96" r="14"/>${line('M480 88l2.5 5 5.5 .8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.5-.8z')}
        ${bars(436, 124, [88], 12, 'f', 5)}${bars(414, 148, [132, 124, 132, 96], 13)}${bars(414, 212, [132, 118, 128, 70], 13)}
        ${line('M414 282c10-14 16 10 26-2s14 6 30-2')}
        ${text(480, 340, 'WORD + PDF', 'tb')}${text(480, 360, 'hours to minutes')}`,

    // Chart XML and live patient data merge into one note.
    emr: () => `
        ${box(56, 70, 190, 112)}${text(72, 96, '&lt;chart&gt;', 'tb', 'start')}${bars(88, 112, [112, 88, 124], 15)}${text(72, 170, '&lt;/chart&gt;', 'tb', 'start')}
        ${box(56, 218, 190, 112)}${text(72, 244, 'LIVE EMR', 'tb', 'start')}${line('M72 286h30l8-22 14 42 12-32 8 12h84')}${bars(72, 312, [60])}
        ${line('M246 126C310 126 300 200 356 200M246 274C310 274 300 200 356 200')}${dot(356, 200, 7)}<circle class="l" cx="356" cy="200" r="15"/>${line('M371 200h31')}${line('M394 194l8 6-8 6')}
        ${page(414, 70, 168, 260)}${bars(434, 104, [84], 12, 'f', 5)}${bars(434, 128, [128, 116, 124], 13)}
        ${box(434, 176, 128, 50, 's')}${line('M444 202h20l6-14 10 26 8-18 6 6h56')}
        ${bars(434, 244, [128, 108, 120, 72], 13)}${tick(544, 308)}
        ${text(498, 358, 'CLINICAL NOTE')}`,

    // Sales history continues into a forecast with its uncertainty range.
    forecast: () => {
      const hist = [[70, 268], [104, 240], [138, 254], [172, 214], [206, 232], [240, 190], [274, 208], [308, 172], [340, 186]];
      const fut = [[340, 186], [376, 158], [412, 168], [448, 136], [484, 146], [520, 112], [572, 102]];
      const d = (p) => 'M' + p.map((q) => q.join(' ')).join('L');
      const up = fut.map(([x, y], k) => [x, y - k * 8]);
      const lo = fut.map(([x, y], k) => [x, y + k * 9]).reverse();
      return `
        ${range(5).map((k) => line(`M62 ${90 + k * 52}h516`, 'd')).join('')}
        <path class="s" d="${d([...up, ...lo])}z"/>
        ${range(9).map((k) => `<rect class="bar" x="${62 + k * 34}" y="${hist[k][1] + 24}" width="16" height="${298 - hist[k][1] - 24}"/>`).join('')}
        ${line(d(hist), 'l b')}<path class="l b" stroke-dasharray="7 6" d="${d(fut)}"/>
        ${line('M340 74v224', 'l')}${text(332, 66, 'TODAY', 'tb')}
        ${[[412, 168, '3 MO'], [484, 146, '6 MO'], [572, 102, '12 MO']].map(([x, y, s]) => `${dot(x, y, 6)}${line(`M${x} ${y + 12}V298`, 'd')}${text(x, 324, s)}`).join('')}
        ${text(200, 324, 'PAST SALES')}`;
    },

    // A request card in chat is approved and drawn from a budget.
    teams: () => `
        ${box(56, 70, 250, 260)}${line('M56 106h250', 'd')}${text(72, 94, 'REQUESTS', 'tb', 'start')}
        ${box(76, 124, 210, 118, 's')}
        ${line('M96 150h52v34h-52zM88 192h68')}${bars(172, 150, [92, 66, 80], 14)}
        ${box(96, 206, 84, 24, 'f')}${text(138, 222, 'SUBMIT', 'ton')}
        ${box(76, 258, 210, 22, 'l')}${bars(88, 267, [110])}${box(76, 290, 210, 22, 'l')}${bars(88, 299, [84])}
        ${line('M306 200h62')}${line('M360 194l8 6-8 6')}
        ${box(384, 70, 200, 260)}${line('M384 106h200', 'd')}${text(400, 94, 'ADMIN PORTAL', 'tb', 'start')}
        ${range(3).map((k) => `${bars(400, 130 + k * 30, [[96], [74], [88]][k])}${box(530, 121 + k * 30, 38, 22, k < 2 ? 's' : 'l')}${k < 2 ? tick(542, 132 + k * 30) : dot(549, 132 + k * 30, 3, 'i')}`).join('')}
        ${line('M400 218h168', 'd')}${text(400, 242, 'BUDGET', 't', 'start')}
        ${[[0.82, 256], [0.54, 278], [0.68, 300]].map(([v, y]) => `<rect class="bar" x="400" y="${y}" width="168" height="8" rx="2"/><rect class="f" x="400" y="${y}" width="${168 * v}" height="8" rx="2"/>`).join('')}`,

    // Three tenants on one platform, each with its own walled-off data.
    saas: () => {
      const db = (cx, y) => `<path class="p" d="M${cx - 24} ${y}v24a24 7 0 0 0 48 0v-24"/><ellipse class="s" cx="${cx}" cy="${y}" rx="24" ry="7"/>`;
      return `
        ${[232, 412].map((x) => `<path class="d" stroke-dasharray="4 7" d="M${x} 58v236"/>`).join('')}
        ${['TENANT A', 'TENANT B', 'TENANT C'].map((n, k) => {
          const x = 66 + k * 180, on = k === 1;
          return `${box(x, 64, 152, 150)}${on ? box(x, 64, 152, 150, 'l') : ''}
            ${box(x, 64, 152, 26, on ? 's' : 'p')}${dot(x + 15, 77, 4, on ? 'f' : 'i')}${text(x + 27, 81, n, on ? 'tb' : 't', 'start')}
            ${bars(x + 15, 102, [96, 70], 14)}
            ${[24, 38, 30, 50, 42].map((h, j) => `<rect class="${on && j === 3 ? 'f' : 'bar'}" x="${x + 16 + j * 24}" y="${200 - h}" width="14" height="${h}"/>`).join('')}
            ${line(`M${x + 76} 214v34`, 'd')}${db(x + 76, 256)}${line(`M${x + 76} 287v31`, 'd')}`;
        }).join('')}
        ${box(66, 318, 512, 36, 's')}${text(322, 341, 'ONE PLATFORM · PLANS · BILLING · ROLES', 'tb')}`;
    },

    // A live call: the caller speaks, the agent answers and the booking lands in the calendar.
    voice: () => {
      const wave = [6, 14, 26, 18, 34, 48, 30, 56, 40, 22, 44, 60, 36, 20, 30, 50, 28, 16, 38, 24, 12, 20, 8];
      return `
        <circle class="l" cx="112" cy="168" r="58"/><circle class="s" cx="112" cy="168" r="42"/>
        ${box(103, 144, 18, 30, 'f', 9)}${line('M95 166a17 17 0 0 0 34 0M112 183v12M104 195h16')}
        ${text(112, 252, 'LIVE CALL', 'tb')}
        ${line('M170 168h30', 'd')}
        ${box(208, 72, 184, 40)}${bars(222, 86, [120, 84])}
        ${box(236, 124, 184, 40, 's')}${bars(250, 138, [132, 96], 14, 'f')}
        ${box(208, 176, 184, 40)}${bars(222, 190, [100, 60])}
        ${line('M420 144C438 144 438 148 456 148')}${line('M449 143l7 5-7 5')}
        ${box(462, 72, 136, 150)}${box(462, 72, 136, 26, 's')}${text(530, 90, 'TUESDAY', 'tb')}
        ${[110, 138, 166, 194].map((y, k) => `<rect class="${k === 1 ? 'f' : 'bar'}" x="476" y="${y}" width="108" height="20" rx="2"/>`).join('')}
        ${text(530, 152, '3:00 PM BOOKED', 'ton')}
        ${wave.map((h, k) => `<rect class="${k > 6 && k < 16 ? 'f' : 's'}" x="${76 + k * 22}" y="${318 - h / 2}" width="10" height="${h}" rx="5"/>`).join('')}`;
    }
  };
})();
