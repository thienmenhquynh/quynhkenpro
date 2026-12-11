(() => {
  const view = document.getElementById('base-workspace-view');
  const upload = document.getElementById('base-import-view');
  const demoFlag = document.querySelector('.base-demo-flag');
  const navigation = document.querySelector('.base-nav');
  const links = [...navigation.querySelectorAll('a')];
  const translate = (vi, en) => document.documentElement.lang === 'en' ? en : vi;
  const number = (value) => value.toLocaleString(document.documentElement.lang);
  const sum = (values) => values.reduce((total, value) => total + value, 0);
  const states = ['new', 'ongoing', 'ready', 'done'];
  const colors = { new: 'var(--chart-3)', ongoing: 'var(--chart-4)', ready: 'var(--chart-5)', done: 'var(--chart-1)' };
  const divisions = ['development', 'product'];
  const priorities = ['P1', 'P2', 'P3'];
  const openTask = (row) => row.status !== 'done';
  const matchesStatus = (value, status) => !value || (value === 'open' ? status !== 'done' : status === value);
  const searchKey = (value) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/đ/g, 'd');
  const statusName = (key) => ({
    new: translate('Chưa bắt đầu', 'Not started'),
    ongoing: translate('Đang thực hiện', 'In progress'),
    ready: translate('Sẵn sàng demo', 'Ready for demo'),
    done: translate('Hoàn thành', 'Completed'),
  })[key];
  const divisionName = (key) => key === 'development' ? translate('Phát triển', 'Development') : translate('Sản phẩm', 'Product');
  const memberName = (member) => translate('Thành viên ', 'Member ') + member;
  const products = [
    { name: 'NetRace', code: 'RACE', domain: ['Sự kiện', 'Events'], description: ['Nền tảng vận hành giải chạy', 'Race operations platform'] },
    { name: 'NetEvent', code: 'EVENT', domain: ['Sự kiện', 'Events'], description: ['Đăng ký và quản lý sự kiện', 'Event registration and management'] },
    { name: 'NetCMS', code: 'CMS', domain: ['Truyền thông', 'Media'], description: ['Hệ quản trị nội dung cho tòa soạn', 'Content management for newsrooms'] },
    { name: 'NetSocial', code: 'SOCIAL', domain: ['Truyền thông', 'Media'], description: ['Sản xuất nội dung đa định dạng', 'Multi-format content production'] },
  ];
  const epics = [
    ['RACE-01', 'RACE', 'development', ['Cổng đăng ký', 'Registration portal'], 0, 9, 1],
    ['RACE-02', 'RACE', 'product', ['Trải nghiệm sau giải', 'Post-race experience'], 2, 12, 2],
    ['EVENT-01', 'EVENT', 'development', ['Điều phối sự kiện', 'Event coordination'], 1, 10, 3],
    ['CMS-01', 'CMS', 'development', ['Biên tập nội dung', 'Content editing'], 0, 8, 4],
    ['SOCIAL-01', 'SOCIAL', 'product', ['Xuất bản đa kênh', 'Multichannel publishing'], 4, 13, 5],
    ['CMS-02', 'CMS', 'product', ['Nghiên cứu nhu cầu biên tập', 'Editorial research'], 16, 27, 6],
  ].map(([id, product, division, title, start, end, owner]) => ({ id, product, division, title, start, end, owner }));
  const sprintStart = Date.UTC(2026, 10, 30);
  const day = 86400000;
  const stories = [
    ['Xây dựng luồng chính', 'Build primary workflow'],
    ['Kiểm tra và bàn giao', 'Validate and hand off'],
  ];
  const work = [
    ['Xác định yêu cầu', 'Define requirements'],
    ['Chuẩn bị phương án', 'Prepare solution'],
    ['Kiểm thử luồng', 'Test workflow'],
  ];
  const tasks = epics.flatMap((epic, i) => stories.flatMap((story, j) => work.map((title, k) => ({
    id: 'T-' + (101 + i * 6 + j * 3 + k),
    epic,
    story: j,
    title,
    owner: (epic.owner + k - 1) % 6 + 1,
    points: [3, 5, 8][(i + j + k) % 3],
    status: i === 3 ? (j === 0 ? 'done' : 'ready') : states[i === 5 ? 0 : Math.min(3, (i + j + k) % 5)],
    priority: priorities[(i + j) % 3],
    start: epic.start + j + k,
    end: epic.end,
    bug: i < 5 && j === 1 && k === 2,
    reopened: i === 1 && j === 1 && k === 2 ? 2 : 0,
  }))));
  const active = tasks.filter((task) => task.epic.start < 14);
  const pointTotal = (rows) => sum(rows.map((row) => row.points));
  const statePoints = (rows) => states.map((state) => pointTotal(rows.filter((row) => row.status === state)));
  const groupBy = (rows, key) => {
    const groups = new Map();
    rows.forEach((row) => {
      const name = key(row);
      if (!groups.has(name)) groups.set(name, []);
      groups.get(name).push(row);
    });
    return [...groups];
  };

  function el(tag, text = '', className = '') {
    const node = document.createElement(tag);
    node.textContent = text;
    node.className = className;
    return node;
  }

  function panel(title, content) {
    const node = el('section', '', 'base-panel workspace-panel');
    node.append(el('h3', title), content);
    return node;
  }

  function grid(className, ...children) {
    const node = el('div', '', className);
    node.append(...children);
    return node;
  }

  function chip(key) {
    const node = el('span', statusName(key), 'workspace-chip');
    node.style.setProperty('--series', colors[key]);
    return node;
  }

  function legend(entries) {
    const list = el('ul', '', 'workspace-legend');
    entries.forEach(([label, color, value]) => {
      const item = el('li');
      const dot = el('span');
      dot.style.background = color;
      item.append(dot, el('span', label));
      if (value !== undefined) item.append(el('strong', number(value)));
      list.append(item);
    });
    return list;
  }

  const statusLegend = () => states.map((state) => [statusName(state), colors[state]]);
  const workloadLegend = () => [
    [translate('Điểm công việc', 'Task points'), 'var(--chart-1)'],
    [translate('Năng lực tối thiểu', 'Minimum capacity'), 'var(--chart-3)'],
    [translate('Năng lực mục tiêu', 'Target capacity'), 'var(--chart-5)'],
  ];

  function bars(rows, series, stacked = false) {
    const list = el('ul', '', 'workspace-bars');
    const max = Math.max(1, ...rows.map(([, values]) => stacked ? sum(values) : Math.max(...values)));
    rows.forEach(([label, values]) => {
      const line = el('li');
      const tracks = el('div', '', 'workspace-tracks' + (stacked ? ' is-stacked' : ''));
      const detail = values.map((value, index) => series[index][0] + ' ' + number(value)).join(' · ');
      tracks.title = detail;
      tracks.setAttribute('role', 'img');
      tracks.setAttribute('aria-label', detail);
      values.forEach((value, index) => {
        const fill = el('span');
        fill.style.width = value / max * 100 + '%';
        fill.style.background = series[index][1];
        tracks.append(fill);
      });
      line.append(el('span', label), tracks, el('strong', number(stacked ? sum(values) : values[0])));
      list.append(line);
    });
    return grid('workspace-chart', legend(series), rows.length ? list : empty());
  }

  function donut(entries) {
    const total = sum(entries.map(([, , value]) => value));
    let start = 0;
    const stops = entries.filter(([, , value]) => value > 0).map(([, color, value]) => {
      const end = start + value / total * 100;
      const stop = color + ' ' + start + '% ' + end + '%';
      start = end;
      return stop;
    });
    const ring = el('div', '', 'workspace-donut');
    if (stops.length) ring.style.background = 'conic-gradient(' + stops.join(', ') + ')';
    ring.append(el('strong', number(total)));
    ring.setAttribute('aria-hidden', 'true');
    return grid('workspace-ring-layout', ring, legend(entries));
  }

  function metric(label, value, target) {
    const node = el('div', '', 'base-panel workspace-metric');
    const hasTarget = target !== undefined;
    node.append(el('span', label), el('strong', hasTarget ? number(Math.round(value / Math.max(target, 1) * 100)) + '%' : number(value)));
    if (hasTarget) {
      const bar = el('progress');
      bar.max = Math.max(target, 1);
      bar.value = value;
      bar.setAttribute('aria-label', label);
      node.append(bar, el('small', number(value) + ' / ' + number(target)));
    }
    return node;
  }

  function empty() {
    return el('p', translate('Không có bản ghi phù hợp.', 'No matching records.'), 'base-muted workspace-empty');
  }

  function formatDate(offset) {
    return new Intl.DateTimeFormat(document.documentElement.lang, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(sprintStart + offset * day);
  }

  function table(headers, rows) {
    if (!rows.length) return empty();
    const wrapper = el('div', '', 'base-table-scroll workspace-table');
    wrapper.tabIndex = 0;
    wrapper.setAttribute('role', 'region');
    wrapper.setAttribute('aria-label', headers[0]);
    const tbl = el('table', '', 'base-table');
    const heading = tbl.createTHead().insertRow();
    headers.forEach((label) => {
      const th = el('th', label);
      th.scope = 'col';
      heading.append(th);
    });
    const body = tbl.createTBody();
    rows.forEach((row) => {
      const tr = body.insertRow();
      row.forEach((value) => {
        const cell = tr.insertCell();
        cell.append(value instanceof Node ? value : String(value ?? ''));
      });
    });
    wrapper.append(tbl);
    return wrapper;
  }

  function group(label, count, content, open = true) {
    const details = el('details', '', 'workspace-group');
    const summary = el('summary', label);
    summary.append(el('span', number(count), 'workspace-group-count'));
    details.open = open;
    details.append(summary, content);
    return details;
  }

  function sectionControls(choices, selected, onChange) {
    const toolbar = el('div', '', 'workspace-switch');
    choices.forEach(([key, label]) => {
      const button = el('button', label);
      button.type = 'button';
      button.setAttribute('aria-pressed', String(selected === key));
      button.addEventListener('click', () => {
        toolbar.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
        button.setAttribute('aria-pressed', 'true');
        onChange(key);
      });
      toolbar.append(button);
    });
    return toolbar;
  }

  function filterControl(label, choices, onChange, selected = '') {
    const field = el('label', label, 'workspace-field');
    const select = el('select');
    select.setAttribute('aria-label', label);
    select.append(...choices.map(([key, title]) => new Option(title, key)));
    select.value = selected;
    select.addEventListener('change', () => onChange(select.value));
    field.append(select);
    return field;
  }

  function timeline(rows, start, end, step) {
    if (!rows.length) return empty();
    const outer = el('div', '', 'workspace-timeline-scroll');
    outer.tabIndex = 0;
    outer.setAttribute('role', 'region');
    outer.setAttribute('aria-label', translate('Biểu đồ thời gian', 'Timeline'));
    const chart = el('div', '', 'workspace-timeline');
    const axis = el('div', '', 'workspace-axis');
    const span = end - start;
    for (let index = start; index < end; index += step) {
      const tick = el('span', formatDate(index));
      tick.style.left = (index - start) / span * 100 + '%';
      axis.append(tick);
    }
    chart.append(grid('workspace-timeline-row', el('span'), axis));
    rows.forEach(({ title, start: from, end: until, status, progress }) => {
      const track = el('div', '', 'workspace-timeline-track');
      const bar = el('span');
      bar.title = title + ' · ' + formatDate(from) + ' – ' + formatDate(until) + ' · ' + statusName(status);
      bar.setAttribute('role', 'img');
      bar.setAttribute('aria-label', bar.title);
      bar.style.left = (from - start) / span * 100 + '%';
      bar.style.width = (until - from + 1) / span * 100 + '%';
      bar.style.background = colors[status];
      track.append(bar);
      const label = el('span', title);
      if (progress !== undefined) label.append(el('small', number(progress) + '%', 'workspace-timeline-percent'));
      chart.append(grid('workspace-timeline-row', label, track));
    });
    outer.append(chart);
    return outer;
  }

  function storyGroups(rows) {
    return groupBy(rows, (row) => row.epic.id + '/' + row.story);
  }

  function storyStatus(rows) {
    if (!rows.length) return 'new';
    if (rows.every((row) => row.status === 'done')) return 'done';
    if (rows.every((row) => row.status === 'new')) return 'new';
    if (rows.every((row) => row.status === 'done' || row.status === 'ready')) return 'ready';
    return 'ongoing';
  }

  function overview(_params, filters) {
    const workspace = el('div');
    const content = el('div');
    function render(division) {
      const rows = active.filter((row) => !division || row.epic.division === division);
      const storiesInSprint = storyGroups(rows);
      const done = rows.filter((row) => row.status === 'done');
      const byOwner = groupBy(rows, (row) => row.owner);
      const bugs = rows.filter((row) => row.bug);
      const storiesFor = (key) => storiesInSprint.filter(([, records]) => records[0].epic.division === key);
      const storyProgress = (entries) => entries.filter(([, records]) => ['ready', 'done'].includes(storyStatus(records))).length;
      const total = pointTotal(rows);
      const workLegend = workloadLegend();
      const ranking = el('ol', '', 'workspace-ranking');
      byOwner.map(([owner, records]) => [owner, pointTotal(records.filter((row) => row.status === 'done'))])
        .sort((a, b) => b[1] - a[1]).slice(0, 5).forEach(([owner, score]) => {
          const row = el('li');
          row.append(el('span', memberName(owner)), el('strong', number(score)));
          ranking.append(row);
        });
      const actions = el('ul', '', 'workspace-actions');
      [
        [translate('Việc P1 chưa đóng', 'Open P1 tasks'), rows.filter((row) => openTask(row) && row.priority === 'P1').length, { status: 'open', priority: 'P1' }],
        [translate('Bug đang mở', 'Open bugs'), bugs.filter(openTask).length, { view: 'bugs', status: 'open' }],
        [translate('Việc sẵn sàng demo', 'Tasks ready for demo'), rows.filter((row) => row.status === 'ready').length, { status: 'ready' }],
      ].forEach(([label, count, options]) => {
        const item = el('li');
        const link = el('a', label);
        link.href = '#tasks?' + new URLSearchParams(division ? { ...options, team: division } : options);
        link.append(el('strong', number(count)));
        item.append(link);
        actions.append(item);
      });
      const countSeries = [[translate('Số bug', 'Bugs'), 'var(--chart-2)']];
      const pointSeries = [[translate('Điểm', 'Points'), 'var(--chart-1)']];
      const storyDonut = (entries) => donut(states.map((state) => [
        statusName(state), colors[state], entries.filter(([, items]) => storyStatus(items) === state).length,
      ]));
      content.replaceChildren(
        panel(translate('Cần theo dõi trong sprint', 'Sprint follow-up'), actions),
        grid('workspace-kpis',
          metric('User stories', storiesInSprint.length),
          metric(translate('User story phát triển', 'Development stories'), storyProgress(storiesFor('development')), storiesFor('development').length || undefined),
          metric(translate('User story sản phẩm', 'Product stories'), storyProgress(storiesFor('product')), storiesFor('product').length || undefined),
          metric(translate('Công việc hoàn thành', 'Tasks completed'), done.length, rows.length),
          metric(translate('Tổng điểm', 'Total points'), total),
          metric(translate('Điểm hoàn thành', 'Points completed'), pointTotal(done))),
        grid('workspace-grid workspace-three',
          panel(translate('Xếp hạng theo điểm hoàn thành', 'Ranking by completed points'), ranking),
          panel('Sprint Demo', grid('workspace-demo-date', el('strong', formatDate(11)), el('span', translate('Ngày demo minh họa', 'Sample demo date')))),
          panel(translate('Theo dõi bug', 'Bug tracker'), legend([
            [translate('Bug mở', 'Open bugs'), 'var(--chart-2)', bugs.filter(openTask).length],
            [translate('Bug mở lại từ 2 lần', 'Reopened at least twice'), 'var(--chart-4)', bugs.filter((row) => row.reopened >= 2).length],
            [translate('Chưa phân công', 'Unassigned'), 'var(--chart-3)', bugs.filter((row) => !row.owner).length],
          ]))),
        grid('workspace-grid',
          panel('Workload', bars(byOwner.map(([owner, records]) => [memberName(owner), [pointTotal(records), 20 + owner * 2, 28 + owner * 2]]), workLegend)),
          panel(translate('Tiến độ thành viên', 'Members progress'), bars(byOwner.map(([owner, records]) => [memberName(owner), statePoints(records)]), statusLegend(), true)),
          panel(translate('Khối lượng theo Epic', 'Epic workload'), bars(groupBy(rows, (row) => row.epic.id).map(([id, records]) => [id, [pointTotal(records)]]), pointSeries)),
          panel(translate('Tỷ trọng điểm theo thành viên', 'Share of points by member'), donut(byOwner.map(([owner, records], index) => [memberName(owner), 'var(--chart-' + (index % 5 + 1) + ')', pointTotal(records)])))),
        grid('workspace-grid workspace-three',
          panel('Bug pipeline', donut(states.map((state) => [statusName(state), colors[state], bugs.filter((row) => row.status === state).length]))),
          panel(translate('Bug theo mức ưu tiên', 'Bugs by priority'), bars(groupBy(bugs, (row) => row.priority).map(([priority, records]) => [priority, [records.length]]), countSeries)),
          panel(translate('Bug theo người phụ trách', 'Bugs by assignee'), bars(groupBy(bugs, (row) => row.owner).map(([owner, records]) => [memberName(owner), [records.length]]), countSeries)),
          panel(translate('Trạng thái user story', 'User story status'), storyDonut(storiesInSprint)),
          panel(translate('User story phát triển', 'Development story status'), storyDonut(storiesFor('development'))),
          panel(translate('User story sản phẩm', 'Product story status'), storyDonut(storiesFor('product')))),
      );
    }
    filters.append(filterControl(translate('Nhóm', 'Team'),
      [['', translate('Tất cả nhóm', 'All teams')], ...divisions.map((key) => [key, divisionName(key)])], render));
    workspace.append(content);
    render('');
    return workspace;
  }

  function goals() {
    const byEpic = groupBy(active, (row) => row.epic.id);
    const byProduct = groupBy(active, (row) => products.find((product) => row.epic.product === product.code).name);
    const pointSeries = [[translate('Điểm công việc', 'Task points'), 'var(--chart-1)']];
    const countSeries = [[translate('Số bản ghi', 'Records'), 'var(--chart-3)']];
    return grid('workspace-content',
      grid('workspace-grid',
        panel(translate('Tiến độ mục tiêu theo Epic', 'Sprint goal progress by epic'), bars(byEpic.map(([id, rows]) => [id, statePoints(rows)]), statusLegend(), true)),
        panel(translate('Điểm theo sản phẩm', 'Points by product'), bars(byProduct.map(([name, rows]) => [name, [pointTotal(rows)]]), pointSeries))),
      grid('workspace-grid workspace-three',
        panel(translate('Tỷ trọng điểm theo Epic', 'Effort by epic'), donut(byEpic.map(([id, rows], index) => [id, 'var(--chart-' + (index + 1) + ')', pointTotal(rows)]))),
        panel(translate('User story theo Epic', 'User stories by epic'), bars(byEpic.map(([id, rows]) => [id, [storyGroups(rows).length]]), countSeries)),
        panel(translate('Công việc theo Epic', 'Tasks by epic'), bars(byEpic.map(([id, rows]) => [id, [rows.length]]), countSeries))));
  }

  function taskView(params, filters) {
    const canvas = el('div', '', 'workspace-content');
    let term = '';
    const choices = [
      ['active', translate('Sprint hiện tại', 'Active sprint')], ['stories', 'User stories'], ['gantt', 'Gantt'],
      ['bugs', 'Bugs'], ['kanban', 'Kanban'], ['chronic', translate('Bug tái phát', 'Chronic bugs')], ['backlog', 'Backlog'],
    ];
    let mode = choices.some(([key]) => key === params.get('view')) ? params.get('view') : 'active';
    let status = [...states, 'open'].includes(params.get('status')) ? params.get('status') : '';
    let priority = priorities.includes(params.get('priority')) ? params.get('priority') : '';
    let team = divisions.includes(params.get('team')) ? params.get('team') : '';
    const headers = [
      translate('Công việc', 'Task'), translate('Điểm', 'Points'), translate('Phụ trách', 'Assignee'), 'ID',
      translate('Ưu tiên', 'Priority'), translate('Trạng thái', 'Status'), 'Epic', translate('Bắt đầu', 'Start'), translate('Kết thúc', 'End'),
    ];
    const taskTitle = (row) => row.bug ? translate('Sửa lỗi khi kiểm thử', 'Fix issue found in testing') : translate(...row.title);
    const taskRows = (rows) => rows.map((row) =>
      [taskTitle(row), row.points, memberName(row.owner), row.id, row.priority, chip(row.status), row.epic.id, formatDate(row.start), formatDate(row.end)]);
    function updateView() {
      const options = new URLSearchParams();
      if (mode !== 'active') options.set('view', mode);
      if (status) options.set('status', status);
      if (priority) options.set('priority', priority);
      if (team) options.set('team', team);
      history.replaceState(history.state, '', '#tasks' + (options.size ? '?' + options : ''));
      render();
    }
    function render() {
      const source = mode === 'backlog' ? tasks.filter((row) => row.epic.start >= 14) : active;
      const matches = (row) => (!priority || row.priority === priority) &&
        (!term || [row.id, row.epic.id, taskTitle(row), memberName(row.owner), translate(...row.epic.title),
          translate(...stories[row.story]), products.find((product) => product.code === row.epic.product)?.name || '']
          .some((field) => searchKey(field).includes(term)));
      const teamTasks = source.filter((row) => !team || row.epic.division === team);
      const rows = teamTasks.filter((row) => matchesStatus(status, row.status) &&
        (mode !== 'bugs' || row.bug) && (mode !== 'chronic' || row.reopened >= 2) && matches(row));
      if (mode === 'stories') {
        const storiesByEpic = groupBy(storyGroups(teamTasks)
          .filter(([, items]) => matchesStatus(status, storyStatus(items)) && items.some(matches)),
        ([, items]) => items[0].epic);
        canvas.replaceChildren(...(storiesByEpic.length ? storiesByEpic.map(([epic, entries]) =>
          group(epic.id + ' · ' + translate(...epic.title), entries.length, table(
            ['User story', translate('Công việc', 'Tasks'), translate('Điểm', 'Points'), translate('Trạng thái', 'Status')],
            entries.map(([, items]) => [translate(...stories[items[0].story]), items.length, pointTotal(items), chip(storyStatus(items))])
          ))) : [empty()]));
        return;
      }
      if (mode === 'gantt') {
        canvas.replaceChildren(timeline(rows.map((row) => ({ ...row, title: row.id + ' · ' + taskTitle(row) })), 0, 14, 3));
        return;
      }
      if (mode === 'kanban') {
        canvas.replaceChildren(grid('workspace-kanban', ...states.map((state) => {
          const cards = rows.filter((row) => row.status === state);
          const stack = el('div', '', 'workspace-kanban-stack');
          cards.forEach((row) => stack.append(grid('workspace-task-card', el('small', row.id + ' · ' + row.epic.id), el('strong', taskTitle(row)), el('span', memberName(row.owner) + ' · ' + number(row.points) + ' pt'))));
          return panel(statusName(state) + ' · ' + number(cards.length), cards.length ? stack : empty());
        })));
        return;
      }
      if (mode === 'bugs' || mode === 'chronic') {
        canvas.replaceChildren(table([...headers, translate('Số lần mở lại', 'Reopens')], taskRows(rows).map((values, index) => [...values, rows[index].reopened])));
        return;
      }
      const groups = groupBy(rows, (row) => row.epic.division);
      canvas.replaceChildren(...(groups.length ? groups.map(([division, entries]) =>
        group(divisionName(division), entries.length, grid('workspace-nested',
          ...groupBy(entries, (row) => row.epic.id).map(([id, workItems]) => {
            const storiesForEpic = storyGroups(workItems);
            const label = id + ' · ' + translate(...workItems[0].epic.title);
            const content = grid('workspace-nested', ...storiesForEpic.map(([, items]) =>
              group(translate(...stories[items[0].story]), items.length, table(headers, taskRows(items)))));
            return group(label, workItems.length, content);
          })))) : [empty()]));
    }
    const input = el('input');
    input.type = 'search';
    input.placeholder = translate('Tên, mã, sản phẩm, người phụ trách', 'Title, ID, product, or assignee');
    input.addEventListener('input', () => {
      term = searchKey(input.value.trim());
      render();
    });
    const search = el('label', translate('Tìm công việc', 'Find tasks'), 'workspace-field');
    search.append(input);
    const statusFilter = filterControl(translate('Trạng thái', 'Status'),
      [['', translate('Tất cả trạng thái', 'All statuses')], ['open', translate('Chưa đóng', 'Open')], ...states.map((state) => [state, statusName(state)])],
      (value) => { status = value; updateView(); }, status);
    const priorityFilter = filterControl(translate('Ưu tiên', 'Priority'),
      [['', translate('Tất cả mức ưu tiên', 'All priorities')], ...priorities.map((key) => [key, key])],
      (value) => { priority = value; updateView(); }, priority);
    const teamFilter = filterControl(translate('Nhóm', 'Team'),
      [['', translate('Tất cả nhóm', 'All teams')], ...divisions.map((key) => [key, divisionName(key)])],
      (value) => { team = value; updateView(); }, team);
    const options = sectionControls(choices, mode, (value) => { mode = value; updateView(); });
    render();
    filters.append(search, statusFilter, priorityFilter, teamFilter);
    return grid('workspace-content', options, canvas);

  }

  function sprintView() {
    const sprints = Array.from({ length: 6 }, (_, index) => ({
      title: 'Sprint ' + (21 + index),
      start: (index - 3) * 14,
      end: (index - 3) * 14 + 11,
      status: index < 3 ? 'done' : index === 3 ? 'ongoing' : 'new',
    }));
    const content = el('div');
    const render = (mode) => {
      content.replaceChildren(mode === 'gantt' ? timeline(sprints, -42, 42, 14) :
        table(['Sprint', translate('Phụ trách', 'Owner'), translate('Bắt đầu', 'Start'), translate('Kết thúc', 'End'), translate('Trạng thái', 'Status')],
          sprints.map((row) => [row.title, 'Product Ops', formatDate(row.start), formatDate(row.end), chip(row.status)])));
    };
    render('grid');
    return grid('workspace-content', sectionControls([['grid', translate('Bảng', 'Grid')], ['gantt', 'Gantt']], 'grid', render), content);
  }

  function productView(_params, filters) {
    const content = el('div', '', 'workspace-content');
    const render = (code) => {
      const rows = products.filter((product) => !code || product.code === code);
      const groups = groupBy(rows, (row) => translate(...row.domain));
      content.replaceChildren(...groups.map(([domain, entries]) => group(domain, entries.length, table(
        [translate('Mã', 'Code'), translate('Sản phẩm', 'Product'), translate('Phụ trách', 'Owner'), translate('Trạng thái', 'Status'),
          translate('Lĩnh vực', 'Domain'), 'Epic', translate('Mô tả', 'Description')],
        entries.map((row) => {
          const productEpics = epics.filter((epic) => epic.product === row.code);
          const productTasks = tasks.filter((task) => task.epic.product === row.code);
          return [row.code, row.name, memberName(productEpics[0].owner), chip(storyStatus(productTasks)), domain, productEpics.length, translate(...row.description)];
        })))));
    };
    render('');
    filters.append(filterControl(translate('Sản phẩm', 'Product'),
      [['', translate('Tất cả sản phẩm', 'All products')], ...products.map((row) => [row.code, row.name])], render));
    return content;
  }

  function roadmapView(_params, filters) {
    const content = el('div', '', 'workspace-content');
    let mode = 'active';
    let product = '';
    const render = () => {
      const rows = epics.filter((epic) => (!product || epic.product === product) &&
        (mode === 'timeline' || (mode === 'backlog') === (epic.start >= 14)))
        .map((epic) => {
          const records = tasks.filter((row) => row.epic === epic);
          const completed = pointTotal(records.filter((row) => row.status === 'done'));
          const progress = Math.round(completed / pointTotal(records) * 100);
          return { ...epic, title: epic.id + ' · ' + translate(...epic.title), progress, status: storyStatus(records) };
        });
      if (mode === 'timeline') {
        content.replaceChildren(timeline(rows, 0, 28, 7));
        return;
      }
      const groups = groupBy(rows, (row) => products.find(({ code }) => code === row.product).name);
      content.replaceChildren(...(groups.length ? groups.map(([name, entries]) => group(name, entries.length, table(
        ['Epic', translate('Phụ trách', 'Owner'), translate('Trạng thái', 'Status'), translate('Tiến độ điểm', 'Point progress'), translate('Bắt đầu', 'Start'), translate('Kết thúc', 'End')],
        entries.map((row) => [row.title, memberName(row.owner), chip(row.status), number(row.progress) + '%', formatDate(row.start), formatDate(row.end)])))) : [empty()]));
    };
    const controls = sectionControls([
      ['active', translate('Epic hiện tại', 'Active epics')], ['backlog', 'Epic backlog'], ['timeline', 'Epic timeline'],
    ], mode, (value) => {
      mode = value;
      render();
    });
    filters.append(filterControl(translate('Sản phẩm', 'Product'),
      [['', translate('Tất cả sản phẩm', 'All products')], ...products.map((row) => [row.code, row.name])], (value) => {
        product = value;
        render();
      }));
    render();
    return grid('workspace-content', controls, content);
  }

  const views = { overview, agents: window.renderProductAgents, tasks: taskView, goals, sprints: sprintView, products: productView, roadmap: roadmapView };
  function route() {
    const [requested, query] = location.hash.slice(1).split('?');
    const page = links.find((link) => link.hash === '#' + requested) || links[0];
    links.forEach((link) => {
      if (link === page) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    const menuBounds = navigation.getBoundingClientRect();
    const itemBounds = page.getBoundingClientRect();
    if (itemBounds.left < menuBounds.left) navigation.scrollLeft -= menuBounds.left - itemBounds.left + 8;
    if (itemBounds.right > menuBounds.right) navigation.scrollLeft += itemBounds.right - menuBounds.right + 8;
    const isImport = page.hash === '#import';
    upload.hidden = !isImport;
    view.hidden = isImport;
    demoFlag.hidden = isImport || page.hash === '#agents';
    if (!isImport) {
      const title = el('h2', page.textContent, 'workspace-title');
      title.id = 'base-view-title';
      const filters = el('div', '', 'workspace-tools');
      const content = views[page.hash.slice(1)](new URLSearchParams(query), filters);
      view.replaceChildren(filters.childElementCount ? grid('workspace-view-head', title, filters) : title, content);
    }
  }
  window.addEventListener('hashchange', () => {
    route();
    const heading = document.getElementById(upload.hidden ? 'base-view-title' : 'base-import-title');
    const offset = navigation.getBoundingClientRect().bottom;
    if (heading && heading.getBoundingClientRect().top < offset) {
      heading.scrollIntoView({ block: 'start' });
    }
  });
  document.addEventListener('langchange', route);
  route();
})();
