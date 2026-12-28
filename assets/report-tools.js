// Adapted from the 23 December AI Measured report. Keep historical rates and assumptions together.
function initReportTools(tasks) {
  const tr = (en, th) => document.documentElement.lang === 'th' ? th : en;
  const onLanguage = fn => document.addEventListener('platprompt:language', fn);

      const AIM = {"opus56":{"low":{"i":58.70713,"c":1.443154,"m":4.230125,"t":8.3,"n":30932.16891908092},"medium":{"i":58.912369,"c":1.622437,"m":4.567604,"t":9.5,"n":34426.67132124912},"high":{"i":61.20179,"c":2.198453,"m":5.77297,"t":14.9,"n":44803.79701897362},"xhigh":{"i":61.985309,"c":3.477061,"m":8.745188,"t":24.1,"n":68206.76051546415},"max":{"i":64.822083,"c":11.557825,"m":26.03635,"t":131.6,"n":199395.22282919488}},"sonnet56":{"low":{"i":45.923521,"c":0.556181,"m":2.625444,"t":6.5,"n":24620.209612239614},"medium":{"i":49.065738,"c":0.740964,"m":3.417266,"t":8.7,"n":32059.074923637476},"high":{"i":54.249824,"c":1.424566,"m":5.83413,"t":16.4,"n":56732.517251566955},"xhigh":{"i":57.398047,"c":2.829017,"m":10.170571,"t":39.8,"n":100195.7480043105},"max":{"i":59.140001,"c":7.886195,"m":21.748468,"t":132.7,"n":221098.1032836034}},"haiku55":{"low":{"i":17.169562,"c":0.184424,"m":2.912972,"t":4.7,"n":39825.195250691904},"medium":{"i":22.104969,"c":0.46257,"m":5.112412,"t":9.6,"n":70192.98251748807},"high":{"i":26.263438,"c":0.836454,"m":7.939063,"t":18.4,"n":109428.05669251119},"xhigh":{"i":31.206459,"c":1.328869,"m":11.280326,"t":44.7,"n":164089.2987055685},"max":{"i":34.051416,"c":2.280631,"m":18.248672,"t":173.5,"n":281371.2122075979}},"fable":{"low":{"i":50.642165,"c":3.740069,"m":7.008291,"t":10.5,"n":45778.459674159174},"medium":{"i":53.53764,"c":4.611611,"m":8.667193,"t":11.8,"n":55057.04414563399},"high":{"i":58.053397,"c":11.003059,"m":18.796254,"t":23.2,"n":121622.1621625541},"xhigh":{"i":58.985009,"c":18.259961,"m":30.172863,"t":59.7,"n":198503.46725468608},"max":{"i":61.621009,"c":32.629611,"m":51.007193,"t":243.7,"n":333452.3877674862}},"astra":{"low":{"i":38.628253,"c":0.407715,"m":1.238878,"t":2.2,"n":3922.9482392126392},"medium":{"i":53.678772,"c":1.204637,"m":3.013039,"t":3.1,"n":9844.951735033486},"high":{"i":57.63996,"c":2.391623,"m":5.168047,"t":13.6,"n":17061.185628608426},"xhigh":{"i":58.929403,"c":3.366667,"m":7.642539,"t":46.9,"n":23932.07071763052},"max":{"i":61.458292,"c":8.064725,"m":16.528496,"t":167.5,"n":52585.52206029896}},"sol":{"low":{"i":35.912564,"c":0.220118,"m":2.080345,"t":1.7,"n":8091.791056771007},"medium":{"i":47.894212,"c":0.473636,"m":4.156984,"t":3.0,"n":16810.85660751471},"high":{"i":51.059478,"c":0.648327,"m":5.877983,"t":12.0,"n":23859.027705328008},"xhigh":{"i":51.794142,"c":0.732619,"m":6.84428,"t":40.7,"n":27876.09521968402},"max":{"i":53.80894,"c":1.142096,"m":11.506628,"t":94.8,"n":45378.191046858694}},"terra":{"low":{"i":25.024218,"c":0.078271,"m":1.576998,"t":3.7,"n":5575.533054164354},"medium":{"i":33.69831,"c":0.203669,"m":3.760809,"t":5.4,"n":13722.418662911163},"high":{"i":37.931279,"c":0.312065,"m":5.60582,"t":12.5,"n":20477.131058534058},"xhigh":{"i":41.06866,"c":0.459187,"m":8.310136,"t":39.5,"n":30217.251654245756},"max":{"i":46.985854,"c":1.082361,"m":17.285356,"t":160.2,"n":66404.24790943132}},"luna":{"low":{"i":8.924925,"c":0.004834,"m":0.505804,"t":1.9,"n":3534.9425294538796},"medium":{"i":16.2769,"c":0.052368,"m":3.049719,"t":4.6,"n":23547.938849474598},"high":{"i":18.771494,"c":0.105925,"m":5.151512,"t":9.4,"n":40689.362796407295},"xhigh":{"i":20.57059,"c":0.160023,"m":6.653854,"t":16.2,"n":52703.67025555555},"max":{"i":24.386242,"c":0.269571,"m":10.499507,"t":60.9,"n":89477.6098608188}},"helium":{"minimal":{"i":20.878649,"c":0.149923,"m":0.866696,"t":2.9,"n":10838.018660853963},"low":{"i":25.109152,"c":0.209306,"m":1.084503,"t":3.4,"n":13916.261194670145},"medium":{"i":39.924535,"c":0.909032,"m":3.25868,"t":7.5,"n":44276.58819733784},"high":{"i":49.811029,"c":2.280243,"m":6.805173,"t":15.6,"n":96987.55027481963},"xhigh":{"i":54.761096,"c":3.799739,"m":11.765338,"t":25.9,"n":165825.5572301254}},"neon":{"low":{"i":38.796478,"c":1.016435,"m":3.449359,"t":13.8,"n":25614.703536961188},"medium":{"i":50.507851,"c":2.179296,"m":7.309882,"t":20.9,"n":57030.636615985866},"high":{"i":56.831846,"c":4.388681,"m":13.217193,"t":27.3,"n":102828.22112475302},"xhigh":{"i":59.104735,"c":7.520994,"m":19.938115,"t":57.5,"n":157911.65199996484}},"carbon":{"low":{"i":50.217172,"c":8.010828,"m":19.129034,"t":7.4,"n":91664.07925616606},"medium":{"i":53.394654,"c":7.526251,"m":20.430923,"t":26.9,"n":114618.21596033411},"high":{"i":55.122491,"c":8.799811,"m":23.710203,"t":65.7,"n":133743.69664903986}},"price":{"opus56":{"input":4,"output":20,"cache":0.2,"cache_write":5,"name":"Claude Opus 5.6","provider":"anthropic"},"sonnet56":{"input":2,"output":10,"cache":0.1,"cache_write":2.5,"name":"Claude Sonnet 5.6","provider":"anthropic"},"haiku55":{"input":0.1,"output":0.5,"cache":0.01,"cache_write":0.125,"long_context":{"above":100000,"input":0.5,"output":2.5,"cache":0.05,"cache_write":0.625},"name":"Claude Haiku 5.5","provider":"anthropic"},"fable":{"input":8,"output":40,"cache":0.2,"cache_write":10,"name":"Claude Fable 5.2","provider":"anthropic"},"astra":{"input":8,"output":40,"cache":0.4,"cache_write":10,"long_context":{"above":272000,"input":16,"output":60.0,"cache":0.8,"cache_write":20},"name":"GPT-6.3 Astra","provider":"openai"},"sol":{"input":2,"output":10,"cache":0.1,"cache_write":2.5,"long_context":{"above":272000,"input":4,"output":15.0,"cache":0.2,"cache_write":5.0},"name":"GPT-6.2 Sol","provider":"openai"},"terra":{"input":1,"output":5,"cache":0.05,"cache_write":1.25,"long_context":{"above":272000,"input":2,"output":7.5,"cache":0.1,"cache_write":2.5},"name":"GPT-6.1 Terra","provider":"openai"},"luna":{"input":0.1,"output":0.5,"cache":0.01,"cache_write":0.125,"long_context":{"above":272000,"input":0.2,"output":0.75,"cache":0.02,"cache_write":0.25},"name":"GPT-6 Luna","provider":"openai"},"helium":{"input":1.5,"output":7.5,"cache":0.075,"cache_write":null,"name":"Gemini Helium","provider":"google"},"neon":{"input":3,"output":15,"cache":0.15,"cache_write":null,"name":"Gemini 4 Neon","provider":"google"},"carbon":{"input":4,"output":20,"cache":0.2,"cache_write":null,"name":"Gemini 4 Carbon","provider":"google"}}};
      AIM.choices = tasks.map(task => task.choices);
      const AIM_EFFORT = { minimal: 'Minimal', low: 'Low', medium: 'Medium', high: 'High', xhigh: 'Xhigh', max: 'Max' };
      const AIM_OUT = { minimal: 1500, low: 2500, medium: 4000, high: 6000, xhigh: 9000, max: 14000 };
      const AIM_TASKS = Object.entries(AIM.price).flatMap(([model, price]) =>
        Object.entries(AIM[model]).filter(([, point]) => point.c != null).map(([effort, point]) => ({
          id: `${model}-${effort}`, name: `${price.name} ${AIM_EFFORT[effort]}`, score: point.i, cost: point.c, min: point.m
        })));

      function aimTurn(model, effort, context, cacheFraction) {
        const rates = AIM.price[model];
        const rate = rates.long_context && context + 3000 > rates.long_context.above ? rates.long_context : rates;
        const cached = context * cacheFraction * rate.cache / 1e6;
        const uncached = context * (1 - cacheFraction) * rate.input / 1e6;
        const fresh = 3000 * rate.input / 1e6;
        const out = AIM_OUT[effort] * rate.output / 1e6;
        const missRate = rate.cache_write ?? rate.input;
        return { cached, uncached, fresh, out, missRate, total: cached + uncached + fresh + out,
          miss: context * missRate / 1e6 + fresh + out };
      }


    (function () {
      const PRICE = AIM.price;
      const PROVIDERS = {
        anthropic: { label: 'Claude Code', hard: ['opus56', 'high'], mid: ['opus56', 'medium'], cheap: ['sonnet56', 'low'] },
        openai: { label: 'Codex', hard: ['astra', 'xhigh'], mid: ['sol', 'high'], cheap: ['sol', 'low'] },
        google: { label: 'Antigravity', hard: ['neon', 'high'], mid: ['helium', 'medium'], cheap: ['helium', 'low'] }
      };
      const $ = id => document.getElementById(id);
      const money = v => '$' + (v >= 0.1 ? v.toFixed(2) : v >= 0.01 ? v.toFixed(3) : v.toFixed(4));
      const label = ([model, effort]) => `${PRICE[model].name} ${AIM_EFFORT[effort]}`;
      const names = provider => Object.keys(PRICE).filter(model => PRICE[model].provider === provider);
      let provider = 'anthropic';
      let pickerModel = PROVIDERS[provider].mid[0];

      function renderPicker() {
        const target = $('pk-mock');
        const models = names(provider);
        target.innerHTML = `<label class="text-muted-custom" for="pk-model">${tr("Models in", "โมเดลใน")} ${PROVIDERS[provider].label}</label>
          <select class="ops-input w-full mt-2" id="pk-model">${models.map(model => `<option value="${model}">${PRICE[model].name}</option>`).join('')}</select>`;
        $('pk-model').value = pickerModel;
        $('pk-model').addEventListener('change', event => { pickerModel = event.target.value; pickerTable(); });
        $('pk-steps').textContent = tr("Choose an effort level supported by this model. Availability varies by plan and app.", "เลือก Effort จากระดับที่โมเดลรองรับ บางแอปอาจเปิดได้บางระดับตามแผนและรูปแบบการเข้าถึง");
        pickerTable();
      }

      function pickerTable() {
        $('pk-effort-title').textContent = PRICE[pickerModel].name;
        $('pk-effort-body').innerHTML = Object.entries(AIM[pickerModel]).map(([effort, point]) =>
          `<tr class="border-t border-custom"><td class="py-2 px-3 font-bold">${AIM_EFFORT[effort]}</td>
          <td class="py-2 px-3 text-center">${point.i.toFixed(1)}</td><td class="py-2 px-3 text-center">${Math.round(point.n).toLocaleString('en-US')}</td>
          <td class="py-2 px-3 text-center">${money(point.c)}</td><td class="py-2 px-3 text-center">${point.m == null ? '-' : point.m.toFixed(1)}</td>
          <td class="py-2 px-3">${tr("See tasks in the Master Matrix", "ดูลักษณะงานใน Master Matrix")}</td></tr>`).join('');
      }



      // ---------- A. cost per completed task ----------
      const selA = $('cpA'), selB = $('cpB');
      if (selA && selB) {
        const tLabel = t => t.name + ' - ' + money(t.cost) + ' · ' + (t.min != null ? t.min.toFixed(1) + tr(" min", " นาที") : tr("time unavailable", "ยังไม่วัดเวลา"));
        AIM_TASKS.forEach(t => { selA.add(new Option(tLabel(t), t.id)); selB.add(new Option(tLabel(t), t.id)); });
        selA.value = 'opus56-high'; selB.value = 'sol-medium';
        function cpRender() {
          const a = AIM_TASKS.find(t => t.id === selA.value), b = AIM_TASKS.find(t => t.id === selB.value);
          if (!a || !b) return;
          const pa = +$('cpA-p').value / 100, pb = +$('cpB-p').value / 100, r = +$('cpR').value;
          $('cpA-p-val').textContent = Math.round(pa * 100) + '%'; $('cpB-p-val').textContent = Math.round(pb * 100) + '%'; $('cpR-val').textContent = r;
          const rows = [[a, pa], [b, pb]].map(([t, p]) => ({ t, p, rounds: 1 / p, cost: t.cost / p, time: t.min == null ? null : (t.min + r) / p }));
          const best = rows[0].cost <= rows[1].cost ? 0 : 1;
          $('cp-body').innerHTML = rows.map((x, i) => `<tr class="${i === 0 ? 'border-b border-custom' : ''} ${i === best ? 'bg-emerald-500/[0.08]' : ''}"><td class="py-2 px-3 font-bold text-heading">${x.t.name}${i === best ? ` <span class="px-1.5 py-0.5 rounded badge-winner text-[0.75rem]">${tr("Lower cost", "ถูกกว่า")}</span>` : ''}</td><td class="py-2 px-3 text-center">${x.t.score.toFixed(1)}</td><td class="py-2 px-3 text-center">${money(x.t.cost)}</td><td class="py-2 px-3 text-center">${x.rounds.toFixed(2)}</td><td class="py-2 px-3 text-center font-bold text-heading">${money(x.cost)}</td><td class="py-2 px-3 text-center">${x.time == null ? '-' : x.time.toFixed(1)}</td></tr>`).join('');
          // breakeven for the cheaper-per-round model
          const cheap = a.cost <= b.cost ? rows[0] : rows[1], exp = a.cost <= b.cost ? rows[1] : rows[0];
          const be = Math.min(1, exp.p * (cheap.t.cost / exp.t.cost));
          const threshold = Math.round(be * 100);
          const rate = Math.round(cheap.p * 100);
          const savings = money(Math.abs(rows[0].cost - rows[1].cost));
          const missing = rows.filter(x => x.time == null).map(x => x.t.name);
          const faster = rows[0].time <= rows[1].time ? rows[0] : rows[1];
          const delta = Math.abs(rows[0].time - rows[1].time).toFixed(1);
          const timing = missing.length
            ? tr('Missing time data for ', 'ยังไม่มีข้อมูลเวลาสำหรับ ') + missing.join(tr(' and ', ' และ '))
            : faster.t.name + tr(` saves ${delta} min per completed task.`, ` เร็วกว่า ${delta} นาทีต่องานที่เสร็จ`);
          $('cp-verdict').textContent = tr(
            `${cheap.t.name} costs less per attempt (${money(cheap.t.cost)} vs ${money(exp.t.cost)}). It needs a first-pass rate of ${threshold}% to break even per completed task. Your setting is ${rate}%. ${rows[best].t.name} saves ${savings}. `,
            `${cheap.t.name} ถูกกว่าต่อรอบ (${money(cheap.t.cost)} กับ ${money(exp.t.cost)}) จุดคุ้มทุนต่องานที่เสร็จอยู่ที่อัตราผ่านครั้งแรก ${threshold}% ตอนนี้ตั้งไว้ ${rate}% จึงประหยัดได้ ${savings} เมื่อใช้ ${rows[best].t.name} `
          ) + timing;
        }
        ['cpA', 'cpB', 'cpA-p', 'cpB-p', 'cpR'].forEach(id => $(id).addEventListener('input', cpRender));
        onLanguage(() => {
          AIM_TASKS.forEach((task, i) => {
            selA.options[i].text = selB.options[i].text = tLabel(task);
          });
          cpRender();
        });
        cpRender();
      }

      // API-cost simulation, with the same token rates used by the monthly calculator.
      function configureEfforts(model) {
        const select = $('qm-effort');
        const efforts = Object.keys(AIM[model]);
        const preferred = select.value || 'medium';
        select.replaceChildren(...efforts.map(effort => new Option(AIM_EFFORT[effort], effort)));
        select.value = efforts.includes(preferred) ? preferred : efforts.includes('medium') ? 'medium' : efforts[0];
      }

      function qmRender() {
        const model = $('qm-model').value;
        const effort = $('qm-effort').value;
        const ctxK = +$('qm-ctx').value;
        const cache = +$('qm-cache').value / 100;
        const tph = +$('qm-tph').value;
        const hrs = +$('qm-hrs').value;
        $('qm-ctx-val').textContent = ctxK + 'k';
        $('qm-cache-val').textContent = Math.round(cache * 100) + '%';
        $('qm-tph-val').textContent = tph;
        $('qm-hrs-val').textContent = hrs;
        const result = aimTurn(model, effort, ctxK * 1000, cache);
        $('qm-per-turn').textContent = money(result.total);
        $('qm-per-turn-breakdown').textContent = `cache ${money(result.cached)} + ${tr("new input", "input ใหม่")} ${money(result.fresh + result.uncached)} + output ${money(result.out)}`;
        $('qm-per-hour').textContent = money(result.total * tph);
        $('qm-cache-miss').textContent = money(result.miss);
        $('qm-miss-label').textContent = `${tr("Full context billed at", "context ทั้งก้อนคิดที่")} $${result.missRate}/1M tokens ${tr("on cache miss", "เมื่อ cache miss")}`;
        const observedTurns = +$('qm-cal-turns').value;
        const observedShare = +$('qm-cal-pct').value / 100;
        const budget = observedTurns > 0 && observedShare > 0 && observedShare <= 1 ? observedTurns * result.total / observedShare : null;
        $('qm-budget').textContent = budget ? money(budget) : '-';
        const candidates = names(provider).filter(key => AIM[key][effort]);
        $('qm-bars').innerHTML = candidates.map(key => {
          const cost = aimTurn(key, effort, ctxK * 1000, cache).total;
          const used = cost * tph * hrs;
          const pct = budget ? Math.min(100, used / budget * 100) : 0;
          return `<div class="card-sub rounded-xl p-3"><div class="flex flex-wrap justify-between gap-2 text-[0.875rem]">
            <span class="font-bold text-heading">${PRICE[key].name} · ${AIM_EFFORT[effort]}</span>
            <span class="font-mono text-muted-custom">Index ${AIM[key][effort].i.toFixed(1)} · ${money(cost)}/${tr("turn", "เทิร์น")} · ${money(used)}/${hrs} ${tr("hr", "ชม.")}</span></div>
            ${budget ? `<div class="h-2 mt-2 rounded-full ops-bar-track overflow-hidden" aria-label="${pct.toFixed(0)}% ${tr("of simulated budget", "ของงบจำลอง")}"><div class="h-full" style="width:${pct}%;background:var(--accent)"></div></div>` : ''}</div>`;
        }).join('');
        $('qm-bars-note').textContent = tr("Only models with results at this effort are shown. Bars estimate usage from your inputs.", "แสดงเฉพาะรุ่นที่มีผลทดสอบใน Effort นี้ ส่วนแถบใช้งบคือแบบจำลองจากข้อมูลที่กรอก");
      }

      function applyProvider(reset = true) {
        const active = PROVIDERS[provider];
        document.querySelectorAll('.ops-tab[data-provider]').forEach(button => button.classList.toggle('active', button.dataset.provider === provider));
        $('ops-tab-note').textContent = tr("Standard API rates on 23 Dec 2026", "ใช้ราคาตาม API Standard ณ 23 ธ.ค. 2026");
        $('mk-panel').textContent = `${active.label} · ${tr("Check the Usage page in your account for limits", "ดูโควตาที่หน้าจอ Usage ของบัญชี")}`;
        $('mk-callouts').textContent = tr("Enter observed usage to estimate a budget. Actual limits vary by model, plan and time.", "กรอกการใช้งานที่สังเกตได้เพื่อประมาณงบในสถานการณ์นี้ ข้อจำกัดของแพ็กเกจจริงอาจขึ้นกับรุ่น แผน และช่วงเวลา");
        $('dg-orch').textContent = label(active.mid) + tr(" · small context · no code edits", " · context เล็ก · ไม่แก้โค้ด");
        $('dg-a').textContent = label(active.hard);
        $('dg-b').textContent = label(active.mid);
        $('dg-c').textContent = label(active.cheap);
        const prompt = $('orch-prompt');
        if (document.documentElement.lang === 'en') {
          prompt.value = prompt.defaultValue.replace(/^- Use Opus 5.6 High.*$/m,
            `- Use ${label(active.hard)} for high-impact architecture, security and finance decisions, ${label(active.mid)} for routine work and ${label(active.cheap)} for repetitive work or tests.`);
        } else prompt.value = prompt.defaultValue.replace(/= .*? · งานทั่วไป = .*? · งานซ้ำ ๆ\/เทส = .*$/m,
          `= ${label(active.hard)} · งานทั่วไป = ${label(active.mid)} · งานซ้ำ ๆ/เทส = ${label(active.cheap)}`);
        if (!reset) {
          qmRender();
          renderPicker();
          return;
        }
        const select = $('qm-model');
        select.replaceChildren(...names(provider).map(model => new Option(PRICE[model].name, model)));
        select.value = active.mid[0];
        configureEfforts(select.value);
        pickerModel = active.mid[0];
        qmRender();
        renderPicker();
      }

      document.querySelectorAll('.ops-tab[data-provider]').forEach(button => button.addEventListener('click', () => {
        provider = button.dataset.provider;
        applyProvider();
      }));
      $('qm-model').addEventListener('change', event => { configureEfforts(event.target.value); qmRender(); });
      ['qm-effort', 'qm-ctx', 'qm-cache', 'qm-tph', 'qm-hrs', 'qm-cal-turns', 'qm-cal-pct'].forEach(id => $(id).addEventListener('input', qmRender));
      applyProvider();

      // ---------- copy buttons ----------
      onLanguage(() => {
        applyProvider(false);
        document.querySelectorAll('.ops-btn[data-copy]').forEach(btn => btn.textContent = tr('Copy', 'คัดลอก'));
      });
      document.querySelectorAll('.ops-btn[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
        const ta = $(btn.dataset.copy); if (!ta) return;
        clearTimeout(btn.copyTimer);
        let copied = false;
        try {
          await navigator.clipboard.writeText(ta.value);
          copied = true;
        } catch {
          ta.select();
          try { copied = document.execCommand('copy'); } catch { /* Manual selection remains available. */ }
        }
        btn.textContent = copied ? tr("Copied", "คัดลอกแล้ว") : tr("Text selected. Copy it manually.", "เลือกข้อความแล้ว กรุณาคัดลอกเอง");
        btn.copyTimer = setTimeout(() => btn.textContent = tr('Copy', 'คัดลอก'), 2200);
      }));
    })();


    (function () {

      const $ = (id) => document.getElementById(id);
      const money = (v) => v == null ? '-' : '$' + (v >= 10 ? Math.round(v).toLocaleString('en-US') : v >= 0.1 ? v.toFixed(2) : v >= 0.01 ? v.toFixed(3) : v.toFixed(4));
      const EFF = ['low', 'medium', 'high', 'xhigh', 'max'];
      const LAB = { minimal: 'Minimal', low: 'Low', medium: 'Medium', high: 'High', xhigh: 'xhigh', max: 'Max' };
      const store = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

      // ---------- decision flowchart ----------
      const PRICE = AIM.price;
      const CATS = [
        ['code', () => tr("Code / debug", "เขียนโค้ด / แก้บั๊ก"), 25], ['arch', () => tr("System architecture", "ออกแบบระบบ / สถาปัตยกรรม"), 24],
        ['research', () => tr("Research / contracts / finance", "วิจัย / สัญญา / การเงิน"), 40], ['writing', () => tr("Writing / marketing / translation", "งานเขียน / การตลาด / แปล"), 2],
        ['data', () => tr("Data / spreadsheets / BI", "ข้อมูล / สเปรดชีต / BI"), 43], ['chat', () => tr("Chatbots / live support", "แชทบอท / ตอบลูกค้าสด"), 34],
        ['batch', () => tr("Batch processing", "งานรันเป็นชุดจำนวนมาก"), 6], ['media', () => tr("Images / video / audio", "สื่อ: ภาพ / วิดีโอ / เสียง"), 16],
        ['security', () => tr("Security review", "ตรวจความปลอดภัย"), 38]
      ];
      const STAKES = [['low', () => tr("Easy to correct", "ผิดได้ แก้ง่าย"), -5], ['mid', () => tr("Costs time", "ผิดแล้วเสียเวลา"), 0], ['high', () => tr("Costs money or reputation", "ผิดแล้วเสียเงิน/ชื่อเสียง"), 3]];
      const PRIOS = [['cheap', () => tr("Lower cost", "เน้นต้นทุน")], ['balance', () => tr("Balance", "สมดุล")], ['fast', () => tr("Less waiting", "เน้นเวลา")]];
      const state = store.get('pp.study.pick.1', { cat: 'code', stake: 'mid', prio: 'balance' });
      const rows = AIM.choices;

      function pick(cat, stake, prio) {
        const task = CATS.find(item => item[0] === cat) || CATS[0];
        const change = STAKES.find(item => item[0] === stake)?.[2] ?? 0;
        const measure = prio === 'fast' ? cat === 'chat' ? 't' : 'm' : 'c';
        return rows[task[2] - 1].map((id, idx) => {
          const [model, effort] = id.split('-');
          const provider = PRICE[model].provider;
          const color = ['claude', 'openai', 'google'][idx];
          if (prio === 'balance' && !change) return [color, model, effort];
          const options = Object.entries(PRICE).filter(([, price]) => price.provider === provider)
            .flatMap(([key]) => Object.entries(AIM[key]).map(([level, point]) => ({key, level, point})));
          const floor = Math.min(AIM[model][effort].i + change, Math.max(...options.map(option => option.point.i)));
          const best = options.filter(option => option.point.i >= floor && option.point[measure] != null)
            .sort((a, b) => a.point[measure] - b.point[measure] || b.point.i - a.point.i)[0];
          return best ? [color, best.key, best.level] : [color, model, effort];
        });
      }
      function chip(group, items, key) {
        $(group).innerHTML = items.map(x => `<button type="button" class="${state[key] === x[0] ? 'ops-btn' : 'ops-tab'}" data-v="${x[0]}">${x[1]()}</button>`).join('');
        $(group).querySelectorAll('button').forEach(b => b.addEventListener('click', () => { state[key] = b.dataset.v; store.set('pp.study.pick.1', state); renderDecision(); }));
      }
      function renderDecision() {
        if (!$('dc-cat')) return;
        chip('dc-cat', CATS, 'cat'); chip('dc-stake', STAKES, 'stake'); chip('dc-prio', PRIOS, 'prio');
        const color = { claude: 'orange', openai: 'emerald', google: 'blue' }, txt = { claude: 'text-claude', openai: 'text-openai', google: 'text-google' };
        $('dc-out').innerHTML = pick(state.cat, state.stake, state.prio).map(([prov, m, eff]) => {
          const d = AIM[m][eff] || {};
          return `<div class="p-4 rounded-2xl bg-${color[prov]}-500/[0.07] border border-${color[prov]}-500/30 space-y-1"><div class="font-bold ${txt[prov]} text-[1rem]">${PRICE[m].name} · ${LAB[eff]}</div>
            <div class="font-mono text-[0.875rem] text-muted-custom">Index ${d.i != null ? d.i.toFixed(1) : '-'} · ${money(d.c)}/${tr("task", "งาน")} · ${d.m != null ? d.m.toFixed(1) + tr(" min", " นาที") : tr("time unavailable", "ยังไม่วัดเวลา")} · TTFT ${d.t != null ? d.t.toFixed(1) + tr(" s", " วินาที") : '-'}</div></div>`;
        }).join('');
        const task = CATS.find(item => item[0] === state.cat) || CATS[0];
        $('dc-note').textContent = state.prio === 'balance' && state.stake === 'mid'
          ? `${tr("Based on Master Matrix task", "ค่าตั้งต้นจากงานลำดับ")} ${task[2]}${tr('', ' ใน Master Matrix')}`
          : tr("Based on measured cost or time, with a minimum score adjusted for the impact of errors.", "เลือกตามต้นทุนหรือเวลาที่วัดได้ ภายใต้คะแนนขั้นต่ำที่ปรับตามระดับความเสียหาย");
      }
      renderDecision();

      // ---------- team test tracker ----------
      const MODELS = AIM_TASKS.map(task => [task.id, task.name]);
      const TT_KEY = 'pp.study.team.1', TT_DEF = ['opus56-medium', 'sol-high', 'helium-medium'];
      const tt = store.get(TT_KEY, { models: TT_DEF.slice(), tasks: Array.from({ length: 10 }, () => ''), pass: {} });
      // Results saved for a model that left the report belong to that model: swap it out and clear its column.
      tt.models = TT_DEF.map((id, c) => {
        if (MODELS.some(m => m[0] === tt.models[c])) return tt.models[c];
        tt.tasks.forEach((_, r) => { delete tt.pass[r + '-' + c]; });
        return id;
      });
      function ttRates() { [0, 1, 2].forEach(c => { const n = tt.tasks.filter((_, r) => tt.pass[r + '-' + c]).length; $('tt-r' + c).textContent = Math.round(n / tt.tasks.length * 100) + '%'; }); }
      function renderTT() {
        if (!$('tt-body')) return;
        [0, 1, 2].forEach(c => { const s = $('tt-m' + c); s.innerHTML = MODELS.map(m => `<option value="${m[0]}">${m[1]}</option>`).join(''); s.value = tt.models[c]; });
        $('tt-body').innerHTML = tt.tasks.map((t, r) => `<tr class="border-b border-custom"><td class="py-1.5 px-3"><input aria-label="${tr("Task", "งาน")} ${r+1}" class="ops-input tt-name" data-r="${r}" placeholder="${tr('Task', 'งานที่')} ${r+1}" value="${(t === 'งานที่ ' + (r+1) ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')}"></td>` +
          [0, 1, 2].map(c => `<td class="py-1.5 px-3 text-center"><input type="checkbox" aria-label="${tr("Task", "งาน")} ${r+1} / ${tt.models[c]}" class="tt-cb" data-k="${r}-${c}" ${tt.pass[r + '-' + c] ? 'checked' : ''}></td>`).join('') + '</tr>').join('');
        ttRates();
        $('tt-body').querySelectorAll('.tt-cb').forEach(el => el.addEventListener('change', () => { tt.pass[el.dataset.k] = el.checked; store.set(TT_KEY, tt); ttRates(); }));
        $('tt-body').querySelectorAll('.tt-name').forEach(el => el.addEventListener('change', () => { tt.tasks[+el.dataset.r] = el.value; store.set(TT_KEY, tt); }));
      }
      [0, 1, 2].forEach(c => { const s = $('tt-m' + c); if (s) s.addEventListener('change', () => { tt.models[c] = s.value; tt.tasks.forEach((_, r) => { delete tt.pass[r + "-" + c]; }); store.set(TT_KEY, tt); renderTT(); }); });
      if ($('tt-reset')) $('tt-reset').addEventListener('click', () => { tt.pass = {}; store.set(TT_KEY, tt); renderTT(); $('tt-msg').textContent = tr("Results cleared", "ล้างผลแล้ว"); });
      if ($('tt-send')) $('tt-send').addEventListener('click', () => {
        $('claude-ops').open = true;
        const [a, b] = tt.models;
        if (!a || !b || !$('cpA')) { $('tt-msg').textContent = tr("Choose models supported by the calculator for columns 1 and 2.", "รุ่นที่เลือกไม่มีในเครื่องคิดเลข ให้เลือกรุ่นอื่นในคอลัมน์ 1-2"); return; }
        const rate = c => Math.max(10, Math.round(tt.tasks.filter((_, r) => tt.pass[r + '-' + c]).length / tt.tasks.length * 100));
        $('cpA').value = a; $('cpB').value = b; $('cpA-p').value = rate(0); $('cpB-p').value = rate(1);
        $('cpA').dispatchEvent(new Event('input')); $('cpA').scrollIntoView({block:'center'}); $('tt-msg').textContent = tr("Sent to Claude Code Ops, section A.", "ส่งแล้ว เลื่อนขึ้นไปดูที่ Claude Code Ops ข้อ A");
      });
      renderTT();

      // ---------- plans vs API calculator ----------
      const PROFILES = [{ turns: 30, ctx: 20000 }, { turns: 150, ctx: 80000 }, { turns: 400, ctx: 150000 }];
      const API_MODEL = { claude: 'opus56', openai: 'sol', google: 'helium' };
      const PLANS = {
        claude: { personal: [['Pro', 20], ['Max', 100], ['Ultra', 200]], team: [['Team Standard', 25], ['Team Premium', 125], ['Team Premium', 125]], team_annual: [['Team Standard', 20], ['Team Premium', 100], ['Team Premium', 100]] },
        openai: { personal: [['Plus', 20], ['Pro 100', 100], ['Pro 200', 200]], team: [['Business', 25], ['Business', 25], ['Business', 25]], team_annual: [['Business', 20], ['Business', 20], ['Business', 20]] },
        google: { personal: [['Google AI Pro', 19.99], ['Google AI Ultra 5x', 99.99], ['Google AI Ultra 20x', 199.99]],
          team: [['Workspace Starter', 8.40], ['Workspace Standard', 16.80], ['Workspace Plus', 26.40]],
          team_annual: [['Workspace Starter', 7], ['Workspace Standard', 14], ['Workspace Plus', 22]] }
      };
      const LABELS = [() => tr("Light", "ใช้เบา"), () => tr("Moderate", "ใช้กลาง"), () => tr("Heavy", "ใช้หนัก")];
      function renderPlans() {
        if (!$('pc-prov')) return;
        const prov = $('pc-prov').value, bill = $('pc-bill').value, m = API_MODEL[prov];
        let planT = 0, apiT = 0;
        const rows = PROFILES.map((pf, i) => {
          const n = +$('pc-n' + i).value; $('pc-n' + i + '-v').textContent = n;
          const [pname, pprice] = PLANS[prov][bill][i]; const plan = n * pprice, api = n * pf.turns * 22 * aimTurn(m, 'medium', pf.ctx, 0.9).total;
          planT += plan; apiT += api;
          return `<tr class="border-b border-custom"><td class="py-2 px-3 font-sans font-bold text-heading">${LABELS[i]()}</td><td class="py-2 px-3 text-center">${n}</td><td class="py-2 px-3 font-sans">${pname}</td><td class="py-2 px-3 text-center">${money(plan)}</td><td class="py-2 px-3 text-center">${money(api)}</td></tr>`;
        });
        rows.push(`<tr class="bg-orange-500/[0.08]"><td class="py-2 px-3 font-sans font-bold text-heading">${tr("Total", "รวม")}</td><td class="py-2 px-3 text-center">${PROFILES.reduce((a, _, i) => a + +$('pc-n' + i).value, 0)}</td><td></td><td class="py-2 px-3 text-center font-bold text-heading">${money(planT)}</td><td class="py-2 px-3 text-center font-bold text-heading">${money(apiT)}</td></tr>`);
        $('pc-body').innerHTML = rows.join('');
        const ratio = planT > 0 ? apiT / planT : 0;
        $('pc-verdict').textContent = tr(
          `Plans cost ${money(planT)} per month. The ${PRICE[m].name} API estimate is ${money(apiT)}. ` +
            (ratio > 1 ? `API usage costs ${ratio.toFixed(1)} times as much. ` : 'Light usage may cost less with the API. ') +
            'Consider the API for unattended automation and subscriptions for daily interactive work.',
          `แพ็กเกจรวม ${money(planT)} ต่อเดือน ถ้าจ่ายตาม API ของ ${PRICE[m].name} จะอยู่ที่ประมาณ ${money(apiT)} ` +
            (ratio > 1 ? `แพงกว่าแพ็กเกจ ${ratio.toFixed(1)} เท่า ` : 'ถ้าใช้น้อยจ่ายตาม API อาจถูกกว่า ') +
            'API เหมาะกับงานอัตโนมัติ ส่วนคนที่ทำงานทั้งวันควรใช้แพ็กเกจ'
        );
      }
      ['pc-prov', 'pc-bill', 'pc-n0', 'pc-n1', 'pc-n2'].forEach(id => { if ($(id)) $(id).addEventListener('input', renderPlans); });
      onLanguage(() => {
        renderDecision();
        renderTT();
        $('tt-msg').textContent = '';
        renderPlans();
      });
      renderPlans();
    })();

}
