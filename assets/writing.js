const samples = {
  "th": {
    "Gemini Helium": [
      [
        21,
        21,
        22,
        2
      ],
      [
        21,
        19,
        21,
        4
      ],
      [
        19,
        20,
        21,
        2
      ],
      [
        22,
        19,
        21,
        5
      ]
    ],
    "Claude Opus 5.6": [
      [
        28,
        22,
        22,
        0
      ],
      [
        25,
        21,
        21,
        0
      ],
      [
        27,
        19,
        21,
        0
      ],
      [
        25,
        21,
        21,
        0
      ]
    ],
    "GPT 6.2 Sol": [
      [
        20,
        22,
        22,
        0
      ],
      [
        21,
        21,
        21,
        1
      ],
      [
        19,
        21,
        21,
        0
      ],
      [
        21,
        21,
        21,
        0
      ]
    ],
    "GPT 6.3 Astra": [
      [
        24,
        21,
        22,
        3
      ],
      [
        16,
        19,
        21,
        0
      ],
      [
        24,
        19,
        21,
        0
      ],
      [
        21,
        19,
        21,
        0
      ]
    ]
  },
  "en": {
    "Gemini Helium": [
      [
        22,
        21,
        22,
        2
      ],
      [
        19,
        20,
        21,
        5
      ],
      [
        22,
        18,
        21,
        3
      ],
      [
        18,
        20,
        21,
        4
      ]
    ],
    "Claude Opus 5.6": [
      [
        27,
        20,
        22,
        0
      ],
      [
        29,
        19,
        21,
        0
      ],
      [
        29,
        18,
        21,
        0
      ],
      [
        28,
        21,
        21,
        0
      ]
    ],
    "GPT 6.2 Sol": [
      [
        24,
        19,
        22,
        0
      ],
      [
        20,
        20,
        21,
        0
      ],
      [
        23,
        20,
        21,
        0
      ],
      [
        22,
        21,
        21,
        0
      ]
    ],
    "GPT 6.3 Astra": [
      [
        25,
        21,
        22,
        3
      ],
      [
        26,
        20,
        21,
        0
      ],
      [
        23,
        18,
        21,
        0
      ],
      [
        23,
        20,
        21,
        1
      ]
    ]
  }
};
const edition = document.getElementById('edition');
const brief = document.getElementById('brief');
const plot = document.getElementById('plot');
const params = new URLSearchParams(location.search);
edition.value = ['en','th'].includes(params.get('articles')) ? params.get('articles') : document.documentElement.lang;
brief.value = ['A','B','C','D'].includes(params.get('topic')) ? params.get('topic') : 'all';

function draw() {
  const scores = Object.entries(samples[edition.value]).map(([name, values]) => {
    const records = brief.value === 'all' ? values : [values['ABCD'.indexOf(brief.value)]];
    const average = f => records.reduce((sum,r) => sum + f(r), 0) / records.length;
    const quality = average(r => r[0] / 6);
    const compliance = average(r => r[1] / r[2]) * 100;
    const flags = records.reduce((sum,r) => sum + r[3], 0);
    return {name, quality, compliance, flags};
  });
  scores.sort((a,b)=>b.quality-a.quality || b.compliance-a.compliance);
  plot.innerHTML = scores.map(row =>
    '<div class="result"><div><div class="model">'+row.name+' <b>'+row.quality.toFixed(2)+' / 5</b></div>'+
    '<div class="track"><i style="width:'+row.quality*20+'%"></i></div></div><b>'+row.compliance.toFixed(1)+'%</b><b>'+row.flags+'</b></div>'
  ).join('');
}
for (const field of [edition,brief]) field.addEventListener('change', () => {
  const url = new URL(location.href);
  url.searchParams.set('articles',edition.value);
  url.searchParams.set('topic',brief.value);
  history.replaceState(null,'',url);
  draw();
});
draw();

const readingEdition = document.querySelector('#reader-edition');
const readingBrief = document.querySelector('#reader-brief');
const section = document.querySelector('#reader-section');
const mainModel = document.querySelector('#reader-model');
const otherModel = document.querySelector('#reader-other');
const drafts = document.querySelector('.drafts');
const readerStatus = document.querySelector('.reading-status');
const sections = {
  A: [['Titles and meta tags', 'ชื่อเรื่องและเมตา'], ['Article structure', 'โครงสร้างบทความ'], ['FAQ and answer blocks', 'คำถามและบล็อกคำตอบ'], ['Publishing checklist', 'เช็กลิสต์ก่อนเผยแพร่']],
  B: [['Clear aligners', 'จัดฟันใสคืออะไร'], ['Treatment process', 'ขั้นตอนการรักษา'], ['Care and wear', 'การใส่และดูแล'], ['Duration and fees', 'ระยะเวลาและราคา'], ['First visit', 'นัดตรวจครั้งแรก']],
  C: [['Compressor types', 'ประเภทปั๊มลม'], ['Factory requirements', 'โรงงานแบบไหนคุ้ม'], ['Calculating ROI', 'วิธีคำนวณ ROI'], ['Procurement', 'ขั้นตอนจัดซื้อ'], ['Seven-day assessment', 'ตรวจวัด 7 วัน']],
  D: [['Roasting', 'ร้านและการคั่วกาแฟ'], ['Menu and prices', 'เมนูและราคา'], ['Working at the café', 'นั่งทำงานและกติกา'], ['Getting there', 'เดินทาง ที่จอด และสัตว์เลี้ยง'], ['Workshops and beans', 'เวิร์กช็อปและเมล็ดกาแฟ']]
};
const draftCache = new Map();
const modelNames = Object.keys(samples.th);
const ui = (en, th) => document.documentElement.lang === 'th' ? th : en;
let chosenBrief = brief.value === 'all' ? 'A' : brief.value;
let part = params.get('section') || 'full';
let primary = modelNames.includes(params.get('read')) ? params.get('read') : 'Claude Opus 5.6';
let secondary = params.get('compare') ?? 'GPT 6.3 Astra';
if (!modelNames.includes(secondary) || secondary === primary) secondary = '';
let revision = 0;

function readerOptions() {
  readingEdition.replaceChildren(...Array.from(edition.options, option => new Option(option.text, option.value)));
  readingEdition.value = edition.value;
  readingBrief.replaceChildren(...Array.from(brief.options).slice(1).map(option => new Option(option.text, option.value)));
  readingBrief.value = chosenBrief;
  const names = [
    ['Title options', 'ชื่อเรื่อง 3 แบบ'], ['Meta description', 'คำอธิบายเมตา'],
    ['Headline and opening', 'หัวเรื่องและบทนำ'], ...sections[chosenBrief], ['FAQ', 'คำถามที่พบบ่อย']
  ];
  section.replaceChildren(...names.map((pair, index) => new Option(ui(...pair), String(index))),
    new Option(ui('Full draft', 'อ่านทั้งฉบับ'), 'full'));
  if (part !== 'full' && !names.some((_, index) => String(index) === part)) part = '2';
  section.value = part;
  mainModel.replaceChildren(...modelNames.map(name => new Option(name, name)));
  mainModel.value = primary;
  otherModel.replaceChildren(new Option(ui('Single draft', 'อ่านฉบับเดียว'), ''),
    ...modelNames.filter(name => name !== primary).map(name => new Option(name, name)));
  otherModel.value = secondary;
}

async function loadDrafts(lang) {
  if (!draftCache.has(lang)) {
    const response = await fetch('/research/writing/drafts-' + lang + '.json');
    if (!response.ok) throw new Error('Drafts unavailable');
    draftCache.set(lang, await response.json());
  }
  return draftCache.get(lang);
}

async function showDrafts() {
  const request = ++revision;
  const lang = edition.value;
  drafts.replaceChildren();
  readerStatus.textContent = ui('Loading drafts…', 'กำลังโหลดบทความ…');
  try {
    const data = await loadDrafts(lang);
    if (request !== revision) return;
    readerStatus.textContent = '';
    drafts.classList.toggle('single', !secondary);
    for (const name of [primary, secondary].filter(Boolean)) {
      const article = document.createElement('article');
      const heading = document.createElement('h3');
      const score = samples[lang][name]['ABCD'.indexOf(chosenBrief)];
      heading.textContent = name;
      const quality = document.createElement('span');
      quality.textContent = (score[0] / 6).toFixed(2) + ' / 5';
      heading.append(quality);
      const copy = document.createElement('div');
      copy.lang = lang;
      copy.className = 'draft-copy';
      const fragments = data[chosenBrief][name];
      // The local report extracts contain only text, headings, lists and tables.
      copy.innerHTML = part === 'full' ? fragments.join('') : fragments[Number(part)];
      // The English SEO drafts cite a Thai word to demonstrate how to count characters.
      if (lang === 'en' && chosenBrief === 'A') {
        const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
        const quotes = [];
        while (walker.nextNode()) {
          if (/[ก-๙]/.test(walker.currentNode.data)) quotes.push(walker.currentNode);
        }
        for (const node of quotes) {
          node.replaceWith(...node.data.split(/([ก-๙]+)/).map((text, i) => {
            if (i % 2 === 0) return text;
            const quote = document.createElement('span');
            quote.lang = 'th';
            quote.textContent = text;
            return quote;
          }));
        }
      }
      article.append(heading, copy);
      drafts.append(article);
    }
  } catch {
    if (request === revision) {
      readerStatus.textContent = ui('Could not load these drafts. Reload to retry.', 'โหลดบทความไม่สำเร็จ กรุณารีเฟรชหน้าเว็บ');
    }
  }
}

function saveReader() {
  const url = new URL(location.href);
  url.hash = 'reader';
  url.searchParams.set('section', part);
  url.searchParams.set('read', primary);
  url.searchParams.set('compare', secondary);
  url.searchParams.set('articles', edition.value);
  url.searchParams.set('topic', brief.value);
  history.replaceState(null, '', url);
  readerOptions();
  showDrafts();
}

readingBrief.addEventListener('change', () => {
  brief.value = readingBrief.value;
  brief.dispatchEvent(new Event('change'));
});
brief.addEventListener('change', () => {
  chosenBrief = brief.value === 'all' ? 'A' : brief.value;
  part = 'full';
  saveReader();
});
readingEdition.addEventListener('change', () => {
  edition.value = readingEdition.value;
  edition.dispatchEvent(new Event('change'));
});
edition.addEventListener('change', () => {
  readingEdition.value = edition.value;
  showDrafts();
});
section.addEventListener('change', () => {
  part = section.value;
  saveReader();
});
mainModel.addEventListener('change', () => {
  if (mainModel.value === secondary) secondary = primary;
  primary = mainModel.value;
  saveReader();
});
otherModel.addEventListener('change', () => {
  secondary = otherModel.value;
  saveReader();
});
document.addEventListener('platprompt:language', () => {
  edition.value = shelfLanguage.value = document.documentElement.lang;
  const url = new URL(location.href);
  url.searchParams.delete('articles');
  history.replaceState(null, '', url);
  draw();
  filterShelf();
  readerOptions();
  showDrafts();
});
readerOptions();
showDrafts();

// Filter the static index independently from the two excerpts in the reader.
const shelfLanguage = document.querySelector('#shelf-lang');
shelfLanguage.value = edition.value;
const shelfTopic = document.querySelector('#shelf-topic');
const shelfModel = document.querySelector('#shelf-model');
function filterShelf() {
  let count = 0;
  for (const group of document.querySelectorAll('.brief-shelf')) {
    const topic = !shelfTopic.value || shelfTopic.value === group.dataset.topic;
    group.hidden = !topic;
    for (const row of group.querySelectorAll('article')) {
      row.hidden = (shelfLanguage.value && row.dataset.edition !== shelfLanguage.value)
        || (shelfModel.value && row.dataset.model !== shelfModel.value);
      if (topic && !row.hidden) count++;
    }
  }
  document.querySelector('#shelf-count').value = count + ' / 32';
}
for (const control of [shelfLanguage, shelfTopic, shelfModel]) {
  control.addEventListener('change', filterShelf);
}
filterShelf();
