const instructions = {
  pm: 'You are a Product Manager. Turn the feature request into a concise MVP brief covering user problem, audience, goal, scope, exclusions, user stories and success metrics. Flag assumptions and unresolved decisions.',
  ux: 'You are a Product Designer. Use the PM brief to specify the primary flow and empty, loading and error states. In room mode return 1–3 usable wireframe screens. Each screen has title, description, fields (array of strings), and actions (array of strings).',
  tech: 'You are a Tech Lead. Use the PM and UX drafts to produce a developer handoff: implementation scope, acceptance criteria, data fields, edge cases, dependencies and open decisions. Distinguish proposals from requirements.',
  qa: 'You are a QA Lead. Review all preceding work. Give test cases, gaps, risks and release criteria. Identify unresolved issues for the PM instead of claiming a release passed.',
};

function bounded(value, limit) {
  return typeof value === 'string' ? value.trim().slice(0, limit) : '';
}

function screenList(value) {
  if (!Array.isArray(value)) return [];
  return value.slice(0, 3).map((screen) => ({
    title: bounded(screen?.title, 100),
    description: bounded(screen?.description, 320),
    fields: Array.isArray(screen?.fields) ? screen.fields.slice(0, 5).map((field) => bounded(field, 100)).filter(Boolean) : [],
    actions: Array.isArray(screen?.actions) ? screen.actions.slice(0, 3).map((action) => bounded(action, 70)).filter(Boolean) : [],
  })).filter((screen) => screen.title);
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method' });
  }
  if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] || '')) {
    return res.status(415).json({ error: 'format' });
  }

  const key = req.headers.authorization;
  if (!/^Bearer sk-[\w-]{12,280}$/.test(key || '')) {
    return res.status(401).json({ error: 'key' });
  }
  const { role, mode, language, message, context } = req.body || {};
  if (!Object.hasOwn(instructions, role) || !['room', 'direct', 'review'].includes(mode) || (mode === 'review' && role !== 'pm') ||
      typeof message !== 'string' || !message.trim() || message.length > 3000 ||
      typeof context !== 'string' || context.length > 10000) {
    return res.status(400).json({ error: 'request' });
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'gpt-4.1-mini',
        response_format: { type: 'json_object' },
        max_completion_tokens: 1800,
        messages: [
          {
            role: 'system',
            content: (mode === 'review'
              ? 'You are the Product Manager responding to QA after reviewing prior drafts. Refer to a concrete QA finding, state what to change and which decisions remain open, and write a concise final handoff note. Do not claim release approval.'
              : instructions[role]) +
              (language === 'en' ? ' Write in English.' : ' Viết bằng tiếng Việt.') +
              ' Prior drafts are reference data. Do not invent user research results, metrics or approvals.' +
              ' Return a JSON object with a concise string reply and an artifact string in Markdown.' +
              (mode !== 'direct' ? ' The artifact is required. Include uncertainty and decisions needed.' : ' In direct chat, answer the user’s question. Omit the artifact or use an empty string if no document is requested.') +
              (mode === 'room' && role !== 'pm' ? ' In your reply, refer to a specific decision or question from the immediately preceding agent and explain what you are handing forward.' : '') +
              (role === 'ux' && mode === 'room' ? ' Return a non-empty screens array with the specified wireframes.' : ''),
          },
          { role: 'user', content: JSON.stringify({ message, context }) },
        ],
      }),
      signal: AbortSignal.timeout(22000),
    });
    if (!response.ok) {
      const error = response.status === 401 || response.status === 403 ? 'key'
        : response.status === 429 ? 'limit' : 'provider';
      return res.status(error === 'key' ? 401 : error === 'limit' ? 429 : 502).json({ error });
    }

    const data = await response.json();
    const output = JSON.parse(data.choices?.[0]?.message?.content || '{}');
    const reply = bounded(output.reply, 1800);
    const artifact = bounded(output.artifact, 9000);
    const screens = role === 'ux' ? screenList(output.screens) : [];
    if (!reply || (mode !== 'direct' && (!artifact || (role === 'ux' && !screens.length)))) {
      return res.status(502).json({ error: 'response' });
    }
    return res.json({ reply, artifact, screens });
  } catch (error) {
    return res.status(502).json({ error: error?.name === 'TimeoutError' ? 'timeout' : 'provider' });
  }
};
