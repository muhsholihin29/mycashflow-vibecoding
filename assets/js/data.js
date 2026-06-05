const incomeCategories = ['Penjualan', 'Jasa', 'Investasi', 'Bonus', 'Lainnya'];

const expenseCategories = ['Operasional', 'Gaji', 'Transportasi', 'Makan', 'Belanja', 'Tagihan', 'Lainnya'];

const paymentMethods = ['Cash', 'Transfer Bank', 'QRIS', 'E-Wallet'];

const businessProfile = {
  businessName: 'Kedai Nusantara',
  ownerName: 'Bima Sakti',
  currency: 'IDR',
  dateFormat: 'DD/MM/YYYY',
  darkMode: false,
  notifications: true
};

const transactions = [
  {
    id: 'TRX-001',
    date: '2026-06-04',
    category: 'Penjualan',
    description: 'Penjualan paket sarapan',
    type: 'Pemasukan',
    amount: 1850000,
    status: 'Selesai',
    paymentMethod: 'QRIS',
    notes: 'Ramai pesanan pagi'
  },
  {
    id: 'TRX-002',
    date: '2026-06-04',
    category: 'Operasional',
    description: 'Belanja bahan baku harian',
    type: 'Pengeluaran',
    amount: 620000,
    status: 'Selesai',
    paymentMethod: 'Transfer Bank',
    notes: 'Supplier sayur dan protein'
  },
  {
    id: 'TRX-003',
    date: '2026-06-04',
    category: 'Jasa',
    description: 'Katering rapat kantor',
    type: 'Pemasukan',
    amount: 2750000,
    status: 'Pending',
    paymentMethod: 'Transfer Bank',
    notes: 'Menunggu pelunasan'
  },
  {
    id: 'TRX-004',
    date: '2026-06-03',
    category: 'Gaji',
    description: 'Upah helper harian',
    type: 'Pengeluaran',
    amount: 350000,
    status: 'Selesai',
    paymentMethod: 'Cash',
    notes: ''
  },
  {
    id: 'TRX-005',
    date: '2026-06-03',
    category: 'Penjualan',
    description: 'Penjualan makan siang',
    type: 'Pemasukan',
    amount: 2140000,
    status: 'Selesai',
    paymentMethod: 'E-Wallet',
    notes: 'Termasuk pesanan aplikasi'
  },
  {
    id: 'TRX-006',
    date: '2026-06-02',
    category: 'Tagihan',
    description: 'Listrik dan internet',
    type: 'Pengeluaran',
    amount: 780000,
    status: 'Selesai',
    paymentMethod: 'E-Wallet',
    notes: ''
  },
  {
    id: 'TRX-007',
    date: '2026-06-02',
    category: 'Bonus',
    description: 'Bonus vendor event',
    type: 'Pemasukan',
    amount: 500000,
    status: 'Selesai',
    paymentMethod: 'Transfer Bank',
    notes: ''
  },
  {
    id: 'TRX-008',
    date: '2026-06-01',
    category: 'Transportasi',
    description: 'Ongkos kirim bahan',
    type: 'Pengeluaran',
    amount: 165000,
    status: 'Selesai',
    paymentMethod: 'Cash',
    notes: ''
  },
  {
    id: 'TRX-009',
    date: '2026-05-31',
    category: 'Investasi',
    description: 'Imbal hasil deposito usaha',
    type: 'Pemasukan',
    amount: 325000,
    status: 'Selesai',
    paymentMethod: 'Transfer Bank',
    notes: ''
  },
  {
    id: 'TRX-010',
    date: '2026-05-31',
    category: 'Belanja',
    description: 'Pembelian kemasan baru',
    type: 'Pengeluaran',
    amount: 430000,
    status: 'Pending',
    paymentMethod: 'QRIS',
    notes: 'Invoice belum final'
  },
  {
    id: 'TRX-011',
    date: '2026-05-30',
    category: 'Makan',
    description: 'Konsumsi tim lembur',
    type: 'Pengeluaran',
    amount: 210000,
    status: 'Dibatalkan',
    paymentMethod: 'Cash',
    notes: 'Diganti vendor'
  },
  {
    id: 'TRX-012',
    date: '2026-05-30',
    category: 'Lainnya',
    description: 'Penjualan stok lama',
    type: 'Pemasukan',
    amount: 640000,
    status: 'Selesai',
    paymentMethod: 'QRIS',
    notes: ''
  }
];
