// Sample Data
const usersData = [
    { name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'active' },
    { name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'active' },
    { name: 'Bob Wilson', email: 'bob@example.com', role: 'Manager', status: 'inactive' },
    { name: 'Alice Brown', email: 'alice@example.com', role: 'User', status: 'active' },
    { name: 'Charlie Davis', email: 'charlie@example.com', role: 'User', status: 'pending' }
];

const ordersData = [
    { id: '#1001', customer: 'John Doe', amount: 299.99, status: 'completed', date: '2024-01-15' },
    { id: '#1002', customer: 'Jane Smith', amount: 149.50, status: 'pending', date: '2024-01-16' },
    { id: '#1003', customer: 'Bob Wilson', amount: 599.00, status: 'completed', date: '2024-01-17' },
    { id: '#1004', customer: 'Alice Brown', amount: 89.99, status: 'pending', date: '2024-01-18' }
];

const productsData = [
    { name: 'Laptop Pro', price: 1299.99, stock: 45, category: 'Electronics', image: 'https://via.placeholder.com/250/6366f1/fff?text=Laptop' },
    { name: 'Wireless Mouse', price: 29.99, stock: 120, category: 'Accessories', image: 'https://via.placeholder.com/250/10b981/fff?text=Mouse' },
    { name: 'Keyboard', price: 79.99, stock: 85, category: 'Accessories', image: 'https://via.placeholder.com/250/f59e0b/fff?text=Keyboard' },
    { name: 'Monitor 4K', price: 499.99, stock: 30, category: 'Electronics', image: 'https://via.placeholder.com/250/ef4444/fff?text=Monitor' },
    { name: 'Webcam HD', price: 89.99, stock: 65, category: 'Electronics', image: 'https://via.placeholder.com/250/8b5cf6/fff?text=Webcam' },
    { name: 'USB Hub', price: 24.99, stock: 150, category: 'Accessories', image: 'https://via.placeholder.com/250/06b6d4/fff?text=USB+Hub' },
    { name: 'Headphones', price: 149.99, stock: 75, category: 'Audio', image: 'https://via.placeholder.com/250/ec4899/fff?text=Headphones' },
    { name: 'Microphone', price: 129.99, stock: 40, category: 'Audio', image: 'https://via.placeholder.com/250/14b8a6/fff?text=Microphone' },
    { name: 'Desk Lamp', price: 39.99, stock: 95, category: 'Office', image: 'https://via.placeholder.com/250/f97316/fff?text=Lamp' },
    { name: 'Phone Stand', price: 19.99, stock: 200, category: 'Accessories', image: 'https://via.placeholder.com/250/84cc16/fff?text=Stand' },
    { name: 'Cable Organizer', price: 14.99, stock: 180, category: 'Accessories', image: 'https://via.placeholder.com/250/a855f7/fff?text=Organizer' },
    { name: 'Laptop Stand', price: 49.99, stock: 55, category: 'Office', image: 'https://via.placeholder.com/250/3b82f6/fff?text=L+Stand' }
];

// Charts
let revenueChart, trafficChart, salesChart, productsChart;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initCharts();
    renderActivity();
    renderUsers();
    renderOrders();
    renderProducts();
    setupEventListeners();
    loadTheme();
});

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = e.target.closest('.nav-link').dataset.page;
            navigateTo(page);
        });
    });

    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // Mobile menu
    document.getElementById('menuToggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('open');
    });
}

function navigateTo(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    
    document.getElementById(`${page}Page`).classList.add('active');
    document.querySelector(`[data-page="${page}"]`).classList.add('active');
}

// Initialize Charts
function initCharts() {
    // Revenue Chart
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
        revenueChart = new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Revenue',
                    data: [12000, 19000, 15000, 25000, 22000, 30000, 28000],
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    tension: 0.4,
                    fill: true,
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                aspectRatio: 2,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        padding: 12,
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        borderColor: '#334155',
                        borderWidth: 1
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: '#e2e8f0' },
                        ticks: {
                            callback: (value) => '$' + value.toLocaleString()
                        }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });
    }

    // Traffic Chart
    const trafficCtx = document.getElementById('trafficChart');
    if (trafficCtx) {
        trafficChart = new Chart(trafficCtx, {
            type: 'doughnut',
            data: {
                labels: ['Direct', 'Social', 'Referral', 'Organic'],
                datasets: [{
                    data: [35, 25, 20, 20],
                    backgroundColor: ['#6366f1', '#10b981', '#f59e0b', '#ef4444'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                aspectRatio: 2,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            usePointStyle: true
                        }
                    }
                }
            }
        });
    }

    // Sales Chart (Analytics page)
    const salesCtx = document.getElementById('salesChart');
    if (salesCtx) {
        salesChart = new Chart(salesCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Sales',
                    data: [45000, 52000, 48000, 61000, 58000, 67000],
                    backgroundColor: '#6366f1',
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                aspectRatio: 2.5,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: '#e2e8f0' }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });
    }

    // Products Chart (Analytics page)
    const productsCtx = document.getElementById('productsChart');
    if (productsCtx) {
        productsChart = new Chart(productsCtx, {
            type: 'pie',
            data: {
                labels: ['Laptops', 'Phones', 'Accessories', 'Monitors'],
                datasets: [{
                    data: [30, 25, 25, 20],
                    backgroundColor: ['#6366f1', '#10b981', '#f59e0b', '#ef4444']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                aspectRatio: 1.5,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            usePointStyle: true
                        }
                    }
                }
            }
        });
    }
}

// Render Activity
function renderActivity() {
    const activities = [
        { icon: '👤', text: 'New user registered', time: '2 minutes ago' },
        { icon: '🛍️', text: 'Order #1234 completed', time: '15 minutes ago' },
        { icon: '💰', text: 'Payment received $299.99', time: '1 hour ago' },
        { icon: '📦', text: 'Product shipped', time: '2 hours ago' },
        { icon: '⭐', text: 'New review posted', time: '3 hours ago' }
    ];

    const list = document.getElementById('activityList');
    if (list) {
        list.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon">${activity.icon}</div>
                <div class="activity-content">
                    <div class="activity-text">${activity.text}</div>
                    <div class="activity-time">${activity.time}</div>
                </div>
            </div>
        `).join('');
    }
}

// Render Users
function renderUsers() {
    const tbody = document.getElementById('usersTable');
    if (tbody) {
        tbody.innerHTML = usersData.map(user => `
            <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.role}</td>
                <td><span class="status ${user.status}">${user.status}</span></td>
                <td>
                    <button class="btn-secondary" style="padding: 6px 12px; font-size: 12px;">Edit</button>
                </td>
            </tr>
        `).join('');
    }
}

// Render Orders
function renderOrders() {
    const tbody = document.getElementById('ordersTable');
    if (tbody) {
        tbody.innerHTML = ordersData.map(order => `
            <tr>
                <td>${order.id}</td>
                <td>${order.customer}</td>
                <td>$${order.amount.toFixed(2)}</td>
                <td><span class="status ${order.status}">${order.status}</span></td>
                <td>${order.date}</td>
                <td>
                    <button class="btn-secondary" style="padding: 6px 12px; font-size: 12px;">View</button>
                </td>
            </tr>
        `).join('');
    }
}

// Render Products
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (grid) {
        grid.innerHTML = productsData.map(product => `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <div class="product-name">${product.name}</div>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <div class="product-meta">
                        <span class="product-stock">Stock: ${product.stock}</span>
                        <span class="product-category">${product.category}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Theme Toggle
function toggleTheme() {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    document.getElementById('themeToggle').textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    // Update charts colors for dark mode
    updateChartsTheme(isDark);
}

function loadTheme() {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
        document.body.classList.add('dark');
        document.getElementById('themeToggle').textContent = '☀️';
    }
}

function updateChartsTheme(isDark) {
    const gridColor = isDark ? '#334155' : '#e2e8f0';
    const textColor = isDark ? '#94a3b8' : '#64748b';
    
    [revenueChart, salesChart].forEach(chart => {
        if (chart) {
            chart.options.scales.y.grid.color = gridColor;
            chart.options.scales.y.ticks.color = textColor;
            chart.options.scales.x.ticks.color = textColor;
            chart.update();
        }
    });
}

// Show Toast
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
