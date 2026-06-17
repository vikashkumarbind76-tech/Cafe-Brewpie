// Shared logic Cafe Brewpie

const DEFAULT_MENU = [
    { id: 1, name: "Espresso", price: 3.50, category: "Coffee", image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=500&q=60", description: "Rich and bold single shot." },
    { id: 2, name: "Cappuccino", price: 4.50, category: "Coffee", image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=500&q=60", description: "Espresso with steamed milk and thick foam." },
    { id: 3, name: "Latte", price: 4.75, category: "Coffee", image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=500&q=60", description: "Smooth espresso with lots of steamed milk." },
    { id: 4, name: "Mocha", price: 5.00, category: "Coffee", image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=500&q=60", description: "Espresso with chocolate and steamed milk." },
    { id: 5, name: "Americano", price: 3.75, category: "Coffee", image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=500&q=60", description: "Espresso diluted with hot water." },
    
    { id: 6, name: "Croissant", price: 3.25, category: "Pastry", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=500&q=60", description: "Flaky, buttery French pastry." },
    { id: 7, name: "Pain au Chocolat", price: 3.75, category: "Pastry", image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=500&q=60", description: "Croissant dough wrapped around dark chocolate." },
    { id: 8, name: "Almond Croissant", price: 4.25, category: "Pastry", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=60", description: "Filled with sweet almond paste and topped with sliced almonds." },
    { id: 9, name: "Blueberry Muffin", price: 3.50, category: "Pastry", image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=500&q=60", description: "Classic muffin loaded with fresh blueberries." },
    { id: 10, name: "Cinnamon Roll", price: 4.00, category: "Pastry", image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=500&q=60", description: "Soft, gooey cinnamon roll with cream cheese frosting." },
    
    { id: 11, name: "Red Velvet Cake", price: 6.50, category: "Cake", image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&w=500&q=60", description: "Classic red velvet with cream cheese frosting." },
    { id: 12, name: "Cheesecake", price: 7.00, category: "Cake", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=500&q=60", description: "New York style cheesecake with graham cracker crust." },
    { id: 13, name: "Chocolate Fudge Cake", price: 6.75, category: "Cake", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=60", description: "Decadent, rich chocolate layers." },
    { id: 14, name: "Carrot Cake", price: 6.50, category: "Cake", image: "https://images.unsplash.com/photo-1621236378699-8597faf6a176?auto=format&fit=crop&w=500&q=60", description: "Moist spiced cake with walnuts and cream cheese frosting." },
    
    { id: 15, name: "Dark Chocolate Truffle", price: 2.50, category: "Chocolate", image: "https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=500&q=60", description: "Rich, smooth dark chocolate ganache center." },
    { id: 16, name: "Milk Chocolate Praline", price: 2.50, category: "Chocolate", image: "https://images.unsplash.com/photo-1614088685112-0a760b71a3c8?auto=format&fit=crop&w=500&q=60", description: "Creamy milk chocolate with hazelnut filling." },
    { id: 17, name: "White Chocolate Raspberry", price: 2.75, category: "Chocolate", image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=500&q=60", description: "White chocolate shell with tart raspberry center." },
    { id: 18, name: "Caramel Sea Salt", price: 2.75, category: "Chocolate", image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=500&q=60", description: "Milk chocolate filled with gooey caramel and topped with sea salt." },
    { id: 19, name: "Assorted Chocolate Box", price: 24.00, category: "Chocolate", image: "https://images.unsplash.com/photo-1600359756098-8bc52195bbf4?auto=format&fit=crop&w=500&q=60", description: "A box of 12 artisan chocolates." }
];

const DEFAULT_SETTINGS = {
    cafeName: "Cafe Brewpie",
    heroText: "Experience the ultimate fusion of modern luxury and artisan coffee.",
    contactEmail: "hello@cafebrewpie.com",
    adminEmail: "Vikashkumarbind76@gmail.com",
    currency: "$",
    emailjs: {
        publicKey: "",
        serviceId: "",
        templateId: ""
    }
};

const CafeAdmin = {
    init() {
        // Initialize Default Data
        if (!localStorage.getItem('cafeData')) {
            localStorage.setItem('cafeData', JSON.stringify({
                settings: DEFAULT_SETTINGS,
                menu: DEFAULT_MENU,

                orders: []
            }));
        }
        
        if (!localStorage.getItem('cafeCustomers')) {
            localStorage.setItem('cafeCustomers', JSON.stringify([]));
        }

        // Auto-update old defaults for immediate effect
        if (!localStorage.getItem('adminPassword') || localStorage.getItem('adminPassword') === 'cafebrew123') {
            localStorage.setItem('adminPassword', 'Vikash2005');
        }

        let currentData = JSON.parse(localStorage.getItem('cafeData'));
        let dataChanged = false;
        if (currentData && currentData.settings) {
            if (currentData.settings.adminEmail === 'admin@manoncafe.com') {
                currentData.settings.adminEmail = 'Vikashkumarbind76@gmail.com';
                dataChanged = true;
            }
            if (currentData.settings.cafeName === 'Midnight Brew') {
                currentData.settings.cafeName = 'Cafe Brewpie';
                dataChanged = true;
            }
            if (currentData.settings.contactEmail === 'hello@midnightbrew.com') {
                currentData.settings.contactEmail = 'hello@cafebrewpie.com';
                dataChanged = true;
            }
            if (dataChanged) {
                localStorage.setItem('cafeData', JSON.stringify(currentData));
            }
        }
        
        // Setup mobile menu
        setTimeout(this.setupMobileMenu, 100);
    },

    getData() {
        return JSON.parse(localStorage.getItem('cafeData'));
    },

    saveData(data) {
        localStorage.setItem('cafeData', JSON.stringify(data));
    },

    // --- Customer Authentication ---
    signup(name, email, phone, password) {
        const customers = JSON.parse(localStorage.getItem('cafeCustomers'));
        const emailLower = email.toLowerCase();
        
        if (customers.find(c => c.email === emailLower)) {
            return { success: false, message: "Email already exists." };
        }

        customers.push({ name, email: emailLower, phone, password });
        localStorage.setItem('cafeCustomers', JSON.stringify(customers));
        return { success: true, message: "Account created successfully." };
    },

    login(email, password) {
        const customers = JSON.parse(localStorage.getItem('cafeCustomers'));
        const emailLower = email.toLowerCase();
        const customer = customers.find(c => c.email === emailLower && c.password === password);
        
        if (customer) {
            const session = {
                ...customer,
                loginTime: new Date().getTime()
            };
            delete session.password; // Don't store password in session
            localStorage.setItem('customerSession', JSON.stringify(session));
            return { success: true, message: "Logged in successfully." };
        }
        return { success: false, message: "Invalid email or password." };
    },

    logout() {
        localStorage.removeItem('customerSession');
        window.location.href = 'index.html';
    },

    resetCustomerPassword(email, newPassword) {
        const customers = JSON.parse(localStorage.getItem('cafeCustomers') || '[]');
        const emailLower = email.toLowerCase();
        const index = customers.findIndex(c => c.email === emailLower);
        
        if (index !== -1) {
            customers[index].password = newPassword;
            localStorage.setItem('cafeCustomers', JSON.stringify(customers));
            return { success: true, message: "Password updated successfully." };
        }
        return { success: false, message: "No account found with that email." };
    },

    getCurrentCustomer() {
        const sessionStr = localStorage.getItem('customerSession');
        if (!sessionStr) return null;
        
        const session = JSON.parse(sessionStr);
        const hours24 = 24 * 60 * 60 * 1000;
        
        if (new Date().getTime() - session.loginTime > hours24) {
            localStorage.removeItem('customerSession');
            return null;
        }
        return session;
    },

    // --- Admin Authentication ---
    adminLogin(email, password) {
        const data = this.getData();
        const adminEmail = data.settings.adminEmail || 'vikashkumarbind76@gmail.com';
        const currentPass = localStorage.getItem('adminPassword');
        
        if (email.toLowerCase() === adminEmail.toLowerCase() && password === currentPass) {
            localStorage.setItem('adminLoggedIn', 'true');
            localStorage.setItem('adminLoginTime', new Date().getTime().toString());
            return true;
        }
        return false;
    },

    resetAdminPassword(email) {
        const data = this.getData();
        const adminEmail = data.settings.adminEmail || 'Vikashkumarbind76@gmail.com';
        if (email.toLowerCase() === adminEmail.toLowerCase()) {
            localStorage.setItem('adminPassword', 'Vikash2005');
            return true;
        }
        return false;
    },

    checkAdminSession() {
        const loggedIn = localStorage.getItem('adminLoggedIn');
        const loginTime = parseInt(localStorage.getItem('adminLoginTime') || '0');
        const hours24 = 24 * 60 * 60 * 1000;
        
        if (loggedIn === 'true' && (new Date().getTime() - loginTime < hours24)) {
            return true;
        }
        
        localStorage.removeItem('adminLoggedIn');
        return false;
    },

    adminLogout() {
        localStorage.removeItem('adminLoggedIn');
        window.location.href = 'index.html';
    },

    // --- Cart Management ---
    getCart() {
        return JSON.parse(localStorage.getItem('cafeCart') || '[]');
    },

    addToCart(item, quantity = 1) {
        const cart = this.getCart();
        const existing = cart.find(i => i.id === item.id);
        
        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.push({ ...item, quantity });
        }
        
        localStorage.setItem('cafeCart', JSON.stringify(cart));
        return cart;
    },

    removeFromCart(itemId) {
        const cart = this.getCart();
        const updatedCart = cart.filter(i => i.id !== itemId);
        localStorage.setItem('cafeCart', JSON.stringify(updatedCart));
        return updatedCart;
    },

    clearCart() {
        localStorage.setItem('cafeCart', '[]');
    },

    // --- Orders ---
    placeOrder(customerDetails, notes) {
        const cart = this.getCart();
        if (cart.length === 0) return { success: false, message: "Cart is empty" };

        const data = this.getData();
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        const newOrder = {
            id: 'ORD' + Date.now().toString().slice(-6),
            customerName: customerDetails.name,
            customerEmail: customerDetails.email.toLowerCase(),
            customerPhone: customerDetails.phone,
            notes: notes,
            items: cart,
            total: total,
            status: 'new', // new, preparing, ready, completed, cancelled
            paymentStatus: 'pending', // pending, paid (Cash on pickup)
            createdAt: new Date().toISOString()
        };

        data.orders.push(newOrder);
        this.saveData(data);
        this.clearCart();
        
        this.sendEmailNotification('Order Received: ' + newOrder.id, 
            `New order from ${newOrder.customerName}. Total: $${newOrder.total}. Status: ${newOrder.status}.`, 
            data.settings.adminEmail);

        return { success: true, orderId: newOrder.id };
    },

    getCustomerOrders(email) {
        const data = this.getData();
        return data.orders.filter(o => o.customerEmail === email.toLowerCase());
    },

    updateOrderStatus(orderId, status, paymentStatus) {
        const data = this.getData();
        const order = data.orders.find(o => o.id === orderId);
        if (order) {
            order.status = status;
            order.paymentStatus = paymentStatus;
            this.saveData(data);
            
            // Notify customer
            this.sendEmailNotification('Order Update: ' + order.id, 
                `Your order status is now: ${status}. Payment: ${paymentStatus}.`, 
                order.customerEmail);
            return true;
        }
        return false;
    },



    // --- Helpers ---
    formatPrice(amount) {
        const data = this.getData();
        return `${data.settings.currency}${amount.toFixed(2)}`;
    },

    sendEmailNotification(subject, body, toEmail) {
        // Fallback to mailto if EmailJS is not configured completely
        console.log(`Sending Email to ${toEmail}: ${subject}`);
        // In a real scenario, implement EmailJS API call here.
        // For fallback:
        // window.open(`mailto:${toEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    },

    setupMobileMenu() {
        const btn = document.querySelector('.mobile-menu-btn');
        const links = document.querySelector('.nav-links');
        if (btn && links) {
            btn.addEventListener('click', () => {
                links.classList.toggle('active');
            });
        }
        
        // Update active link
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        document.querySelectorAll('.nav-links a').forEach(a => {
            if (a.getAttribute('href') === currentPage) {
                a.classList.add('active');
            }
        });
    }
};

// Initialize on load
CafeAdmin.init();

// Global Scroll Animation Observer
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once animated
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Initial observe for existing cards
    document.querySelectorAll('.glass-card').forEach(card => observer.observe(card));

    // Override appendChild to observe dynamically added cards (like in menu.html)
    const originalAppendChild = Element.prototype.appendChild;
    Element.prototype.appendChild = function() {
        const result = originalAppendChild.apply(this, arguments);
        const node = arguments[0];
        if (node.nodeType === 1) { // Element node
            if (node.classList.contains('glass-card')) {
                observer.observe(node);
            }
            node.querySelectorAll('.glass-card').forEach(card => observer.observe(card));
        }
        return result;
    };
});
