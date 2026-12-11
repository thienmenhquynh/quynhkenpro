(() => {
  const roles = [
    { id: 'pm', name: 'PM / PO', short: 'PM', label: ['Brief & phạm vi', 'Brief & scope'], task: ['Chốt mục tiêu, người dùng và MVP', 'Define goals, users and MVP scope'] },
    { id: 'ux', name: 'UX / UI', short: 'UX', label: ['Luồng & wireframe', 'Flows & wireframes'], task: ['Thiết kế luồng và màn hình', 'Design flows and screens'] },
    { id: 'tech', name: 'Tech Lead', short: 'TL', label: ['Bàn giao dev', 'Developer handoff'], task: ['Viết yêu cầu và tiêu chí nghiệm thu', 'Write requirements and acceptance criteria'] },
    { id: 'qa', name: 'QA', short: 'QA', label: ['Kịch bản kiểm thử', 'Test scenarios'], task: ['Rà rủi ro và kiểm thử', 'Review risks and test coverage'] },
  ];
  const t = (vi, en) => document.documentElement.lang === 'en' ? en : vi;
  const review = { ...roles[0], id: 'review', label: ['Chốt sau rà soát', 'Decision after review'] };
  const steps = [...roles, review];
  const examples = () => [
    {
      name: t('Duyệt đề xuất tính năng', 'Feature request approval'),
      brief: t('Duyệt đề xuất tính năng. PM gửi đề xuất, PO duyệt hoặc yêu cầu bổ sung. MVP có danh sách, chi tiết và lịch sử quyết định.',
        'Approve feature requests. PMs submit requests and POs approve them or ask for more context. MVP includes a list, details and a decision history.'),
    },
    {
      name: t('Nhắc hạn tin Nhà Đất 247', 'Nhadat247 listing expiry'),
      brief: t('Nhắc môi giới khi tin Nhà Đất 247 sắp hết hạn. Cho xem ngày hết hạn và gia hạn thủ công. MVP chỉ thông báo trong app, không tự gia hạn và không gửi SMS.',
        'Remind brokers when a Nhadat247 listing is about to expire. Show the expiry date and offer manual renewal. MVP uses in-app alerts only, without automatic renewal or SMS.'),
      scope: t('Cảnh báo trong app trước 3 ngày là mốc đề xuất. Đo tỷ lệ môi giới gia hạn trước khi tin hết hạn.',
        'Propose an in-app reminder three days before expiry. Measure the share of brokers who renew before expiry.'),
      screens: [
        [t('Tin sắp hết hạn', 'Expiring listings'), t('Ngày hết hạn', 'Expiry date'), t('Xem tin', 'View listing')],
        [t('Xác nhận gia hạn', 'Confirm renewal'), t('Ngày hết hạn mới', 'New expiry date'), t('Gia hạn', 'Renew')],
      ],
      rule: t('Dùng ID tin và ngày hết hạn làm khóa chống nhắc trùng. Kiểm tra quyền với chủ tin khi gia hạn.',
        'Deduplicate alerts by listing ID and expiry date. Check listing ownership when renewing.'),
      risk: t('Tin đã gia hạn sau khi thông báo được lên lịch. Cần hủy lượt nhắc cũ và cập nhật ngày hết hạn mới.',
        'A listing may be renewed after an alert is scheduled. Cancel the old alert and update the expiry date.'),
      decision: t('Giữ gia hạn thủ công và kiểm tra lại trạng thái tin trước khi gửi nhắc. PO cần xác nhận mốc 3 ngày.',
        'Keep manual renewal and recheck listing state before sending an alert. The PO needs to confirm the three-day lead time.'),
    },
    {
      name: t('Điểm danh QR NetRace', 'NetRace QR check-in'),
      brief: t('Cho tình nguyện viên NetRace quét QR để điểm danh runner khi nhận bib. MVP có màn quét và tra cứu theo số bib khi QR không đọc được. Mỗi bib chỉ điểm danh một lần.',
        'Let NetRace volunteers scan a QR code at bib pickup. MVP includes a scanner and bib-number lookup if the QR cannot be read. Each bib can be checked in once.'),
      scope: t('Ưu tiên quét QR tại quầy, tra số bib khi QR không đọc được. Đo thời gian trung vị mỗi lượt điểm danh.',
        'Prioritize QR scanning at the desk with bib lookup as a fallback. Measure median check-in time.'),
      screens: [
        [t('Quét QR runner', 'Scan runner QR'), t('Kết quả quét', 'Scan result'), t('Tra số bib', 'Find bib number')],
        [t('Xác nhận nhận bib', 'Confirm bib pickup'), t('Số bib và runner', 'Bib number and runner'), t('Điểm danh', 'Check in')],
      ],
      rule: t('Ghi điểm danh duy nhất theo sự kiện và số bib. Cả quét QR lẫn tra số bib dùng cùng một thao tác ghi.',
        'Store one check-in per event and bib number. Scans and manual lookup use the same write operation.'),
      risk: t('Hai quầy quét cùng một bib. Chỉ một quầy được ghi thành công, quầy còn lại thấy giờ đã điểm danh.',
        'Two desks scan the same bib. One write succeeds and the other desk sees the existing check-in time.'),
      decision: t('Chấp nhận tra số bib làm phương án dự phòng. Khi mất mạng, hiển thị lỗi và giữ runner để thử lại.',
        'Accept bib lookup as the fallback. On connection loss, show an error and keep the runner selected for retry.'),
    },
  ];
  const storageKey = 'qk-product-agents-v1';
  let state = { room: [], chats: {}, outputs: {}, brief: '', keyMode: false, next: 0 };
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey));
    if (Array.isArray(saved?.room) && saved.chats && saved.outputs && Number.isInteger(saved.next)) {
      state = saved;
    }
  } catch {
    // The room can run with in-memory state when browser storage is unavailable.
  }
  let apiKey = '';
  let selected = 'room';
  let conversationOpen = false;
  const drafts = {};
  let screenIndex = 0;
  let active = null;
  let status = '';
  let statusChannel = '';
  let refresh = () => {};
  const save = () => {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // Retain the current working copy in memory.
    }
  };

  function el(tag, value = '', classes = '') {
    const node = document.createElement(tag);
    node.textContent = value;
    node.className = classes;
    return node;
  }

  function button(label, callback, classes = 'btn btn-secondary') {
    const node = el('button', label, classes);
    node.type = 'button';
    node.addEventListener('click', callback);
    return node;
  }

  function avatar(role) {
    const badge = el('span', role?.short || t('BẠN', 'YOU'), 'agent-avatar');
    badge.dataset.role = role?.id || 'user';
    badge.setAttribute('aria-hidden', 'true');
    return badge;
  }

  function demo(role, message, room) {
    const feature = message.split('\n')[0].slice(0, 180);
    const preset = examples().find((item) => item.brief === feature);
    if (preset?.screens && role.id !== 'review') {
      const screens = preset.screens.map(([title, field, action]) => ({
        title, description: t('Màn hình trong luồng MVP', 'Screen in the MVP flow'), fields: [field], actions: [action],
      }));
      const drafts = {
        pm: preset.scope,
        ux: t('Từ phạm vi PM, mình đề xuất luồng ', 'Based on PM scope, I propose ') + screens.map((screen) => screen.title).join(' → ') + t('. Tech Lead kiểm tra điều kiện xác nhận.', '. Tech Lead, check the confirmation conditions.'),
        tech: preset.rule,
        qa: preset.risk,
      };
      const reply = drafts[role.id];
      return { reply, artifact: '## ' + t(...role.label) + '\n\n' + reply, screens: role.id === 'ux' ? screens : [] };
    }
    if (role.id === 'review') {
      const reply = preset?.decision || t(
        'Tiếp thu lưu ý của QA: đưa xử lý gửi trùng và mất kết nối vào nghiệm thu. Ma trận quyền cần PO xác nhận trước khi triển khai.',
        'Accept QA feedback: add duplicate submissions and connection loss to acceptance criteria. The PO must confirm the permissions matrix before implementation.'
      );
      return { reply, artifact: '## ' + t(...review.label) + '\n\n' + reply, screens: [] };
    }
    const example = t('duyệt đề xuất tính năng', 'approve feature requests');
    const isExample = feature.toLowerCase().includes(example);
    const screens = [
      {
        title: isExample ? t('Danh sách đề xuất', 'Feature requests') : t('Danh sách và tìm kiếm', 'List and search'),
        description: t('Màn hình vào luồng chính. Hiển thị trạng thái và người phụ trách.', 'Entry point to the primary flow. Show status and owner.'),
        fields: [t('Tìm kiếm', 'Search'), t('Trạng thái', 'Status'), t('Người phụ trách', 'Assignee')],
        actions: [t('Tạo mới', 'Create'), t('Xem chi tiết', 'View details')],
      },
      {
        title: isExample ? t('Duyệt đề xuất', 'Review request') : t('Chi tiết và xác nhận', 'Details and confirmation'),
        description: t('Xem nội dung, chỉnh sửa và xác nhận. Giữ dữ liệu khi lưu lỗi.', 'Review, edit and confirm. Preserve the input if saving fails.'),
        fields: [t('Tiêu đề', 'Title'), t('Mô tả', 'Description'), t('Ghi chú quyết định', 'Decision note')],
        actions: [isExample ? t('Duyệt', 'Approve') : t('Xác nhận', 'Confirm'), t('Quay lại', 'Back')],
      },
    ];
    const answers = {
      pm: [t('Mình đề xuất chốt luồng chính và tiêu chí thành công của MVP trước.', 'I suggest agreeing on the primary flow and MVP success criteria first.'),
        t('## Brief tính năng\n' + feature + '\n\n- Người dùng giả định: người tạo và người xử lý công việc.\n- MVP: tạo bản ghi, xem chi tiết, cập nhật trạng thái.\n- Chỉ số đề xuất: tỷ lệ hoàn thành luồng và thời gian xử lý.\n- Cần chốt: ai được thay đổi trạng thái và khi nào.',
          '## Feature brief\n' + feature + '\n\n- Assumed users: requesters and operators.\n- MVP: create, view and update a record.\n- Proposed metrics: flow completion and processing time.\n- To decide: who can update a status and when.')],
      ux: [t('Mình chuyển brief của PM thành hai màn hình và bổ sung các trạng thái lỗi.', 'I turned the PM brief into two screens and added error states.'),
        t('## Luồng UI\n- Vào danh sách, tìm hoặc tạo bản ghi, mở chi tiết rồi xác nhận.\n- Trạng thái rỗng: hiển thị hành động tạo mới.\n- Đang lưu: chặn gửi lặp. Khi lỗi, giữ nội dung và cho thử lại.',
          '## UI flow\n- Open the list, find or create a record, inspect its details and confirm.\n- Empty state: offer a create action.\n- While saving: prevent duplicate submits. On error, keep input and offer a retry.')],
      tech: [t('Mình dùng luồng UI để viết dữ liệu cần lưu và tiêu chí nghiệm thu.', 'I used the UI flow to draft data fields and acceptance criteria.'),
        t('## Bàn giao dev\n- Dữ liệu đề xuất: ID, tiêu đề, mô tả, trạng thái, người phụ trách và thời điểm cập nhật.\n- Tiêu chí: tạo thành công thì bản ghi xuất hiện trong danh sách. Người đủ quyền mới được đổi trạng thái.\n- Xử lý gửi lặp và cập nhật đồng thời.\n- Cần xác nhận ma trận quyền trước khi triển khai.',
          '## Developer handoff\n- Proposed data: ID, title, description, status, assignee and updated time.\n- Criteria: successful creation appears in the list. Only authorised users can change status.\n- Handle repeat submissions and concurrent edits.\n- Confirm the permissions matrix before implementation.')],
      qa: [t('Mình rà nghiệm thu và đánh dấu những ca cần PM hoặc Tech Lead xác nhận.', 'I reviewed the handoff and flagged cases for the PM or Tech Lead.'),
        t('## Kiểm thử\n- Tạo bản ghi hợp lệ và xác nhận xuất hiện trong danh sách.\n- Kiểm thử quyền xem và đổi trạng thái.\n- Mô phỏng mất kết nối khi lưu và gửi hai lần liên tiếp.\n- Duyệt lại ma trận quyền trước khi chốt phát hành.',
          '## QA scenarios\n- Create a valid record and verify it appears in the list.\n- Test visibility and permission to change status.\n- Simulate a connection failure while saving and duplicate submissions.\n- Review the permissions matrix before release sign-off.')],
    };
    const [reply, artifact] = answers[role.id];
    return room
      ? { reply, artifact, screens: role.id === 'ux' ? screens : [] }
      : { reply: t('Gợi ý mẫu cho “', 'Sample guidance for “') + feature + '”\n\n' + reply, artifact };
  }

  async function ask(role, message, mode, context, run) {
    if (!run.key) return demo(role, message, mode === 'room');
    const response = await fetch('/api/product-agent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + run.key },
      body: JSON.stringify({ role: role.id === 'review' ? 'pm' : role.id, mode: role.id === 'review' ? 'review' : mode, message, context: context.slice(0, 10000), language: t('vi', 'en') }),
      signal: run.controller.signal,
    });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(body.error || 'provider');
    return body;
  }

  const documentContext = () => roles.filter((role) => state.outputs[role.id]).map((role) =>
    role.name + '\n' + state.outputs[role.id].artifact.slice(0, 2300)).join('\n\n');
  // Runs saved before the review step keep their original completion state.
  const roomSteps = () => state.reviewEnabled || !state.brief ? steps : roles;
  const completed = () => roomSteps().every((role) => Boolean(state.outputs[role.id]));

  function messageList(channel) {
    if (channel === 'room') return state.room;
    return state.chats[channel] ||= [];
  }

  function publish(list, message) {
    list.push({ ...message, time: Date.now() });
    if (list.length > 50) list.shift();
    save();
  }

  function download(text, suffix) {
    const url = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'product-agent-' + suffix + '.md';
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function updateStatus(error) {
    const errors = {
      key: t('API key không hợp lệ hoặc không có quyền dùng model.', 'The API key is invalid or cannot use this model.'),
      limit: t('OpenAI báo đã chạm hạn mức. Kiểm tra quota rồi thử tiếp.', 'OpenAI reported a limit. Check your quota and retry.'),
      timeout: t('Agent phản hồi quá lâu. Hãy thử lại.', 'The agent timed out. Try again.'),
      response: t('Agent chưa trả đủ đầu ra. Hãy chạy lại lượt này.', 'The agent returned an incomplete draft. Retry this turn.'),
    };
    status = error.name === 'AbortError' ? t('Đã dừng lượt đang chạy.', 'The current run was stopped.')
      : errors[error.message] || t('Chưa nhận được phản hồi. Hãy thử lại.', 'No response received. Try again.');
  }

  async function runRoom() {
    if (active || !state.brief || completed()) return;
    if (state.keyMode && !apiKey) {
      statusChannel = 'room';
      status = t('Nhập lại API key để tiếp tục vòng AI.', 'Enter your API key again to resume the AI run.');
      refresh();
      return;
    }
    const run = { key: state.keyMode ? apiKey : '', controller: new AbortController(), channel: 'room', workflow: true, role: roomSteps()[state.next]?.id };
    active = run;
    statusChannel = 'room';
    let successful = false;
    let stopped = false;
    try {
      for (; state.next < roomSteps().length;) {
        if (run.controller.signal.aborted) throw new DOMException('Stopped', 'AbortError');
        const role = roomSteps()[state.next];
        run.role = role.id;
        status = role.name + t(' đang soạn bản nháp…', ' is drafting…');
        refresh();
        if (!run.key && run.channel === 'room') await new Promise((resolve, reject) => {
          const signal = run.controller.signal;
          const cancel = () => { clearTimeout(timer); reject(new DOMException('Stopped', 'AbortError')); };
          const timer = setTimeout(() => {
            signal.removeEventListener('abort', cancel);
            resolve();
          }, 950);
          signal.addEventListener('abort', cancel, { once: true });
        });
        const result = await ask(role, state.brief, 'room', documentContext(), run);
        if (run.controller.signal.aborted) throw new DOMException('Stopped', 'AbortError');
        state.outputs[role.id] = { artifact: result.artifact, screens: result.screens || [] };
        state.next += 1;
        publish(state.room, { role: role.id, text: result.reply, target: roomSteps()[state.next]?.name || t('Bạn', 'You') });
      }
      successful = completed();
    } catch (error) {
      stopped = error.name === 'AbortError';
      updateStatus(error);
    } finally {
      active = null;
      if (successful && !stopped) status = t('Bản nháp đã sẵn sàng để bạn duyệt.', 'The draft is ready for your review.');
      refresh();
    }
  }

  async function direct(role, message, list, channel) {
    const run = { key: apiKey, controller: new AbortController(), channel, role: role.id };
    active = run;
    statusChannel = channel;
    status = role.name + t(' đang trả lời…', ' is responding…');
    refresh();
    try {
      const context = [
        state.brief && ('Brief: ' + state.brief),
        documentContext().slice(0, 5000),
        list.slice(-5, -1).map((item) => item.role + ': ' + item.text).join('\n').slice(-1800),
      ].filter(Boolean).join('\n\n');
      const result = await ask(role, message, 'direct', context, run);
      if (run.controller.signal.aborted) throw new DOMException('Stopped', 'AbortError');
      publish(list, { role: role.id, text: [result.reply, result.artifact].filter(Boolean).join('\n\n'),
        artifact: result.artifact || '', target: channel === 'room' ? t('Bạn', 'You') : '' });
      status = '';
    } catch (error) {
      updateStatus(error);
    } finally {
      active = null;
      refresh();
    }
  }

  window.renderProductAgents = () => {
    const shell = el('div', '', 'agents-workspace');
    const sidebar = el('aside', '', 'agent-sidebar');
    const tabs = el('div', '', 'agent-channels');
    const back = button('←', () => {
      conversationOpen = false;
      refresh();
      tabs.querySelector('[aria-pressed="true"]')?.focus();
    }, 'btn btn-secondary agent-back');
    back.setAttribute('aria-label', t('Danh sách chat', 'Chat list'));
    const stages = el('ol', '', 'agent-stages');
    const transcript = el('div', '', 'agent-transcript');
    transcript.setAttribute('role', 'log');
    transcript.setAttribute('aria-label', t('Tin nhắn', 'Messages'));
    transcript.tabIndex = 0;
    const context = el('div', '', 'agent-thread-heading');
    function headerIcon(title, icon, onClick) {
      const trigger = button('', onClick, 'btn btn-secondary agent-header-icon');
      trigger.title = title;
      trigger.setAttribute('aria-label', title);
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('aria-hidden', 'true');
      const use = document.createElementNS(svg.namespaceURI, 'use');
      use.setAttribute('href', '#' + icon);
      svg.append(use);
      trigger.append(svg);
      return trigger;
    }

    const settingsDialog = el('dialog', '', 'agent-handoff agent-settings');
    const settingsTitle = el('h3', t('Cài đặt AI', 'AI settings'));
    settingsTitle.id = 'agent-settings-title';
    settingsDialog.setAttribute('aria-labelledby', settingsTitle.id);
    const settingsTrigger = headerIcon(settingsTitle.textContent, 'i-agent-settings', () => settingsDialog.showModal());
    settingsTrigger.setAttribute('aria-haspopup', 'dialog');
    const settingsHeader = el('header', '', 'agent-handoff-header');
    settingsHeader.append(settingsTitle, button(t('Đóng', 'Close'), () => settingsDialog.close()));
    settingsDialog.append(settingsHeader);
    settingsDialog.addEventListener('close', () => settingsTrigger.focus({ preventScroll: true }));
    const connector = el('div', '', 'agent-connector');
    const mode = el('p', '', 'agent-ai-mode');
    const key = el('input');
    key.type = 'password';
    key.autocomplete = 'off';
    key.autocapitalize = 'off';
    key.spellcheck = false;
    key.placeholder = 'sk-…';
    key.value = apiKey;
    key.setAttribute('aria-label', 'OpenAI API key');
    key.addEventListener('input', () => { apiKey = key.value.trim(); updateMode(); });
    const clearKey = button(t('Xóa key', 'Clear key'), () => {
      key.value = '';
      apiKey = '';
      updateMode();
    });
    const updateMode = () => {
      mode.textContent = apiKey ? t('OpenAI · đã nhập API key', 'OpenAI · API key entered') : t('Đang dùng chế độ mẫu', 'Sample mode');
      settingsTrigger.dataset.keyEntered = String(Boolean(apiKey));
      clearKey.disabled = !apiKey;
    };
    updateMode();
    const disclosure = el('p', t(
      'Dùng API key của bạn để gửi brief và ngữ cảnh tới OpenAI qua máy chủ của Base. Key chỉ dùng trong phiên trang này. Nếu để trống, Base dùng nội dung mẫu.',
      'Use your API key to send the brief and context to OpenAI through the Base server. The key is held only for this page session. Leave blank for sample responses.'
    ), 'base-muted');
    const credentials = el('div', '', 'agent-credentials');
    const keyLabel = el('label', 'OpenAI API key', 'workspace-field');
    keyLabel.append(key);
    credentials.replaceChildren(keyLabel, clearKey);
    connector.append(mode, disclosure, credentials);
    settingsDialog.append(connector);
    const handoff = el('aside', '', 'agent-chat-detail');
    handoff.id = 'agent-chat-detail';
    handoff.hidden = true;
    const detailTitle = el('h3', t('Chi tiết chat', 'Chat details'));
    detailTitle.id = 'agent-handoff-title';
    handoff.setAttribute('aria-labelledby', detailTitle.id);
    const showHandoff = headerIcon(detailTitle.textContent, 'i-agent-info', () => toggleDetails(handoff.hidden));
    showHandoff.setAttribute('aria-controls', handoff.id);
    showHandoff.setAttribute('aria-expanded', 'false');
    const closeDetail = headerIcon(t('Quay lại chat', 'Back to chat'), 'i-x', () => toggleDetails(false));
    closeDetail.classList.add('agent-detail-close');
    const detailBackIcon = el('span', '←', 'agent-detail-back');
    detailBackIcon.setAttribute('aria-hidden', 'true');
    closeDetail.append(detailBackIcon);
    const detailHeader = el('header', '', 'agent-handoff-header');
    detailHeader.append(detailTitle, closeDetail);
    const detailTabs = el('div', '', 'agent-detail-tabs');
    detailTabs.setAttribute('role', 'tablist');
    detailTabs.setAttribute('aria-label', detailTitle.textContent);

    const detailSections = [
      ['info', t('Thông tin', 'Info')],
      ['documents', t('Tài liệu', 'Documents')],
      ['wireframes', 'Wireframe'],
    ].map(([id, label], index) => {
      const tab = button(label, () => selectDetailTab(index), 'agent-detail-tab');
      tab.id = 'agent-detail-tab-' + id;
      tab.setAttribute('role', 'tab');
      const panel = el('div', '', 'agent-details-scroll');
      panel.id = 'agent-detail-panel-' + id;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panel.tabIndex = 0;
      tab.setAttribute('aria-controls', panel.id);
      return { tab, panel };
    });
    function selectDetailTab(index, focus = false) {
      detailSections.forEach(({ tab, panel }, position) => {
        const current = position === index;
        tab.setAttribute('aria-selected', String(current));
        tab.tabIndex = current ? 0 : -1;
        panel.hidden = !current;
        if (current && panel.dataset.resetScroll) {
          panel.scrollTop = 0;
          delete panel.dataset.resetScroll;
        }
      });
      if (focus) detailSections[index].tab.focus({ preventScroll: true });
    }
    detailTabs.append(...detailSections.map(({ tab }) => tab));
    detailTabs.addEventListener('keydown', (event) => {
      const index = detailSections.findIndex(({ tab }) => tab === event.target);
      if (index < 0) return;
      const size = detailSections.length;
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % size;
      else if (event.key === 'ArrowLeft') next = (index + size - 1) % size;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = size - 1;
      else return;
      event.preventDefault();
      selectDetailTab(next, true);
    });

    const [infoSection, documentSection, wireframeSection] = detailSections.map(({ panel }) => panel);
    const chatInfo = el('div', '', 'agent-chat-info');
    const progressPanel = el('details', '', 'agent-detail-progress');
    progressPanel.open = true;
    const progressTitle = el('summary');
    progressPanel.append(progressTitle, stages);
    infoSection.append(chatInfo, progressPanel);
    const outcomes = el('div', '', 'agent-outcomes');
    const chatDocuments = el('div', '', 'agent-chat-documents');
    documentSection.append(outcomes, chatDocuments);
    handoff.append(detailHeader, detailTabs, ...detailSections.map(({ panel }) => panel));
    selectDetailTab(0);
    let beforeDetails;
    function toggleDetails(open) {
      const position = transcript.clientHeight ? { top: transcript.scrollTop, latest: nearLatest() } : beforeDetails;
      if (open) {
        beforeDetails = position;
        conversationOpen = true;
        shell.dataset.conversationOpen = 'true';
      }
      handoff.hidden = !open;
      shell.dataset.detailsOpen = String(open);
      showHandoff.setAttribute('aria-expanded', String(open));
      if (transcript.clientHeight && position) {
        fitComposer();
        transcript.scrollTop = position.latest ? transcript.scrollHeight : position.top;
        latest.hidden = nearLatest();
      }
      if (open) closeDetail.focus({ preventScroll: true });
      else showHandoff.focus({ preventScroll: true });
    }
    shell.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || handoff.hidden || settingsDialog.open) return;
      event.preventDefault();
      toggleDetails(false);
    });
    let renderedChannel = '';
    const scrollPositions = {};
    let pinToLatest = false;
    const nearLatest = () => transcript.scrollHeight - transcript.clientHeight - transcript.scrollTop < 32;
    const latest = button(t('Tin nhắn mới nhất ↓', 'Latest messages ↓'), () => {
      transcript.scrollTop = transcript.scrollHeight;
      transcript.focus({ preventScroll: true });
    }, 'btn btn-secondary agent-latest');
    transcript.addEventListener('scroll', () => { latest.hidden = nearLatest(); });
    const timeline = el('div', '', 'agent-timeline');
    timeline.append(transcript, latest);
    const form = el('form', '', 'agent-compose');
    const input = el('textarea');
    input.rows = 1;
    input.maxLength = 3000;
    input.required = true;
    input.value = drafts[selected] || '';
    function fitComposer() {
      input.style.blockSize = 'auto';
      input.style.blockSize = Math.min(input.scrollHeight + 2, 96) + 'px';
    }
    input.addEventListener('input', () => {
      fitComposer();
      drafts[selected] = input.value;
      if (selected === 'room') mentions.open = input.value === '@';
    });
    const formActions = el('div', '', 'agent-compose-actions');
    const notice = el('span', '', 'base-muted');
    notice.setAttribute('role', 'status');
    const send = el('button', '', 'btn btn-primary');
    send.type = 'submit';
    send.textContent = t('Gửi', 'Send');
    const runRound = el('button', t('Chạy vòng trao đổi', 'Start discussion'), 'btn btn-secondary');
    runRound.type = 'submit';
    const sample = el('div', '', 'agent-examples');
    const exampleButtons = el('div', '', 'agent-example-buttons');
    sample.append(el('strong', t('Thử với đề bài mẫu', 'Try an example')), exampleButtons);
    examples().forEach((example) => {
      exampleButtons.append(button(example.name, () => {
        input.value = example.brief;
        drafts.room = input.value;
        fitComposer();
        input.focus();
      }));
    });
    const stop = button(t('Dừng', 'Stop'), () => active?.controller.abort());
    const resume = button(t('Tiếp tục vòng', 'Resume round'), () => { void runRoom(); });
    const tools = el('div', '', 'agent-compose-tools');
    const mentions = el('details', '', 'agent-mentions');
    mentions.append(el('summary', '@'));
    mentions.firstChild.setAttribute('aria-label', t('Gọi một agent', 'Mention an agent'));
    const choices = el('div', '', 'agent-mention-menu');
    roles.forEach((role) => {
      choices.append(button(role.name, () => {
        const question = input.value.trim().replace(/^@(?:pm|ux|tech|qa)?(?:\s+|$)/i, '');
        input.value = ('@' + role.id + ' ' + question).slice(0, input.maxLength);
        drafts.room = input.value;
        mentions.open = false;
        fitComposer();
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }));
    });
    mentions.append(choices);
    const presets = el('details', '', 'agent-presets');
    presets.append(el('summary', t('Đề bài mẫu', 'Example briefs')), sample);
    exampleButtons.addEventListener('click', () => { presets.open = false; });
    tools.append(mentions, presets, runRound, resume, stop);
    const composeRow = el('div', '', 'agent-compose-row');
    composeRow.append(input, send);
    formActions.append(tools, notice);
    form.append(composeRow, formActions);
    input.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' || event.shiftKey || event.isComposing || event.keyCode === 229) return;
      event.preventDefault();
      if (!active) form.requestSubmit(send);
    });

    const channels = [{ id: 'room', name: t('Phòng Agent', 'Agent room'), short: t('NHÓM', 'TEAM'), task: [t('PM/PO, UX/UI, Tech Lead và QA', 'PM/PO, UX/UI, Tech Lead and QA')] }, ...roles];
    channels.forEach((channel) => {
      const tab = button('', () => {
        selected = channel.id;
        conversationOpen = true;
        input.value = drafts[selected] || '';
        mentions.open = presets.open = false;
        refresh();
        context.querySelector('h3')?.focus({ preventScroll: true });
        const bounds = shell.getBoundingClientRect();
        const navBottom = document.querySelector('#nav')?.getBoundingClientRect().bottom || 0;
        if (bounds.bottom > window.innerHeight || bounds.top < navBottom) shell.scrollIntoView({ block: 'start' });
      }, 'agent-channel');
      tab.dataset.channel = channel.id;
      tab.setAttribute('aria-label', channel.name);
      const label = el('span', '', 'agent-channel-label');
      label.append(el('strong', channel.name), el('small', '', 'agent-channel-preview'));
      tab.append(avatar(channel), label);
      tabs.append(tab);
    });
    tabs.setAttribute('role', 'group');
    tabs.setAttribute('aria-label', t('Kênh trao đổi', 'Conversation channels'));
    sidebar.append(el('h3', t('Đoạn chat', 'Chats')), tabs);

    function renderReply(text) {
      const body = el('div');
      let list;
      for (const line of text.split('\n')) {
        const bullet = /^[-*] (.+)$/.exec(line);
        if (bullet) {
          if (!list) {
            list = el('ul');
            body.append(list);
          }
          list.append(el('li', bullet[1]));
          continue;
        }
        list = null;
        if (!line.trim()) continue;
        const heading = /^#{1,6} (.+)$/.exec(line);
        body.append(heading ? el('strong', heading[1], 'agent-message-heading') : el('p', line));
      }
      return body;
    }

    function renderMessage(message) {
      const role = steps.find((item) => item.id === message.role);
      const entry = el('article', '', 'agent-message');
      entry.dataset.author = message.role;
      const detail = el('div', '', 'agent-bubble');
      const byline = el('div', '', 'agent-byline');
      byline.append(el('strong', role?.name || t('Bạn', 'You')));
      if (message.role === 'review') byline.append(el('span', t('Phản hồi QA', 'QA follow-up')));
      if (message.target) byline.append(el('span', '→ ' + message.target));
      detail.append(byline, role ? renderReply(message.text) : el('p', message.text));
      if (message.time) {
        const date = new Date(message.time);
        const time = el('time', date.toLocaleTimeString(t('vi-VN', 'en'), { hour: '2-digit', minute: '2-digit' }));
        time.dateTime = date.toISOString();
        detail.append(time);
      }
      entry.append(avatar(role), detail);
      return entry;
    }

    function wireframe(screens) {
      const section = el('section', '', 'agent-wireframes');
      const picker = el('div', '', 'agent-screen-picker');
      const screen = screens[Math.min(screenIndex, screens.length - 1)];
      screens.forEach((item, index) => {
        const choice = button(item.title, () => {
          screenIndex = index;
          renderWireframes(true);
          wireframeSection.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
        }, 'agent-screen-option');
        choice.setAttribute('aria-pressed', String(item === screen));
        picker.append(choice);
      });
      const mock = el('div', '', 'agent-wireframe');
      mock.append(el('strong', screen.title), el('p', screen.description));
      screen.fields.forEach((field) => mock.append(el('div', field, 'agent-wire-field')));
      const actions = el('div', '', 'agent-wire-actions');
      screen.actions.forEach((action) => actions.append(el('span', action)));
      mock.append(actions);
      section.append(picker, mock);
      return section;
    }

    let renderedWireframes = '';
    function renderWireframes(room) {
      const screens = room ? state.outputs.ux?.screens : null;
      const version = JSON.stringify([room, screens, screenIndex]);
      if (version === renderedWireframes) return;
      renderedWireframes = version;
      wireframeSection.replaceChildren(screens?.length ? wireframe(screens) : el('p', room
        ? t('Chưa có wireframe. Chạy vòng trao đổi để UX/UI tạo màn hình mẫu.', 'No wireframes yet. Start a discussion to generate previews.')
        : t('Bạn có thể xem wireframe do UX/UI tạo trong Phòng Agent.', 'Open the Agent room to view wireframes generated by UX/UI.'),
      'base-muted agent-detail-empty'));
    }

    let detailsVersion = '';
    let documentsChannel = '';
    function renderChatDetails(channel, messages) {
      const documents = messages.filter((item) => item.artifact);
      const last = messages.at(-1)?.time;
      const version = JSON.stringify([channel.id, messages.length, last, documents]);
      if (version === detailsVersion) return;
      detailsVersion = version;
      const openDocuments = documentsChannel === channel.id
        ? new Set([...chatDocuments.querySelectorAll('details[open]')].map((item) => item.dataset.document))
        : new Set();
      documentsChannel = channel.id;
      const meta = el('p', String(messages.length) + t(' tin nhắn', ' messages'), 'base-muted');
      if (last) meta.append(' · ' + new Date(last).toLocaleString(t('vi-VN', 'en'), { dateStyle: 'medium', timeStyle: 'short' }));
      chatInfo.replaceChildren(avatar(channel), el('div'));
      chatInfo.lastChild.append(el('strong', channel.name), el('p', t(...channel.task)), meta);
      const list = el('div', '', 'agent-artifacts');
      chatDocuments.replaceChildren(el('h4', t('Tài liệu trong chat', 'Chat documents')), list);
      if (!documents.length) list.append(el('p', t('Chưa có tài liệu trong cuộc trò chuyện này.', 'This conversation has no documents yet.'), 'base-muted'));
      documents.forEach((message, index) => {
        const author = roles.find((role) => role.id === message.role);
        const title = /^#{1,6} (.+)/m.exec(message.artifact)?.[1] || t('Tài liệu', 'Document') + ' ' + (index + 1);
        const item = el('details');
        item.dataset.document = String(message.time || index) + '-' + message.role;
        item.open = openDocuments.has(item.dataset.document);
        item.append(el('summary', [title, author?.name].filter(Boolean).join(' · ')), el('pre', message.artifact),
          button(t('Tải tài liệu (.md)', 'Download document (.md)'), () => download(message.artifact, 'chat-' + (index + 1))));
        list.append(item);
      });
    }

    let renderedArtifacts = '';
    function renderOutcomes() {
      const signature = JSON.stringify([state.brief, state.keyMode, state.outputs]);
      if (signature === renderedArtifacts) return;
      renderedArtifacts = signature;
      const openArtifacts = new Set([...outcomes.querySelectorAll('details[open]')].map((item) => item.dataset.role));
      outcomes.replaceChildren(el('h3', t('Đầu ra tính năng', 'Feature outputs')));
      if (!state.brief) {
        outcomes.append(el('p', t('Gửi brief trong phòng để có tài liệu và wireframe.', 'Send a brief in the room to get documents and wireframes.'), 'base-muted'));
        return;
      }
      outcomes.append(el('p', state.keyMode ? t('Bản nháp AI · Cần duyệt', 'AI draft · Review required') : t('Bản nháp minh họa', 'Sample draft'), 'base-muted'));
      const details = el('div', '', 'agent-artifacts');
      roomSteps().forEach((role) => {
        const output = state.outputs[role.id];
        if (!output) return;
        const artifact = el('details');
        artifact.dataset.role = role.id;
        artifact.open = openArtifacts.has(role.id);
        artifact.append(el('summary', t(...role.label)), el('pre', output.artifact));
        details.append(artifact);
      });
      outcomes.append(details);
      if (completed()) {
        outcomes.insertBefore(button(t('Tải bàn giao (.md)', 'Download handoff (.md)'), () => {
          const title = state.keyMode ? t('Bản nháp AI', 'AI draft') : t('Bản nháp minh họa', 'Sample draft');
          const sections = roomSteps().map((role) => '## ' + t(...role.label) + '\n\n' + state.outputs[role.id].artifact);
          const screens = state.outputs.ux.screens.map((screen) => [
            '### ' + screen.title,
            screen.description,
            '- ' + t('Trường', 'Fields') + ' · ' + screen.fields.join(', '),
            '- ' + t('Hành động', 'Actions') + ' · ' + screen.actions.join(', '),
          ].join('\n'));
          if (screens.length) sections.push('## ' + t('Màn hình', 'Screens') + '\n\n' + screens.join('\n\n'));
          download('# ' + title + '\n\n' + state.brief + '\n\n' + sections.join('\n\n'), 'handoff');
        }), details);
      }
    }

    refresh = () => {
      const room = selected === 'room';
      const channel = channels.find((item) => item.id === selected);
      shell.dataset.conversationOpen = String(conversationOpen);
      for (const tab of tabs.children) {
        const item = channels.find(({ id }) => id === tab.dataset.channel);
        const messages = item.id === 'room' ? state.room : state.chats[item.id];
        tab.setAttribute('aria-pressed', String(item.id === selected));
        tab.querySelector('small').textContent = messages?.at(-1)?.text || t(...item.task);
      }
      const switched = renderedChannel !== selected;
      if (switched) {
        detailSections.forEach(({ panel }) => { panel.dataset.resetScroll = 'true'; });
        selectDetailTab(0);
        progressPanel.open = true;
        if (renderedChannel) scrollPositions[renderedChannel] = transcript.scrollTop;
        const name = el('h3', channel.name);
        name.tabIndex = -1;
        const heading = el('div', '', 'agent-heading-label');
        heading.append(name, el('p', t(...channel.task), 'base-muted'));
        context.replaceChildren(back, avatar(channel), heading, showHandoff, settingsTrigger);
        renderedChannel = selected;
      }
      const follow = pinToLatest || (!switched && transcript.clientHeight > 0 && nearLatest());
      const top = switched ? scrollPositions[selected] : transcript.scrollTop;
      const messages = messageList(selected);
      transcript.replaceChildren(...messages.map(renderMessage));
      if (!messages.length) transcript.append(el('p', room ? t('Gõ @ để hỏi một agent hoặc chọn Chạy vòng trao đổi để gửi brief cho cả nhóm.', 'Type @ to ask one agent or choose Start discussion to send a brief to the team.')
        : t('Hỏi riêng agent này về một quyết định hoặc đầu ra cần làm rõ.', 'Ask this agent directly about a decision or an output.'), 'agent-empty base-muted'));
      if (active?.channel === selected) {
        const speaker = steps.find((role) => role.id === active.role);
        const pending = renderMessage({ role: speaker.id, text: t('Đang xử lý…', 'Working…') });
        pending.classList.add('agent-message-pending');
        transcript.append(pending);
      }
      if (transcript.clientHeight) {
        transcript.scrollTop = follow || top === undefined ? transcript.scrollHeight : top;
        latest.hidden = nearLatest();
      }
      pinToLatest = false;
      input.placeholder = t('Nhập tin nhắn…', 'Write a message…');
      input.setAttribute('aria-label', room ? t('Nhắn trong phòng (PM/PO trả lời mặc định)', 'Message the room (PM/PO replies by default)')
        : t('Nhắn riêng cho ', 'Message ') + channel.name);
      send.disabled = runRound.disabled = Boolean(active);
      mentions.hidden = presets.hidden = runRound.hidden = !room;
      progressPanel.hidden = outcomes.hidden = !room || !state.brief;
      stop.hidden = !active || active.channel !== selected;
      resume.hidden = !room || Boolean(active) || !state.brief || completed();
      notice.textContent = statusChannel === selected ? status : '';
      const workflow = roomSteps();
      const done = workflow.filter(({ id }) => state.outputs[id]).length;
      progressTitle.textContent = t('Tiến độ', 'Progress') + ' · ' + done + '/' + workflow.length;
      stages.replaceChildren(...workflow.map((role, index) => {
        const stage = el('li');
        stage.dataset.state = active?.workflow && active.role === role.id ? 'running'
          : state.outputs[role.id] ? 'done' : 'waiting';
        const label = el('span');
        label.append(el('strong', role.name), el('small', t(...role.label)));
        const stateLabel = { running: t('Đang xử lý', 'Working'), done: t('Đã xong', 'Done'), waiting: t('Đang chờ', 'Waiting') };
        label.append(el('small', stateLabel[stage.dataset.state], 'agent-stage-status'));
        stage.append(el('span', stage.dataset.state === 'done' ? '✓' : String(index + 1), 'agent-stage-number'), label);
        if (stage.dataset.state === 'running') stage.setAttribute('aria-current', 'step');
        return stage;
      }));
      renderOutcomes();
      renderWireframes(room);
      renderChatDetails(channel, messages);
      fitComposer();
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const message = input.value.trim();
      if (!message || active) return;
      const room = selected === 'room';
      const automation = room && event.submitter === runRound;
      const mention = room && !automation && /^@(pm|ux|tech|qa)(?=\s|$)/i.exec(message);
      const question = mention ? message.slice(mention[0].length).trim() : message;
      if (!question) {
        statusChannel = selected;
        status = t('Nhập câu hỏi sau tên agent.', 'Enter a question after the agent name.');
        notice.textContent = status;
        fitComposer();
        input.focus();
        return;
      }
      const role = automation ? null : roles.find((item) => item.id === (room ? mention?.[1]?.toLowerCase() || 'pm' : selected));
      const list = messageList(selected);
      publish(list, { role: 'user', text: message, target: automation ? t('Cả nhóm', 'Team') : room ? role.name : '' });
      input.value = '';
      delete drafts[selected];
      mentions.open = presets.open = false;
      pinToLatest = true;
      fitComposer();
      if (!automation) {
        input.focus({ preventScroll: true });
        void direct(role, question, list, selected);
        return;
      }
      Object.assign(state, { brief: message, outputs: {}, next: 0, keyMode: Boolean(apiKey), reviewEnabled: true });
      screenIndex = 0;
      save();
      void runRoom();
    });
    const thread = el('div', '', 'agent-thread');
    thread.append(context, timeline, form);
    shell.append(sidebar, thread, handoff, settingsDialog);
    function fitWorkspace() {
      if (!shell.isConnected) return;
      const top = Math.round(shell.getBoundingClientRect().top + window.scrollY);
      shell.style.setProperty('--agent-workspace-top', top + 'px');
    }
    requestAnimationFrame(() => {
      if (!shell.isConnected) return;
      fitWorkspace();
      const observer = new ResizeObserver(() => {
        if (shell.isConnected) fitWorkspace();
        else observer.disconnect();
      });
      observer.observe(shell);
    });
    refresh();
    return shell;
  };
})();
