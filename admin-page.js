// Admin Page specific functionality

document.addEventListener('DOMContentLoaded', () => {
    // Protect route
    if (!CafeAdmin.checkAdminSession()) {
        window.location.href = 'index.html';
        return;
    }

    // Initial Load
    loadOrders();
    loadStats();
    loadMenu();
    loadSettings();

    // Setup Mobile Admin Sidebar Toggle
    const mobileToggle = document.querySelector('.mobile-admin-toggle');
    const sidebar = document.querySelector('.sidebar');
    if (mobileToggle && sidebar) {
        mobileToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (sidebar.classList.contains('active')) {
                icon.className = 'fas fa-times';
            } else {
                icon.className = 'fas fa-bars';
            }
        });
        
        // Close sidebar on link click on mobile
        document.querySelectorAll('.nav-menu a, .sidebar .btn').forEach(link => {
            link.addEventListener('click', () => {
                sidebar.classList.remove('active');
                mobileToggle.querySelector('i').className = 'fas fa-bars';
            });
        });
    }

    // Settings Form
    document.getElementById('settingsForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const data = CafeAdmin.getData();
        data.settings.cafeName = document.getElementById('setCafeName').value;
        data.settings.heroText = document.getElementById('setHeroText').value;
        data.settings.contactEmail = document.getElementById('setContactEmail').value;
        data.settings.adminEmail = document.getElementById('setAdminEmail').value;
        data.settings.emailjs = {
            publicKey: document.getElementById('setEmailJsPublic').value,
            serviceId: document.getElementById('setEmailJsService').value,
            templateId: document.getElementById('setEmailJsTemplate').value
        };
        CafeAdmin.saveData(data);
        
        const msg = document.getElementById('settingsMsg');
        msg.textContent = 'Settings saved!';
        loadStats();
        setTimeout(() => msg.textContent = '', 3000);
    });

    // Password Form
    document.getElementById('passwordForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const newPass = document.getElementById('setNewPass').value;
        localStorage.setItem('adminPassword', newPass);
        
        const msg = document.getElementById('passMsg');
        msg.textContent = 'Password updated!';
        document.getElementById('passwordForm').reset();
        setTimeout(() => msg.textContent = '', 3000);
    });

    // Menu Item Form
    document.getElementById('menuItemForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('menuItemId').value;
        const data = CafeAdmin.getData();
        
        const itemObj = {
            name: document.getElementById('menuItemName').value,
            price: parseFloat(document.getElementById('menuItemPrice').value),
            category: document.getElementById('menuItemCategory').value,
            image: document.getElementById('menuItemImage').value,
            description: document.getElementById('menuItemDesc').value
        };

        if (id) {
            // Edit
            const index = data.menu.findIndex(m => m.id == id);
            if (index !== -1) {
                data.menu[index] = { ...data.menu[index], ...itemObj };
            }
        } else {
            // Add
            itemObj.id = Date.now();
            data.menu.push(itemObj);
        }

        CafeAdmin.saveData(data);
        closeMenuModal();
        loadMenu();
        loadStats();
    });
});

function logoutAdmin() {
    CafeAdmin.adminLogout();
}

function switchAdminTab(tabId, btn) {
    document.querySelectorAll('.nav-menu a').forEach(a => a.classList.remove('active'));
    btn.classList.add('active');
    
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.getElementById(tabId + 'Tab').classList.add('active');
}

function handleRefreshOrders(btn) {
    btn.innerHTML = '<i class="fas fa-sync-alt fa-spin"></i> Refreshing...';
    btn.disabled = true;

    // Simulate a slight network delay for visual feedback
    setTimeout(() => {
        loadOrders();
        btn.innerHTML = '<i class="fas fa-sync-alt"></i> Refresh';
        btn.disabled = false;
    }, 600);
}

// --- Orders ---
function loadOrders() {
    const data = CafeAdmin.getData();
    const tbody = document.getElementById('ordersTableBody');
    const orders = [...data.orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color: var(--text-muted);">No orders found.</td></tr>';
        return;
    }

    let html = '';
    orders.forEach(o => {
        const date = new Date(o.createdAt).toLocaleString();
        
        // Status dropdown options
        const statuses = ['new', 'preparing', 'ready', 'completed', 'cancelled'];
        let statusOpts = statuses.map(s => `<option value="${s}" ${o.status === s ? 'selected' : ''}>${s.charAt(0).toUpperCase() + s.slice(1)}</option>`).join('');
        
        const payments = ['pending', 'paid'];
        let paymentOpts = payments.map(p => `<option value="${p}" ${o.paymentStatus === p ? 'selected' : ''}>${p.charAt(0).toUpperCase() + p.slice(1)}</option>`).join('');

        html += `
            <tr>
                <td><strong>#${o.id}</strong></td>
                <td style="font-size: 0.85rem;">${date}</td>
                <td>
                    <div>${o.customerName}</div>
                    <div style="font-size: 0.8rem; color: var(--text-muted);">${o.customerPhone}</div>
                </td>
                <td><strong>${CafeAdmin.formatPrice(o.total)}</strong></td>
                <td>
                    <select class="status-select" onchange="updateOrder('${o.id}', this.value, null)">
                        ${statusOpts}
                    </select>
                </td>
                <td>
                    <select class="status-select" onchange="updateOrder('${o.id}', null, this.value)">
                        ${paymentOpts}
                    </select>
                </td>
                <td>
                    <button class="action-btn" onclick="viewOrderDetails('${o.id}')" title="View Details"><i class="fas fa-eye"></i></button>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

function updateOrder(orderId, status, paymentStatus) {
    const data = CafeAdmin.getData();
    const order = data.orders.find(o => o.id === orderId);
    if (order) {
        if (status) order.status = status;
        if (paymentStatus) order.paymentStatus = paymentStatus;
        CafeAdmin.saveData(data);
        loadStats();
        
        if (status) {
            CafeAdmin.sendEmailNotification(
                'Order Update: ' + order.id, 
                `Your order status is now: ${status}.`, 
                order.customerEmail
            );
        }
    }
}

function viewOrderDetails(orderId) {
    const data = CafeAdmin.getData();
    const order = data.orders.find(o => o.id === orderId);
    if (!order) return;

    const content = document.getElementById('orderDetailsContent');
    const itemsHtml = order.items.map(i => `
        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 0.5rem;">
            <span>${i.quantity}x ${i.name}</span>
            <span>${CafeAdmin.formatPrice(i.price * i.quantity)}</span>
        </div>
    `).join('');

    content.innerHTML = `
        <div style="margin-bottom: 1.5rem;">
            <p><strong>Order ID:</strong> #${order.id}</p>
            <p><strong>Date:</strong> ${new Date(order.createdAt).toLocaleString()}</p>
            <p><strong>Customer:</strong> ${order.customerName} (${order.customerEmail})</p>
            <p><strong>Phone:</strong> ${order.customerPhone}</p>
            <p><strong>Notes:</strong> ${order.notes || 'None'}</p>
        </div>
        <h3 class="title" style="font-size: 1.1rem; margin-bottom: 1rem;">Items</h3>
        <div style="background: rgba(0,0,0,0.2); padding: 1rem; border-radius: 8px;">
            ${itemsHtml}
            <div style="display: flex; justify-content: space-between; margin-top: 1rem; font-weight: bold; font-size: 1.2rem; color: var(--gold);">
                <span>Total</span>
                <span>${CafeAdmin.formatPrice(order.total)}</span>
            </div>
        </div>
    `;
    document.getElementById('orderDetailsModal').classList.add('active');
}



// --- Menu Management ---
function loadMenu() {
    const data = CafeAdmin.getData();
    const tbody = document.getElementById('menuTableBody');
    
    if (data.menu.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color: var(--text-muted);">Menu is empty.</td></tr>';
        return;
    }

    let html = '';
    data.menu.forEach(m => {
        html += `
            <tr>
                <td><img src="${m.image}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 8px;"></td>
                <td><strong>${m.name}</strong></td>
                <td><span class="badge badge-completed">${m.category}</span></td>
                <td>${CafeAdmin.formatPrice(m.price)}</td>
                <td>
                    <button class="action-btn" onclick="editMenuItem(${m.id})" title="Edit"><i class="fas fa-edit"></i></button>
                    <button class="action-btn delete" onclick="deleteMenuItem(${m.id})" title="Delete"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

function openMenuModal() {
    document.getElementById('menuItemForm').reset();
    document.getElementById('menuItemId').value = '';
    document.getElementById('menuModalTitle').textContent = 'Add Menu Item';
    document.getElementById('menuModal').classList.add('active');
}

function closeMenuModal() {
    document.getElementById('menuModal').classList.remove('active');
}

function editMenuItem(id) {
    const data = CafeAdmin.getData();
    const item = data.menu.find(m => m.id === id);
    if (!item) return;

    document.getElementById('menuItemId').value = item.id;
    document.getElementById('menuItemName').value = item.name;
    document.getElementById('menuItemPrice').value = item.price;
    document.getElementById('menuItemCategory').value = item.category;
    document.getElementById('menuItemImage').value = item.image;
    document.getElementById('menuItemDesc').value = item.description;

    document.getElementById('menuModalTitle').textContent = 'Edit Menu Item';
    document.getElementById('menuModal').classList.add('active');
}

function deleteMenuItem(id) {
    if (confirm('Are you sure you want to delete this item?')) {
        const data = CafeAdmin.getData();
        data.menu = data.menu.filter(m => m.id !== id);
        CafeAdmin.saveData(data);
        loadMenu();
        loadStats();
    }
}

// --- Settings ---
function loadSettings() {
    const data = CafeAdmin.getData();
    document.getElementById('setCafeName').value = data.settings.cafeName;
    document.getElementById('setHeroText').value = data.settings.heroText;
    document.getElementById('setContactEmail').value = data.settings.contactEmail;
    document.getElementById('setAdminEmail').value = data.settings.adminEmail;
    
    if (data.settings.emailjs) {
        document.getElementById('setEmailJsPublic').value = data.settings.emailjs.publicKey || '';
        document.getElementById('setEmailJsService').value = data.settings.emailjs.serviceId || '';
        document.getElementById('setEmailJsTemplate').value = data.settings.emailjs.templateId || '';
    }
}

// --- Stats & Overview ---
function loadStats() {
    const data = CafeAdmin.getData();
    const customers = JSON.parse(localStorage.getItem('cafeCustomers') || '[]');
    
    // Revenue: sum of completed or paid orders
    const completedOrders = data.orders.filter(o => o.status === 'completed' || o.paymentStatus === 'paid');
    const totalRevenue = completedOrders.reduce((sum, o) => sum + o.total, 0);
    
    // Active count: new, preparing, ready
    const activeCount = data.orders.filter(o => ['new', 'preparing', 'ready'].includes(o.status)).length;
    
    // Menu item count
    const menuCount = data.menu.length;
    
    // Customer count
    const customerCount = customers.length;
    
    // Update DOM elements
    const revenueEl = document.getElementById('statRevenue');
    const activeOrdersEl = document.getElementById('statActiveOrders');
    const menuItemsEl = document.getElementById('statMenuItems');
    const customersEl = document.getElementById('statCustomers');
    
    if (revenueEl) revenueEl.textContent = CafeAdmin.formatPrice(totalRevenue);
    if (activeOrdersEl) activeOrdersEl.textContent = activeCount;
    if (menuItemsEl) menuItemsEl.textContent = menuCount;
    if (customersEl) customersEl.textContent = customerCount;
}
