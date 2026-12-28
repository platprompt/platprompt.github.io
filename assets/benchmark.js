// The original chart contains 32 settings. Include the full set as an optional view.
function initBenchmark(points, currentTask) {
  const $ = id => document.getElementById(id);
  const ui = (en, th) => language() === 'th' ? th : en;
  const scope = $('scope'), vendor = $('vendor'), graph = $('graph');
  const buttons = document.querySelectorAll('[data-metric]');
  const whole = n => Math.round(n).toLocaleString('en-US');
  const usd = n => '$' + n.toFixed(n < .1 ? 4 : 2);
  const title = p => p.name + ' · ' + p.level;
  let metric = 'split', active = 'opus56-medium';
  function cell(tag, text, cls = '') {
    const item = document.createElement(tag);
    item.textContent = text;
    if (cls) item.className = cls;
    return item;
  }

  function renderChart() {
    const rows = points.filter(p => (!vendor.value || vendor.value === p.provider) &&
      (scope.value === 'all' || (scope.value === 'task' ? currentTask().includes(p.id) : p.featured)))
      .sort((a,b) => b.index - a.index);
    const split = metric === 'split';
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.metric === metric)));
    const count = new Set(rows.map(row => row.name)).size;
    $('settings-count').textContent = ui(count+(count===1?' model':' models')+' · '+rows.length+(rows.length===1?' setting':' settings'),count+' โมเดล · '+rows.length+' การตั้งค่า');
    graph.replaceChildren();
    const key = $('chart-key');
    key.replaceChildren();
    const fields = [ui('Model and effort','โมเดลและระดับ'),ui('Index','ดัชนี'),ui('Answer','คำตอบ'),ui('Reasoning','การคิด'),ui('Total tokens','รวมโทเค็น'),ui('USD / task','ดอลลาร์ต่องาน'),ui('Minutes','นาที'),ui('First token (s)','เริ่มตอบ (วิ.)'),ui('Tokens/s','โทเค็น/วิ.')];
    const values = p => [title(p), p.index.toFixed(2), whole(p.answer), whole(p.reasoning), whole(p.tokens), usd(p.cost), p.minutes.toFixed(2), p.ttft_s.toFixed(2), p.output_tokens_per_s.toFixed(1)];
    const table = $('values');
    table.replaceChildren();
    const head = table.createTHead().insertRow();
    fields.forEach(f => head.append(cell('th', f)));
    const body = table.createTBody();
    const display = $('readout');
    const control = cell('select','');
    control.setAttribute('aria-label',ui('Inspect a model','ดูข้อมูลโมเดล'));
    const detail = cell('div','','measure-line');
    display.replaceChildren(control,detail);
    const caption = cell('span','','point-label');
    function inspect(p) {
      if (!p) return;
      active = p.id;
      control.value = active;
      graph.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed',String(item.value===active)));
      detail.replaceChildren();
      const v = values(p);
      if (!split) {
        const mark = graph.querySelector('button[aria-pressed=true]');
        caption.textContent = title(p) + ' · ' + v[field] + ' / ' + v[1];
        caption.style.left = mark.style.left;
        caption.style.bottom = mark.style.bottom;
        caption.classList.toggle('below',parseFloat(mark.style.bottom) > 79);
        caption.style.setProperty('--position', '-' + mark.style.left);
        plot.append(caption);
      }
      for (const index of [1,2,3,5,6,7]) {
        const span = cell('span',fields[index]);
        span.append(cell('strong',v[index]));
        detail.append(span);
      }
    }
    control.addEventListener('change',()=>inspect(rows.find(p=>p.id===control.value)));
    rows.forEach(p => {
      control.add(new Option(title(p),p.id));
      const tr = body.insertRow();
      const link = cell('a', title(p)+' ↗');
      link.href = 'https://artificialanalysis.ai/models/'+p.aa_slug;
      tr.insertCell().append(link);
      values(p).slice(1).forEach(v => tr.insertCell().textContent = v);
    });
    const field = {tokens:4,cost:5,minutes:6}[metric];
    if (split) {
      key.append(cell('span',fields[2],'answer'),cell('span',fields[3],'thinking'),cell('small',ui('Output tokens per benchmark task','โทเค็นขาออกต่องานทดสอบ')));
    } else {
      for (const [id, name] of [['anthropic','Claude'],['openai','OpenAI'],['google','Gemini']]) {
        if (!vendor.value || vendor.value===id) key.append(cell('span',name,id));
      }
      key.append(cell('small',ui('Higher scores appear at the top. The horizontal axis uses a log scale.','คะแนนสูงอยู่ด้านบน แกนนอนใช้สเกลลอการิทึม')));
    }
    const max = Math.max(...rows.map(p => p.tokens));
    const plot = cell('div','',split?'token-plot':'point-plot');
    graph.append(plot);
    const log = Math.log10;
    const low = split ? 0 : Math.floor(log(Math.min(...rows.map(p=>p[metric]))));
    const high = split ? 1 : Math.max(low+1,Math.ceil(log(Math.max(...rows.map(p=>p[metric])))));
    if (!split) {
      for (let n=0;n<=70;n+=10) {
        const tick = cell('span',n,'y-tick');
        tick.style.bottom = n/70*100+'%';
        plot.append(tick);
      }
      for (let n=low;n<=high;n++) {
        const tick = cell('span',n>2?10**(n-3)+'k':Number((10**n).toPrecision(2)),'x-tick');
        tick.style.left = (n-low)/(high-low)*100+'%';
        plot.append(tick);
      }
      plot.append(cell('span',fields[1],'y-title'),cell('span',fields[field],'x-title'));
    }
    rows.forEach(p=>{
      const mark = cell('button','',split?'token-row':'point '+p.provider);
      mark.type = 'button';
      mark.value = p.id;
      const summary = title(p)+' · '+fields[1]+' '+p.index.toFixed(2)+' · '+(split ? fields[2]+' '+whole(p.answer)+' / '+fields[3]+' '+whole(p.reasoning):fields[field]+' '+values(p)[field]);
      if (split) mark.title = summary;
      mark.setAttribute('aria-label',summary);
      if (split) {
        const bar = cell('span','','split-track');
        for (const part of ['answer','reasoning']) {
          const seg = cell('i','',part);
          seg.style.width = 100*p[part]/max+'%';
          bar.append(seg);
        }
        mark.append(cell('span',title(p)),bar,cell('span',whole(p.tokens)));
      } else {
        mark.style.left = (log(p[metric])-low)/(high-low)*100+'%';
        mark.style.bottom = p.index/70*100+'%';
      }
      mark.addEventListener('click',()=>inspect(p));
      mark.addEventListener('focus',()=>inspect(p));
      mark.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse') inspect(p)});
      plot.append(mark);
    });
    inspect(rows.find(p=>p.id===active)||rows[0]);
  }
  buttons.forEach(b=>b.addEventListener('click',()=>{metric=b.dataset.metric;renderChart()}));
  [scope,vendor].forEach(el=>el.addEventListener('change',renderChart));
  return renderChart;
}
