const list = document.getElementById('project-list');
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => (k === 'text' ? (n.textContent = v) : n.setAttribute(k, v)));
  kids.forEach(k => n.append(k));
  return n;
};

async function loadProjects() {
  try {
    const res = await fetch('/api/projects');
    if (!res.ok) throw new Error();
    const projects = await res.json();
    list.replaceChildren();
    if (!projects.length) return list.append(el('p', { class: 'note', text: 'No projects yet. Add some with the API or run npm run seed.' }));
    projects.forEach(p => {
      const tags = el('ul', { class: 'tags' }, ...(p.tech || []).map(t => el('li', { text: t })));
      const actions = el('div', { class: 'actions' });
      if (p.repoUrl) actions.append(el('a', { href: p.repoUrl, rel: 'noopener', text: 'View code' }));
      if (p.liveUrl) actions.append(el('a', { href: p.liveUrl, rel: 'noopener', text: 'Open live site' }));
      list.append(el('article', { class: 'project' }, el('h3', { text: p.title }), el('p', { text: p.description }), tags, actions));
    });
  } catch {
    list.replaceChildren(el('p', { class: 'note', text: 'Projects could not be loaded. Refresh the page to try again.' }));
  }
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = form.querySelector('button');
  btn.disabled = true; status.className = ''; status.textContent = 'Sending…';
  try {
    const res = await fetch('/api/contact', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    form.reset(); status.textContent = 'Message sent. I will reply by email.';
  } catch (err) {
    status.className = 'error'; status.textContent = err.message || 'Could not send your message. Try again.';
  } finally { btn.disabled = false; }
});

loadProjects();
