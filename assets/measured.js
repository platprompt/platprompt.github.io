const group = document.querySelector('#group');
const task = document.querySelector('#task');
const runs = document.querySelector('#runs');
const comparison = document.querySelector('#comparison');
const statusLine = document.querySelector('.reading-status');
const taskList = document.querySelector('#task-list');
const categories = {
  all: ['All categories', 'ทุกหมวด'],
  writing: ['Writing', 'งานเขียน'],
  marketing: ['Marketing', 'การตลาด'],
  media: ['Media', 'ภาพ เสียง และวิดีโอ'],
  design: ['Design', 'ออกแบบ'],
  code: ['Development', 'พัฒนาซอฟต์แวร์'],
  automation: ['Automation', 'ระบบอัตโนมัติ'],
  infra: ['Infrastructure', 'โครงสร้างพื้นฐาน'],
  research: ['Research and analysis', 'วิจัยและวิเคราะห์'],
  office: ['Office work', 'งานสำนักงาน']
};

function language() {
  return document.documentElement.lang;
}

function categoryName(id) {
  return categories[id][language() === 'th' ? 1 : 0];
}

function money(value) {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: value < .01 ? 4 : 2
  });
}

function start({tasks, points, settings}) {
  const localize = text => language() === 'th' ? thaiCopy[text] ?? text : text;
  const renderChart = initBenchmark(settings, () => selected.choices);
  const search = document.querySelector('#task-search');
  const provider = document.querySelector('#task-provider');
  const level = document.querySelector('#task-level');
  const info = document.querySelector('#task-info');
  const url = new URL(location.href);
  let selected = tasks.find(row => row.id === url.searchParams.get('task')) || tasks[0];
  let category = url.searchParams.get('group');
  if (category !== selected.group) category = 'all';
  const count = Number(url.searchParams.get('runs'));
  if (Number.isInteger(count) && count >= 1 && count <= Number(runs.max)) runs.value = count;

  function updateComparison() {
    const valid = runs.validity.valid;
    statusLine.textContent = valid ? '' : language() === 'th'
      ? 'ใส่จำนวนเต็มตั้งแต่ 1 ถึง 1,000,000' : 'Enter a whole number from 1 to 1,000,000.';
    runs.setAttribute('aria-invalid', String(!valid));
    const pick = points[selected.pick];
    document.querySelector('#task-name').textContent = selected[language()];
    document.querySelector('#recommendation').textContent = pick.name + ' · ' + pick.effort;
    info.replaceChildren();
    const tags = document.createElement('p');
    tags.textContent = selected.tags.map(localize).join(' · ');
    info.append(tags);
    selected.choices.forEach((id, index) => {
      const note = document.createElement('p');
      const label = document.createElement('strong');
      label.textContent = points[id].name + ' · ' + points[id].effort + ' ';
      note.append(label, localize(selected.notes[index]));
      info.append(note);
    });
    const headings = [...document.querySelectorAll('.model-table th')].map(th => th.textContent);
    comparison.replaceChildren();
    for (const key of selected.choices) {
      const point = points[key];
      const tr = comparison.insertRow();
      tr.classList.toggle('recommended', key === selected.pick);
      const values = [point.name, point.effort, point.index.toFixed(1), point.minutes.toFixed(2),
        money(point.cost), valid ? money(point.cost * runs.valueAsNumber) : '...'];
      values.forEach((value, index) => {
        const cell = tr.insertCell();
        cell.dataset.label = headings[index];
        cell.textContent = value;
      });
    }
  }

  function updateUrl() {
    const current = new URL(location.href);
    current.searchParams.set('task', selected.id);
    current.searchParams.set('group', category);
    if (runs.validity.valid) current.searchParams.set('runs', runs.value);
    else current.searchParams.delete('runs');
    current.hash = '';
    history.replaceState(null, '', current);
  }

  function selectTask(id) {
    selected = tasks.find(row => row.id === id);
    task.value = selected.id;
    for (const row of taskList.querySelectorAll('button')) {
      row.setAttribute('aria-pressed', String(row.value === id));
    }
    renderChart();
    updateComparison();
    updateUrl();
  }

  function render() {
    group.replaceChildren(...Object.keys(categories).map(id => new Option(categoryName(id), id)));
    group.value = category;
    const visible = tasks.filter(row => category === 'all' || row.group === category);
    task.replaceChildren(...visible.map(row => new Option(row[language()], row.id)));
    task.value = selected.id;
    renderChart();
    updateComparison();
    renderList();
  }

  function renderList() {
    const needle = search.value.toLowerCase().trim();
    const visible = tasks.filter(row => {
      const pick = settings.find(item => item.id === row.pick);
      return (category === 'all' || row.group === category)
        && (!provider.value || provider.value === pick.provider)
        && (!level.value || level.value === pick.level)
        && [row.id, row.th, row.en, ...row.tags, ...row.tags.map(localize), ...row.choices.map(id => points[id].name)]
          .join(' ').toLowerCase().includes(needle);
    });
    document.querySelector('#task-total').value = visible.length + ' / ' + tasks.length;
    taskList.replaceChildren();
    let previousGroup;
    for (const row of visible) {
      if (row.group !== previousGroup) {
        const heading = document.createElement('h3');
        heading.textContent = categoryName(row.group);
        taskList.append(heading);
        previousGroup = row.group;
      }
      const button = document.createElement('button');
      button.type = 'button';
      button.value = row.id;
      button.setAttribute('aria-pressed', String(row.id === selected.id));
      const point = points[row.pick];
      for (const text of [row[language()], point.name, point.effort]) {
        const span = document.createElement('span');
        span.textContent = text;
        button.append(span);
      }
      taskList.append(button);
    }
    if (!visible.length) taskList.textContent = language() === 'th' ? 'ไม่พบงานที่ตรงกับตัวกรอง' : 'No tasks match these filters.';
  }

  search.addEventListener('input', renderList);
  level.addEventListener('change', renderList);
  provider.addEventListener('change', renderList);
  document.querySelector('#reset-matrix').addEventListener('click', () => {
    search.value = provider.value = level.value = '';
    category = 'all';
    render();
    updateUrl();
  });
  group.addEventListener('change', () => {
    category = group.value;
    if (category !== 'all' && category !== selected.group) {
      selected = tasks.find(row => row.group === category);
    }
    render();
    updateUrl();
  });
  task.addEventListener('change', () => selectTask(task.value));
  runs.addEventListener('input', () => {
    updateComparison();
    updateUrl();
  });
  taskList.addEventListener('click', event => {
    const row = event.target.closest('button');
    if (!row) return;
    selectTask(row.value);
    task.focus({preventScroll: true});
    document.querySelector('.pick-options').scrollIntoView({block: 'start'});
  });
  document.addEventListener('platprompt:language', render);
  render();
  initReportTools(tasks);
  function revealChapter() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    const chapter = target.closest('.chapter');
    if (chapter) chapter.open = true;
    target.scrollIntoView({block: 'start'});
  }
  if (location.hash) revealChapter();
  window.addEventListener('hashchange', revealChapter);
}

async function loadMatrix() {
  try {
    const response = await fetch('/research/ai-measured/matrix.json?v=studies3');
    if (!response.ok) throw new Error('Matrix unavailable');
    start(await response.json());
  } catch (error) {
    console.error(error);
    statusLine.textContent = language() === 'th'
      ? 'โหลดตารางไม่สำเร็จ กรุณารีเฟรชหน้าเว็บ' : 'Could not load the task matrix. Reload this page to retry.';
  }
}
loadMatrix();
