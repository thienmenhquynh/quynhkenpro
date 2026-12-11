(() => {
  const get = (id) => document.getElementById('base-' + id);
  const file = get('file');
  const group = get('group');
  const filter = get('filter');
  const search = get('search');
  const previous = get('prev');
  const next = get('next');
  const pageSize = 30;
  const words = {
    vi: { all: 'Tất cả nhóm', blank: '(Trống)', empty: 'Không có bản ghi.', column: 'Cột', page: 'Trang', error: 'Không đọc được CSV. Kiểm tra hàng tên cột và số cột của từng bản ghi.' },
    en: { all: 'All groups', blank: '(Blank)', empty: 'No records to display.', column: 'Column', page: 'Page', error: 'Unable to read the CSV. Check the header and the number of fields in each record.' },
  };
  const language = () => document.documentElement.lang === 'en' ? 'en' : 'vi';
  const searchKey = (value) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/đ/g, 'd');
  let dataset;
  let page = 0;
  let fileRequest = 0;
  let fileError = false;
  let groups = [];

  function parseCsv(source) {
    const input = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
    const separators = new Map([[',', 0], [';', 0], ['\t', 0]]);
    let quoted = false;
    for (const char of input.replace(/^\n+/, '')) {
      if (char === '"') quoted = !quoted;
      if (quoted) continue;
      if (char === '\n') break;
      if (separators.has(char)) separators.set(char, separators.get(char) + 1);
    }
    quoted = false;
    const [[separator]] = [...separators].sort((a, b) => b[1] - a[1]);
    const records = [];
    let row = [];
    let value = '';
    let closedQuote = false;
    let started = false;
    for (let index = 0; index <= input.length; index += 1) {
      const char = input[index] ?? '\n';
      if (quoted) {
        if (char === '"' && input[index + 1] === '"') {
          value += '"';
          index += 1;
        } else if (char === '"') {
          quoted = false;
          closedQuote = true;
        } else {
          value += char;
        }
        continue;
      }
      if (char === separator || char === '\n') {
        if (char === '\n' && !started) continue;
        row.push(value);
        value = '';
        closedQuote = false;
        started = true;
        if (char === '\n') {
          records.push(row);
          row = [];
          started = false;
        }
      } else if (closedQuote) {
        throw new Error('Unexpected content after a quoted field');
      } else {
        started = true;
        if (char === '"' && !value) quoted = true;
        else value += char;
      }
    }
    const [columns, ...rows] = records;
    if (quoted || !columns?.some((column) => column.trim()) || rows.some((record) => record.length !== columns.length)) {
      throw new Error('Invalid CSV');
    }
    return { columns: columns.map((column) => column.trim()), rows };
  }

  function element(tag, label = '') {
    const node = document.createElement(tag);
    node.textContent = label;
    return node;
  }

  function renderRecords() {
    const lang = language();
    const t = words[lang];
    const query = searchKey(search.value.trim());
    const groupIndex = Number(group.value);
    const activeGroup = filter.value;
    const matches = dataset.rows.filter((row) =>
      (!activeGroup || row[groupIndex].trim() === groups[Number(activeGroup)][0])
      && (!query || row.some((cell) => searchKey(cell).includes(query)))
    );
    const pages = Math.max(1, Math.ceil(matches.length / pageSize));
    page = Math.min(page, pages - 1);
    const body = matches.slice(page * pageSize, (page + 1) * pageSize).map((row) => {
      const item = element('tr');
      item.append(...row.map((cell) => element('td', cell)));
      return item;
    });
    if (!body.length) {
      const row = element('tr');
      const cell = element('td', t.empty);
      cell.colSpan = dataset.columns.length;
      row.append(cell);
      body.push(row);
    }
    get('table-body').replaceChildren(...body);
    get('visible').textContent = matches.length.toLocaleString(lang);
    get('page').textContent = t.page + ' ' + (page + 1) + ' / ' + pages;
    previous.disabled = page === 0;
    next.disabled = page === pages - 1;
    Array.from(get('chart').querySelectorAll('button')).forEach((button, index) => {
      button.setAttribute('aria-pressed', String(activeGroup === String(index)));
    });
  }

  function renderGroups(selectedGroup = null) {
    const lang = language();
    const t = words[lang];
    const index = Number(group.value);
    const counts = new Map();
    dataset.rows.forEach((row) => {
      const label = row[index].trim();
      counts.set(label, (counts.get(label) || 0) + 1);
    });
    groups = [...counts].sort(([labelA, countA], [labelB, countB]) =>
      countB - countA || labelA.localeCompare(labelB, lang));
    const options = document.createDocumentFragment();
    options.append(new Option(t.all, ''));
    groups.forEach(([label], position) => options.append(new Option(label || t.blank, position)));
    filter.replaceChildren(options);
    const selectedIndex = groups.findIndex(([label]) => label === selectedGroup);
    filter.value = selectedIndex < 0 ? '' : String(selectedIndex);
    const bars = groups.slice(0, 8).map(([label, count], position) => {
      const item = element('li');
      const button = element('button');
      button.type = 'button';
      const track = element('span');
      track.className = 'base-chart-track';
      const bar = element('span');
      bar.style.width = (count / groups[0][1] * 100) + '%';
      track.append(bar);
      button.append(element('span', label || t.blank), track, element('strong', count.toLocaleString(lang)));
      button.addEventListener('click', () => {
        filter.value = filter.value === String(position) ? '' : String(position);
        resetPage();
      });
      item.append(button);
      return item;
    });
    get('chart').replaceChildren(...(bars.length ? bars : [element('li', t.empty)]));
    renderRecords();
  }

  function resetPage() {
    page = 0;
    renderRecords();
  }

  function renderHeaders() {
    const lang = language();
    const t = words[lang];
    const column = group.value;
    const labels = dataset.columns.map((value, index) => value || t.column + ' ' + (index + 1));
    group.replaceChildren(...labels.map((label, index) => new Option(label, index)));
    group.value = column || '0';
    const head = element('tr');
    head.append(...labels.map((label) => {
      const cell = element('th', label);
      cell.scope = 'col';
      return cell;
    }));
    get('table-head').replaceChildren(head);
    get('total').textContent = dataset.rows.length.toLocaleString(lang);
    get('columns').textContent = dataset.columns.length.toLocaleString(lang);
  }

  file.addEventListener('change', async () => {
    const selected = file.files[0];
    if (!selected) return;
    const request = ++fileRequest;
    file.value = '';
    let parsed;
    try {
      const bytes = new Uint8Array(await selected.arrayBuffer());
      let encoding = 'utf-8';
      if (bytes[0] === 0xff && bytes[1] === 0xfe) encoding = 'utf-16le';
      if (bytes[0] === 0xfe && bytes[1] === 0xff) encoding = 'utf-16be';
      parsed = parseCsv(new TextDecoder(encoding, { fatal: true }).decode(bytes));
    } catch {
      if (request !== fileRequest) return;
      fileError = true;
      get('status').textContent = words[language()].error;
      return;
    }
    if (request !== fileRequest) return;
    dataset = parsed;
    fileError = false;
    get('status').textContent = selected.name;
    search.value = '';
    page = 0;
    renderHeaders();
    const status = dataset.columns.findIndex((label) => /trạng thái|status|tiến độ|nhóm|team/i.test(label));
    group.value = String(Math.max(0, status));
    renderGroups();
    get('empty').hidden = true;
    get('data').hidden = false;
  });

  group.addEventListener('change', () => {
    page = 0;
    renderGroups();
  });
  filter.addEventListener('change', resetPage);
  search.addEventListener('input', resetPage);
  previous.addEventListener('click', () => {
    page -= 1;
    renderRecords();
  });
  next.addEventListener('click', () => {
    page += 1;
    renderRecords();
  });
  document.addEventListener('langchange', () => {
    if (fileError) get('status').textContent = words[language()].error;
    if (!dataset) return;
    const selection = filter.value ? groups[Number(filter.value)][0] : null;
    renderHeaders();
    renderGroups(selection);
  });
})();
