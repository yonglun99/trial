/* ── Tree data ──────────────────────────────────────────── */
const NAV_TREE = [
  {
    id: 'overview',
    label: 'Overview',
    icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>`,
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
    badge: 'New',
    children: [
      {
        id: 'analytics-traffic',
        label: 'Traffic',
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
      },
      {
        id: 'analytics-conversions',
        label: 'Conversions',
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/></svg>`,
      },
      {
        id: 'analytics-funnels',
        label: 'Funnels',
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>`,
        children: [
          {
            id: 'analytics-funnels-web',
            label: 'Web',
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
          },
          {
            id: 'analytics-funnels-mobile',
            label: 'Mobile',
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
          },
        ],
      },
    ],
  },
  {
    id: 'projects',
    label: 'Projects',
    icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
    children: [
      {
        id: 'projects-active',
        label: 'Active',
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
      },
      {
        id: 'projects-archived',
        label: 'Archived',
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>`,
      },
    ],
  },
  {
    id: 'users',
    label: 'Users',
    icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    badge: '12k',
    children: [
      {
        id: 'users-all',
        label: 'All Users',
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>`,
      },
      {
        id: 'users-roles',
        label: 'Roles & Permissions',
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
      },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/></svg>`,
    children: [
      {
        id: 'settings-general',
        label: 'General',
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`,
      },
      {
        id: 'settings-billing',
        label: 'Billing',
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>`,
      },
      {
        id: 'settings-integrations',
        label: 'Integrations',
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="5" r="3"/><line x1="12" y1="8" x2="12" y2="11"/><circle cx="5" cy="19" r="3"/><circle cx="19" cy="19" r="3"/><line x1="7" y1="17.5" x2="10" y2="13"/><line x1="17" y1="17.5" x2="14" y2="13"/></svg>`,
      },
    ],
  },
];

/* ── Page content map ───────────────────────────────────── */
const PAGE_TITLES = {
  overview:                    ['Overview'],
  analytics:                   ['Analytics'],
  'analytics-traffic':         ['Analytics', 'Traffic'],
  'analytics-conversions':     ['Analytics', 'Conversions'],
  'analytics-funnels':         ['Analytics', 'Funnels'],
  'analytics-funnels-web':     ['Analytics', 'Funnels', 'Web'],
  'analytics-funnels-mobile':  ['Analytics', 'Funnels', 'Mobile'],
  'projects':                  ['Projects'],
  'projects-active':           ['Projects', 'Active'],
  'projects-archived':         ['Projects', 'Archived'],
  'users':                     ['Users'],
  'users-all':                 ['Users', 'All Users'],
  'users-roles':               ['Users', 'Roles & Permissions'],
  'settings':                  ['Settings'],
  'settings-general':          ['Settings', 'General'],
  'settings-billing':          ['Settings', 'Billing'],
  'settings-integrations':     ['Settings', 'Integrations'],
};

/* ── Tree renderer ──────────────────────────────────────── */
class TreeComponent {
  constructor(containerEl, data, onSelect) {
    this.container = containerEl;
    this.data = data;
    this.onSelect = onSelect;
    this.openNodes = new Set(['analytics', 'projects']); // open by default
    this.activeId = 'overview';
    this.render();
  }

  render() {
    this.container.innerHTML = '';
    this.data.forEach(node => {
      this.container.appendChild(this._buildItem(node, 0));
    });
  }

  _buildItem(node, depth) {
    const hasChildren = node.children && node.children.length > 0;
    const isOpen = this.openNodes.has(node.id);
    const isActive = this.activeId === node.id;

    const wrapper = document.createElement('div');
    wrapper.className = 'tree-item';

    // Row
    const row = document.createElement('div');
    row.className = `tree-row${isActive ? ' active' : ''}`;
    row.dataset.depth = depth;
    row.dataset.id = node.id;

    // Chevron (only for parents)
    const chevron = document.createElement('span');
    chevron.className = `tree-chevron${isOpen ? ' open' : ''}`;
    if (hasChildren) {
      chevron.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="14" height="14"><polyline points="9 18 15 12 9 6"/></svg>`;
    }
    row.appendChild(chevron);

    // Icon
    const icon = document.createElement('span');
    icon.className = 'tree-icon';
    icon.innerHTML = node.icon || '';
    row.appendChild(icon);

    // Label
    const label = document.createElement('span');
    label.className = 'tree-label';
    label.textContent = node.label;
    row.appendChild(label);

    // Badge
    if (node.badge) {
      const badge = document.createElement('span');
      badge.className = 'tree-badge';
      badge.textContent = node.badge;
      row.appendChild(badge);
    }

    row.addEventListener('click', () => this._handleClick(node, hasChildren));
    wrapper.appendChild(row);

    // Children container
    if (hasChildren) {
      const children = document.createElement('div');
      children.className = `tree-children${isOpen ? ' open' : ''}`;
      node.children.forEach(child => {
        children.appendChild(this._buildItem(child, depth + 1));
      });
      wrapper.appendChild(children);
    }

    return wrapper;
  }

  _handleClick(node, hasChildren) {
    if (hasChildren) {
      if (this.openNodes.has(node.id)) {
        this.openNodes.delete(node.id);
      } else {
        this.openNodes.add(node.id);
      }
    }
    this.activeId = node.id;
    this.render();
    if (this.onSelect) this.onSelect(node);
  }
}

/* ── Bar chart (canvas) ─────────────────────────────────── */
function drawBarChart(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const W = rect.width;
  const H = rect.height;
  const paddingLeft = 40;
  const paddingBottom = 30;
  const paddingTop = 10;
  const chartW = W - paddingLeft - 10;
  const chartH = H - paddingBottom - paddingTop;

  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const values = [4200, 6800, 5100, 9200, 7400, 3900, 8100];
  const maxVal = Math.max(...values) * 1.15;

  const barCount = labels.length;
  const groupW = chartW / barCount;
  const barW = groupW * 0.5;

  // Grid lines
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const y = paddingTop + chartH - (i / steps) * chartH;
    ctx.beginPath();
    ctx.moveTo(paddingLeft, y);
    ctx.lineTo(paddingLeft + chartW, y);
    ctx.stroke();

    const val = Math.round((i / steps) * maxVal / 100) * 100;
    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px system-ui';
    ctx.textAlign = 'right';
    ctx.fillText(`$${(val / 1000).toFixed(0)}k`, paddingLeft - 6, y + 3);
  }

  // Bars
  values.forEach((val, i) => {
    const barH = (val / maxVal) * chartH;
    const x = paddingLeft + i * groupW + (groupW - barW) / 2;
    const y = paddingTop + chartH - barH;

    // Gradient
    const grad = ctx.createLinearGradient(0, y, 0, paddingTop + chartH);
    grad.addColorStop(0, '#6366f1');
    grad.addColorStop(1, '#a5b4fc');

    ctx.fillStyle = grad;
    ctx.beginPath();
    const r = 4;
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + barW - r, y);
    ctx.arcTo(x + barW, y, x + barW, y + r, r);
    ctx.lineTo(x + barW, paddingTop + chartH);
    ctx.lineTo(x, paddingTop + chartH);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();
    ctx.fill();

    // X labels
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText(labels[i], x + barW / 2, paddingTop + chartH + 18);
  });
}

/* ── Update topbar on navigation ────────────────────────── */
function navigateTo(node) {
  const crumbs = PAGE_TITLES[node.id] || [node.label];
  document.getElementById('page-title').textContent = crumbs[crumbs.length - 1];

  const breadcrumb = document.getElementById('breadcrumb');
  breadcrumb.innerHTML = '';
  ['Home', ...crumbs].forEach(c => {
    const s = document.createElement('span');
    s.textContent = c;
    breadcrumb.appendChild(s);
  });
}

/* ── Panel tab switching ────────────────────────────────── */
function initTabs() {
  document.querySelectorAll('.panel-tabs').forEach(tabGroup => {
    tabGroup.querySelectorAll('.tab').forEach(tab => {
      tab.addEventListener('click', () => {
        tabGroup.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
      });
    });
  });
}

/* ── Boot ───────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Tree
  const treeEl = document.getElementById('tree');
  new TreeComponent(treeEl, NAV_TREE, navigateTo);

  // Chart
  const canvas = document.getElementById('bar-chart');
  drawBarChart(canvas);
  window.addEventListener('resize', () => drawBarChart(canvas));

  // Tabs
  initTabs();
});
