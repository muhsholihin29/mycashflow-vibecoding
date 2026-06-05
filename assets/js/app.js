const pageTitles = {
  dashboard: 'Dashboard',
  transaksi: 'Transaksi',
  tambah: 'Tambah Transaksi',
  kategori: 'Kategori',
  laporan: 'Laporan',
  pengaturan: 'Pengaturan'
};

const iconMap = {
  grid: '<svg aria-hidden="true" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="2"></rect><rect x="14" y="3" width="7" height="7" rx="2"></rect><rect x="3" y="14" width="7" height="7" rx="2"></rect><rect x="14" y="14" width="7" height="7" rx="2"></rect></svg>',
  receipt: '<svg aria-hidden="true" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 3v18l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V3z"></path><path d="M8 8h8M8 12h8M8 16h5"></path></svg>',
  plus: '<svg aria-hidden="true" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"></path></svg>',
  tag: '<svg aria-hidden="true" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.6 13.1 13.1 20.6a2 2 0 0 1-2.8 0L3 13.3V3h10.3l7.3 7.3a2 2 0 0 1 0 2.8z"></path><circle cx="8" cy="8" r="1.5"></circle></svg>',
  chart: '<svg aria-hidden="true" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19V5M4 19h16"></path><rect x="7" y="11" width="3" height="5" rx="1"></rect><rect x="12" y="7" width="3" height="9" rx="1"></rect><rect x="17" y="9" width="3" height="7" rx="1"></rect></svg>',
  settings: '<svg aria-hidden="true" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 15.5A3.5 3.5 0 1 0 12 8a3.5 3.5 0 0 0 0 7.5z"></path><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1A2 2 0 1 1 4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7A2 2 0 1 1 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1A2 2 0 1 1 19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.1a2 2 0 1 1 0 4H21a1.7 1.7 0 0 0-1.6 1z"></path></svg>'
};

document.addEventListener('DOMContentLoaded', initializeApp);

async function initializeApp() {
  await loadLayoutComponents();
  renderMenus();
  bindDelegatedNavigation();
  loadPage('dashboard');
}

async function loadLayoutComponents() {
  const components = [
    { target: 'sidebar-container', path: 'components/sidebar.html' },
    { target: 'topbar-container', path: 'components/topbar.html' },
    { target: 'mobile-menu-container', path: 'components/mobile-menu.html' }
  ];

  await Promise.all(components.map(async (component) => {
    const target = document.getElementById(component.target);
    if (!target) return;

    try {
      const response = await fetch(component.path);
      if (!response.ok) throw new Error(`Gagal memuat ${component.path}`);
      target.innerHTML = await response.text();
    } catch (error) {
      target.innerHTML = '';
      showToast(error.message, 'error');
    }
  }));
}

function renderMenus() {
  const sidebarMenu = document.getElementById('sidebar-menu');
  const mobileMenu = document.getElementById('mobile-menu');

  if (sidebarMenu) {
    sidebarMenu.innerHTML = menus.map((menu) => `
      <button type="button" class="menu-item flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-600 transition duration-200 hover:bg-slate-100 hover:text-slate-950 active:scale-[0.98]" data-menu-id="${menu.id}">
        <span class="shrink-0">${iconMap[menu.icon] || ''}</span>
        <span class="truncate">${menu.label}</span>
      </button>
    `).join('');
  }

  if (mobileMenu) {
    mobileMenu.innerHTML = menus.map((menu) => `
      <button type="button" class="mobile-menu-item flex flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-xs font-medium text-slate-500 transition duration-200 active:scale-[0.98]" data-menu-id="${menu.id}">
        <span>${iconMap[menu.icon] || ''}</span>
        <span class="max-w-[4.25rem] truncate">${menu.id === 'tambah' ? 'Tambah' : menu.label}</span>
      </button>
    `).join('');
  }

  document.querySelectorAll('[data-menu-id]').forEach((item) => {
    item.addEventListener('click', () => loadPage(item.dataset.menuId));
  });
}

async function loadPage(pageId) {
  const app = document.getElementById('app');
  const menu = menus.find((item) => item.id === pageId) || menus[0];

  if (!app || !menu) return;

  app.innerHTML = renderLoadingState();
  setActiveMenu(menu.id);

  try {
    const response = await fetch(menu.page);
    if (!response.ok) throw new Error(`Halaman ${menu.label} tidak ditemukan.`);

    app.innerHTML = await response.text();
    document.title = `${menu.label} - Cashflow Harian`;
    setActiveMenu(menu.id);
    bindDelegatedNavigation();
    renderPageScripts(menu.id);
  } catch (error) {
    app.innerHTML = `
      <section class="rounded-3xl border border-rose-200 bg-white p-6 shadow-sm">
        <p class="text-sm font-semibold text-rose-600">Gagal memuat halaman</p>
        <h2 class="mt-2 text-2xl font-bold text-slate-950">${escapeHtml(menu.label)}</h2>
        <p class="mt-3 text-sm text-slate-600">${escapeHtml(error.message)}</p>
        <button type="button" class="mt-5 rounded-2xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]" data-menu-link="dashboard">Kembali ke Dashboard</button>
      </section>
    `;
    showToast(error.message, 'error');
  }
}

function setActiveMenu(pageId) {
  document.querySelectorAll('[data-menu-id]').forEach((item) => {
    const isActive = item.dataset.menuId === pageId;

    if (item.classList.contains('mobile-menu-item')) {
      item.className = isActive
        ? 'mobile-menu-item flex flex-1 flex-col items-center justify-center gap-1 rounded-2xl bg-blue-50 px-2 py-2 text-xs font-semibold text-blue-700 transition duration-200 active:scale-[0.98]'
        : 'mobile-menu-item flex flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-xs font-medium text-slate-500 transition duration-200 active:scale-[0.98]';
      return;
    }

    item.className = isActive
      ? 'menu-item flex w-full items-center gap-3 rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition duration-200 active:scale-[0.98]'
      : 'menu-item flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-600 transition duration-200 hover:bg-slate-100 hover:text-slate-950 active:scale-[0.98]';
  });

  const title = document.getElementById('page-title');
  if (title) title.textContent = pageTitles[pageId] || 'Dashboard';
}

function formatRupiah(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(Number(value || 0));
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const tone = {
    success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    error: 'border-rose-200 bg-rose-50 text-rose-800',
    warning: 'border-amber-200 bg-amber-50 text-amber-800',
    info: 'border-blue-200 bg-blue-50 text-blue-800'
  }[type] || 'border-blue-200 bg-blue-50 text-blue-800';

  const toast = document.createElement('div');
  toast.className = `toast rounded-3xl border px-4 py-3 text-sm font-semibold shadow-soft ${tone}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-out');
    setTimeout(() => toast.remove(), 260);
  }, 2600);
}

function renderPageScripts(pageId) {
  const pageActions = {
    dashboard: renderDashboard,
    transaksi: () => {
      renderTransactionTable(transactions);
      filterTransactions();
    },
    tambah: handleTransactionForm,
    kategori: renderCategories,
    laporan: renderReport,
    pengaturan: renderSettings
  };

  if (pageActions[pageId]) pageActions[pageId]();
}

function renderDashboard() {
  const today = getLatestTransactionDate();
  const todayTransactions = transactions.filter((item) => item.date === today && item.status !== 'Dibatalkan');
  const income = sumByType(todayTransactions, 'Pemasukan');
  const expense = sumByType(todayTransactions, 'Pengeluaran');
  const balance = sumByType(transactions.filter((item) => item.status !== 'Dibatalkan'), 'Pemasukan') - sumByType(transactions.filter((item) => item.status !== 'Dibatalkan'), 'Pengeluaran');

  setText('hero-balance', formatRupiah(balance));

  const summary = document.getElementById('dashboard-summary');
  if (summary) {
    summary.innerHTML = [
      { label: 'Pemasukan hari ini', value: formatRupiah(income), tone: 'text-emerald-600', helper: formatDate(today) },
      { label: 'Pengeluaran hari ini', value: formatRupiah(expense), tone: 'text-rose-600', helper: formatDate(today) },
      { label: 'Saldo bersih', value: formatRupiah(balance), tone: 'text-blue-600', helper: 'Semua transaksi selesai/pending' },
      { label: 'Jumlah transaksi', value: transactions.length, tone: 'text-slate-950', helper: 'Total data dummy' }
    ].map((card) => `
      <article class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <p class="text-sm font-medium text-slate-500">${card.label}</p>
        <p class="mt-3 text-2xl font-bold ${card.tone}">${card.value}</p>
        <p class="mt-2 text-xs text-slate-400">${card.helper}</p>
      </article>
    `).join('');
  }

  renderCashflowChart();
  renderRecentTransactions();
}

function renderCashflowChart() {
  const chart = document.getElementById('cashflow-chart');
  if (!chart) return;

  const dates = [...new Set(transactions.map((item) => item.date))].sort().slice(-7);
  const maxValue = Math.max(...dates.map((date) => {
    const daily = transactions.filter((item) => item.date === date && item.status !== 'Dibatalkan');
    return Math.max(sumByType(daily, 'Pemasukan'), sumByType(daily, 'Pengeluaran'));
  }), 1);

  chart.innerHTML = dates.map((date) => {
    const daily = transactions.filter((item) => item.date === date && item.status !== 'Dibatalkan');
    const incomeHeight = Math.max((sumByType(daily, 'Pemasukan') / maxValue) * 100, 8);
    const expenseHeight = Math.max((sumByType(daily, 'Pengeluaran') / maxValue) * 100, 8);

    return `
      <div class="flex min-w-0 flex-1 flex-col items-center justify-end gap-2">
        <div class="flex h-52 w-full items-end justify-center gap-1">
          <span class="chart-bar w-3 rounded-t-full bg-emerald-500" style="--bar-height: ${incomeHeight}%"></span>
          <span class="chart-bar w-3 rounded-t-full bg-rose-500" style="--bar-height: ${expenseHeight}%"></span>
        </div>
        <span class="text-[11px] font-semibold text-slate-400">${formatShortDate(date)}</span>
      </div>
    `;
  }).join('');
}

function renderRecentTransactions() {
  const body = document.getElementById('recent-transactions');
  if (!body) return;

  body.innerHTML = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5)
    .map((item) => `
      <tr class="border-t border-slate-100 hover:bg-slate-50/80">
        <td class="whitespace-nowrap px-4 py-4 text-sm text-slate-600">${formatDate(item.date)}</td>
        <td class="whitespace-nowrap px-4 py-4 text-sm font-semibold text-slate-800">${escapeHtml(item.description)}</td>
        <td class="whitespace-nowrap px-4 py-4">${renderTypeBadge(item.type)}</td>
        <td class="whitespace-nowrap px-4 py-4 text-right text-sm font-bold ${item.type === 'Pemasukan' ? 'text-emerald-600' : 'text-rose-600'}">${formatRupiah(item.amount)}</td>
      </tr>
    `).join('');
}

function renderTransactionTable(items = transactions) {
  const body = document.getElementById('transaction-table');
  if (!body) return;

  if (!items.length) {
    body.innerHTML = '<tr><td colspan="7" class="px-4 py-8 text-center text-sm text-slate-500">Tidak ada transaksi yang sesuai.</td></tr>';
    return;
  }

  body.innerHTML = items.map((item) => `
    <tr class="border-t border-slate-100 hover:bg-slate-50/80">
      <td class="whitespace-nowrap px-4 py-4 text-sm text-slate-700">${formatDate(item.date)}</td>
      <td class="whitespace-nowrap px-4 py-4 text-sm font-semibold text-slate-800">${escapeHtml(item.category)}</td>
      <td class="whitespace-nowrap px-4 py-4 text-sm text-slate-700">${escapeHtml(item.description)}</td>
      <td class="whitespace-nowrap px-4 py-4">${renderTypeBadge(item.type)}</td>
      <td class="whitespace-nowrap px-4 py-4 text-right text-sm font-bold ${item.type === 'Pemasukan' ? 'text-emerald-600' : 'text-rose-600'}">${formatRupiah(item.amount)}</td>
      <td class="whitespace-nowrap px-4 py-4">${renderStatusBadge(item.status)}</td>
      <td class="whitespace-nowrap px-4 py-4">
        <button type="button" class="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 active:scale-[0.98]" data-toast="Detail transaksi dummy: ${escapeHtml(item.id)}">Detail</button>
      </td>
    </tr>
  `).join('');

  bindToastButtons();
}

function filterTransactions() {
  const searchInput = document.getElementById('transaction-search');
  const typeFilter = document.getElementById('transaction-type-filter');
  const statusFilter = document.getElementById('transaction-status-filter');

  const applyFilter = () => {
    const keyword = (searchInput?.value || '').toLowerCase().trim();
    const type = typeFilter?.value || '';
    const status = statusFilter?.value || '';

    const filtered = transactions.filter((item) => {
      const matchesKeyword = [item.description, item.category, item.paymentMethod, item.id].some((value) => value.toLowerCase().includes(keyword));
      const matchesType = !type || item.type === type;
      const matchesStatus = !status || item.status === status;
      return matchesKeyword && matchesType && matchesStatus;
    });

    renderTransactionTable(filtered);
  };

  [searchInput, typeFilter, statusFilter].forEach((element) => {
    if (element) element.addEventListener('input', applyFilter);
  });
}

function handleTransactionForm() {
  const form = document.getElementById('transaction-form');
  const typeSelect = document.getElementById('transaction-type');
  const paymentSelect = document.getElementById('payment-method');
  const dateInput = document.getElementById('transaction-date');

  if (dateInput) dateInput.value = getLatestTransactionDate();
  if (paymentSelect) paymentSelect.innerHTML = paymentMethods.map((method) => `<option value="${method}">${method}</option>`).join('');

  updateCategoryOptions();
  if (typeSelect) typeSelect.addEventListener('change', updateCategoryOptions);

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      showToast('Transaksi dummy berhasil disimpan.', 'success');
      form.reset();
      if (dateInput) dateInput.value = getLatestTransactionDate();
      updateCategoryOptions();
    });

    form.addEventListener('reset', () => {
      setTimeout(() => {
        if (dateInput) dateInput.value = getLatestTransactionDate();
        updateCategoryOptions();
        showToast('Form transaksi sudah direset.', 'info');
      }, 0);
    });
  }
}

function updateCategoryOptions() {
  const typeSelect = document.getElementById('transaction-type');
  const categorySelect = document.getElementById('transaction-category');
  if (!categorySelect) return;

  const categories = typeSelect?.value === 'Pengeluaran' ? expenseCategories : incomeCategories;
  categorySelect.innerHTML = categories.map((category) => `<option value="${category}">${category}</option>`).join('');
}

function renderCategories() {
  renderCategoryGroup('income-category-list', incomeCategories, 'emerald');
  renderCategoryGroup('expense-category-list', expenseCategories, 'rose');
  setText('income-category-count', `${incomeCategories.length} kategori`);
  setText('expense-category-count', `${expenseCategories.length} kategori`);

  const addButton = document.getElementById('add-category-button');
  if (addButton) {
    addButton.addEventListener('click', () => showToast('Fitur tambah kategori masih dummy.', 'info'));
  }
}

function renderCategoryGroup(targetId, categories, tone) {
  const target = document.getElementById(targetId);
  if (!target) return;

  const toneClass = tone === 'emerald' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700';
  target.innerHTML = categories.map((category, index) => `
    <article class="rounded-3xl border border-slate-200 bg-slate-50 p-4">
      <div class="flex items-center justify-between gap-3">
        <span class="text-sm font-semibold text-slate-800">${escapeHtml(category)}</span>
        <span class="rounded-full ${toneClass} px-3 py-1 text-xs font-semibold">${index + 1}</span>
      </div>
    </article>
  `).join('');
}

function renderReport(items = transactions) {
  const startInput = document.getElementById('report-start-date');
  const endInput = document.getElementById('report-end-date');
  const sortedDates = [...new Set(transactions.map((item) => item.date))].sort();

  if (startInput && !startInput.value) startInput.value = sortedDates[0];
  if (endInput && !endInput.value) endInput.value = sortedDates[sortedDates.length - 1];

  const filtered = items === transactions ? filterReportByDate() : items;
  renderReportSummary(filtered);
  renderReportTable(filtered);
  renderReportCategorySummary(filtered);

  [startInput, endInput].forEach((input) => {
    if (input && !input.dataset.bound) {
      input.dataset.bound = 'true';
      input.addEventListener('change', () => renderReport(filterReportByDate()));
    }
  });

  const pdfButton = document.getElementById('export-pdf-button');
  const excelButton = document.getElementById('export-excel-button');
  if (pdfButton && !pdfButton.dataset.bound) {
    pdfButton.dataset.bound = 'true';
    pdfButton.addEventListener('click', () => showToast('Export PDF dummy berhasil diproses.', 'info'));
  }
  if (excelButton && !excelButton.dataset.bound) {
    excelButton.dataset.bound = 'true';
    excelButton.addEventListener('click', () => showToast('Export Excel dummy berhasil diproses.', 'success'));
  }
}

function filterReportByDate() {
  const start = document.getElementById('report-start-date')?.value;
  const end = document.getElementById('report-end-date')?.value;

  return transactions.filter((item) => {
    const afterStart = !start || item.date >= start;
    const beforeEnd = !end || item.date <= end;
    return afterStart && beforeEnd;
  });
}

function renderReportSummary(items) {
  const target = document.getElementById('report-summary');
  if (!target) return;

  const validItems = items.filter((item) => item.status !== 'Dibatalkan');
  const income = sumByType(validItems, 'Pemasukan');
  const expense = sumByType(validItems, 'Pengeluaran');
  const balance = income - expense;

  target.innerHTML = [
    { label: 'Total Pemasukan', value: formatRupiah(income), tone: 'text-emerald-600' },
    { label: 'Total Pengeluaran', value: formatRupiah(expense), tone: 'text-rose-600' },
    { label: 'Saldo Akhir', value: formatRupiah(balance), tone: 'text-blue-600' },
    { label: 'Transaksi', value: items.length, tone: 'text-slate-950' }
  ].map((card) => `
    <article class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <p class="text-sm font-medium text-slate-500">${card.label}</p>
      <p class="mt-3 text-2xl font-bold ${card.tone}">${card.value}</p>
    </article>
  `).join('');
}

function renderReportTable(items) {
  const body = document.getElementById('report-table');
  if (!body) return;

  if (!items.length) {
    body.innerHTML = '<tr><td colspan="6" class="px-4 py-8 text-center text-sm text-slate-500">Tidak ada data laporan pada rentang tanggal ini.</td></tr>';
    return;
  }

  body.innerHTML = items.map((item) => `
    <tr class="border-t border-slate-100 hover:bg-slate-50/80">
      <td class="whitespace-nowrap px-4 py-4 text-sm text-slate-700">${formatDate(item.date)}</td>
      <td class="whitespace-nowrap px-4 py-4 text-sm font-semibold text-slate-800">${escapeHtml(item.category)}</td>
      <td class="whitespace-nowrap px-4 py-4 text-sm text-slate-700">${escapeHtml(item.description)}</td>
      <td class="whitespace-nowrap px-4 py-4">${renderTypeBadge(item.type)}</td>
      <td class="whitespace-nowrap px-4 py-4 text-right text-sm font-bold ${item.type === 'Pemasukan' ? 'text-emerald-600' : 'text-rose-600'}">${formatRupiah(item.amount)}</td>
      <td class="whitespace-nowrap px-4 py-4">${renderStatusBadge(item.status)}</td>
    </tr>
  `).join('');
}

function renderReportCategorySummary(items) {
  const target = document.getElementById('report-category-summary');
  if (!target) return;

  const grouped = items.reduce((result, item) => {
    result[item.category] = (result[item.category] || 0) + (item.status === 'Dibatalkan' ? 0 : item.amount);
    return result;
  }, {});

  const entries = Object.entries(grouped).sort((a, b) => b[1] - a[1]);
  if (!entries.length) {
    target.innerHTML = '<p class="rounded-3xl bg-slate-50 p-4 text-sm text-slate-500">Belum ada kategori pada rentang ini.</p>';
    return;
  }

  target.innerHTML = entries.map(([category, amount]) => `
    <div class="rounded-3xl border border-slate-200 bg-slate-50 p-4">
      <div class="flex items-center justify-between gap-3">
        <span class="text-sm font-semibold text-slate-800">${escapeHtml(category)}</span>
        <span class="text-sm font-bold text-slate-950">${formatRupiah(amount)}</span>
      </div>
    </div>
  `).join('');
}

function renderSettings() {
  const form = document.getElementById('settings-form');
  setValue('business-name', businessProfile.businessName);
  setValue('owner-name', businessProfile.ownerName);
  setValue('currency', businessProfile.currency);
  setValue('date-format', businessProfile.dateFormat);
  setChecked('dark-mode', businessProfile.darkMode);
  setChecked('notifications', businessProfile.notifications);

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      showToast('Pengaturan dummy berhasil disimpan.', 'success');
    });
  }
}

function bindDelegatedNavigation() {
  document.querySelectorAll('[data-menu-link]').forEach((button) => {
    if (button.dataset.bound === 'true') return;
    button.dataset.bound = 'true';
    button.addEventListener('click', (event) => {
      event.preventDefault();
      loadPage(button.dataset.menuLink);
    });
  });
  bindToastButtons();
}

function bindToastButtons() {
  document.querySelectorAll('[data-toast]').forEach((button) => {
    if (button.dataset.toastBound === 'true') return;
    button.dataset.toastBound = 'true';
    button.addEventListener('click', () => showToast(button.dataset.toast, 'info'));
  });
}

function renderLoadingState() {
  return `
    <section class="space-y-4">
      <div class="loading-skeleton h-32 rounded-3xl"></div>
      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div class="loading-skeleton h-28 rounded-3xl"></div>
        <div class="loading-skeleton h-28 rounded-3xl"></div>
        <div class="loading-skeleton h-28 rounded-3xl"></div>
        <div class="loading-skeleton h-28 rounded-3xl"></div>
      </div>
      <div class="loading-skeleton h-80 rounded-3xl"></div>
    </section>
  `;
}

function renderTypeBadge(type) {
  const className = type === 'Pemasukan'
    ? 'rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700'
    : 'rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700';
  return `<span class="${className}">${type}</span>`;
}

function renderStatusBadge(status) {
  const classes = {
    Selesai: 'bg-blue-50 text-blue-700',
    Pending: 'bg-amber-50 text-amber-700',
    Dibatalkan: 'bg-slate-100 text-slate-600'
  };
  return `<span class="rounded-full px-3 py-1 text-xs font-semibold ${classes[status] || classes.Pending}">${status}</span>`;
}

function sumByType(items, type) {
  return items
    .filter((item) => item.type === type)
    .reduce((sum, item) => sum + item.amount, 0);
}

function getLatestTransactionDate() {
  return [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date))[0]?.date || new Date().toISOString().slice(0, 10);
}

function formatDate(dateValue) {
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(new Date(`${dateValue}T00:00:00`));
}

function formatShortDate(dateValue) {
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short'
  }).format(new Date(`${dateValue}T00:00:00`));
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function setValue(id, value) {
  const element = document.getElementById(id);
  if (element) element.value = value;
}

function setChecked(id, value) {
  const element = document.getElementById(id);
  if (element) element.checked = Boolean(value);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
