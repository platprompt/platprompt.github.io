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
edition.value = params.get('articles') === 'en' ? 'en' : 'th';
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
