let state = {
    lang: "en",
    tableNumber: "4",
    selectedCategory: "All",
    searchQuery: "",
    vegOnly: false,
    cart: {},
    confirmedOrders: {},
    orderCount: 0,
    lastOrderId: "",
    lastPrepTime: 15,
    lastNotes: "",
    isPaid: false,
    paymentMethod: "",
    deliveryStage: 0,
    deliveryTimer: null,
    autoCloseTimer: null
};

let lastInvoiceMeta = null;

function t() {
    return UI_TRANSLATIONS[state.lang] || UI_TRANSLATIONS.en;
}

function getDishTitle(item) {
    return state.lang === "ta" ? item.tamilName : item.name;
}

function getDishSubtitle(item) {
    return state.lang === "ta" ? item.name : item.tamilName;
}

function getDishDesc(item) {
    return state.lang === "ta" ? item.descTa : item.desc;
}

function getDishRegion(item) {
    return state.lang === "ta" ? item.regionTa : item.region;
}

// DOM References
const tableSelector = document.getElementById("table-selector");
const searchInput = document.getElementById("search-input");
const clearSearchBtn = document.getElementById("clear-search-btn");
const vegToggleBtn = document.getElementById("veg-toggle-btn");
const vegSwitchTrack = document.getElementById("veg-switch-track");
const vegSwitchThumb = document.getElementById("veg-switch-thumb");
const categoryPillsContainer = document.getElementById("category-pills");
const menuContainer = document.getElementById("menu-container");
const emptyState = document.getElementById("empty-state");
const menuSectionTitle = document.getElementById("menu-section-title");
const dishCountLabel = document.getElementById("dish-count-label");

const menuLiveTracker = document.getElementById("menu-live-tracker");
const trackerFastForwardBtn = document.getElementById("tracker-fast-forward-btn");
const trackerActionBtn = document.getElementById("tracker-action-btn");
const trackerViewItemsBtn = document.getElementById("tracker-view-items-btn");

const floatingCartBar = document.getElementById("floating-cart-bar");
const openCartBtn = document.getElementById("open-cart-btn");
const closeCartBtn = document.getElementById("close-cart-btn");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartDrawer = document.getElementById("cart-drawer");
const cartItemsList = document.getElementById("cart-items-list");
const placeOrderBtn = document.getElementById("place-order-btn");

const receiptModal = document.getElementById("receipt-modal");
const autoCloseHint = document.getElementById("auto-close-hint");
const newOrderBtn = document.getElementById("new-order-btn");
const proceedToPayBtn = document.getElementById("proceed-to-pay-btn");
const headerActiveBillBtn = document.getElementById("header-active-bill-btn");

const paymentModal = document.getElementById("payment-modal");
const closePaymentBtn = document.getElementById("close-payment-btn");
const finalBillModal = document.getElementById("final-bill-modal");
const billBackToMenuBtn = document.getElementById("bill-back-to-menu-btn");
const finishSessionBtn = document.getElementById("finish-session-btn");

function applyLanguageUI() {
    const tr = t();
    document.documentElement.lang = state.lang;

    document.querySelectorAll(".lang-btn").forEach(btn => {
        const active = btn.dataset.lang === state.lang;
        if (active) {
            btn.classList.add("bg-turmeric", "text-stone-950");
            btn.classList.remove("text-white/90", "hover:text-white");
        } else {
            btn.classList.remove("bg-turmeric", "text-stone-950");
            btn.classList.add("text-white/90", "hover:text-white");
        }
    });

    document.getElementById("header-tagline-text").textContent = tr.tagline;
    document.getElementById("header-brand-title").textContent = tr.brandTitle;
    document.getElementById("header-brand-sub").textContent = tr.brandSub;
    document.getElementById("table-label").textContent = tr.tableLabel;
    searchInput.placeholder = tr.searchPlaceholder;
    document.getElementById("veg-toggle-label").textContent = tr.vegOnly;

    document.getElementById("empty-title").textContent = tr.emptyTitle;
    document.getElementById("empty-desc").textContent = tr.emptyDesc;
    document.getElementById("reset-filters-btn").textContent = tr.resetBtn;

    document.getElementById("cart-bar-table-prefix").textContent = tr.tableLabel;
    document.getElementById("cart-bar-total-label").textContent = tr.cartTotalLabel;
    document.getElementById("view-plate-label").textContent = tr.viewPlate;

    document.getElementById("drawer-plate-title").textContent = tr.drawerTitle;
    document.getElementById("drawer-plate-sub").textContent = tr.drawerSub;
    document.getElementById("cooking-notes-label").textContent = tr.notesLabel;
    document.getElementById("cooking-notes").placeholder = tr.notesPlaceholder;

    document.getElementById("estimate-title").textContent = tr.estimateTitle;
    document.getElementById("estimate-subtotal-label").textContent = tr.subtotalLabel;
    document.getElementById("estimate-gst-label").textContent = tr.gstLabel;
    document.getElementById("estimate-service-label").textContent = tr.serviceLabel;
    document.getElementById("estimate-free-label").textContent = tr.freeLabel;
    document.getElementById("estimate-total-label").textContent = tr.orderTotalLabel;
    document.getElementById("place-order-label").textContent = tr.placeOrderBtn;

    document.getElementById("receipt-modal-title").textContent = tr.receiptTitle;
    document.getElementById("receipt-modal-sub").textContent = tr.receiptSub;
    document.getElementById("auto-close-hint").textContent = tr.autoCloseHint;
    document.getElementById("receipt-id-label").textContent = tr.orderIdLabel;
    document.getElementById("receipt-table-label").textContent = tr.tableLabel;
    document.getElementById("receipt-eta-label").textContent = tr.etaLabel;
    document.getElementById("receipt-items-heading").textContent = tr.runningBillHeading;
    document.getElementById("receipt-note-prefix").textContent = tr.notePrefix;
    document.getElementById("receipt-total-label").textContent = tr.totalBillLabel;
    document.getElementById("track-in-menu-label").textContent = tr.trackInMenu;
    document.getElementById("proceed-to-pay-label").textContent = tr.proceedToPay;

    document.getElementById("pay-top-tag").textContent = tr.payTopTag;
    document.getElementById("pay-modal-title").textContent = tr.payModalTitle;
    document.getElementById("pay-for-label").textContent = tr.payableFor;
    document.getElementById("pay-tax-note").textContent = tr.taxNote;
    document.getElementById("tab-upi-label").textContent = tr.tabUpi;
    document.getElementById("tab-card-label").textContent = tr.tabCard;
    document.getElementById("tab-cash-label").textContent = tr.tabCash;
    document.getElementById("upi-scan-hint").textContent = tr.upiScanHint;
    document.getElementById("upi-confirm-btn").textContent = tr.upiConfirm;
    document.getElementById("card-name-label").textContent = tr.cardNameLabel;
    document.getElementById("card-name-input").placeholder = tr.cardNamePlaceholder;
    document.getElementById("card-number-label").textContent = tr.cardNumberLabel;
    document.getElementById("card-expiry-label").textContent = tr.cardExpiryLabel;
    document.getElementById("card-pay-btn").textContent = tr.cardPayBtn;
    document.getElementById("cash-title").textContent = tr.cashTitle;
    document.getElementById("cash-desc").textContent = tr.cashDesc;
    document.getElementById("cash-confirm-btn").textContent = tr.cashConfirm;

    document.getElementById("paid-badge-text").textContent = tr.paidBadge;
    document.getElementById("paid-stamp").textContent = tr.paidStamp;
    document.getElementById("inv-brand-title").textContent = tr.brandTitle;
    document.getElementById("inv-brand-sub").textContent = tr.brandSub;
    document.getElementById("inv-no-label").textContent = tr.invNoLabel;
    document.getElementById("inv-date-label").textContent = tr.invDateLabel;
    document.getElementById("inv-table-label").textContent = tr.invTableLabel;
    document.getElementById("inv-mode-label").textContent = tr.invModeLabel;
    document.getElementById("inv-txn-label").textContent = tr.invTxnLabel;
    document.getElementById("inv-item-col").textContent = tr.invItemCol;
    document.getElementById("inv-amt-col").textContent = tr.invAmtCol;
    document.getElementById("inv-sub-label").textContent = tr.invSubLabel;
    document.getElementById("inv-grand-label").textContent = tr.invGrandLabel;
    document.getElementById("inv-thanks-ta").textContent = tr.thanksTa;
    document.getElementById("inv-thanks-en").textContent = tr.thanksEn;
    document.getElementById("print-bill-label").textContent = tr.printBill;
    document.getElementById("bill-track-label").textContent = tr.trackDelivery;
    document.getElementById("finish-session-btn").textContent = tr.clearSession;

    document.getElementById("tracker-view-items-btn").textContent = tr.detailsBtn;
    document.getElementById("tracker-fast-forward-btn").textContent = tr.nextStageBtn;
    for (let i = 0; i < 4; i++) {
        document.getElementById(`step-label-${i}`).textContent = tr.stepLabels[i];
    }

    syncTableLabels();
    renderCategoryPills();
    renderMenu();
    updateCartUI();
    updateLiveTrackerUI(false);
    if (state.orderCount > 0) {
        refreshReceiptModalText();
    }
    if (state.isPaid) {
        refreshInvoiceModalText();
    }
    lucide.createIcons();
}

function setLanguage(lang) {
    if (!UI_TRANSLATIONS[lang]) return;
    state.lang = lang;
    localStorage.setItem("namma_virundhu_lang", lang);
    applyLanguageUI();
}

function initLanguage() {
    const urlParams = new URLSearchParams(window.location.search);
    const paramLang = urlParams.get("lang");
    const savedLang = localStorage.getItem("namma_virundhu_lang");
    if (paramLang === "ta" || paramLang === "en") {
        state.lang = paramLang;
    } else if (savedLang === "ta" || savedLang === "en") {
        state.lang = savedLang;
    } else {
        state.lang = "en";
    }
    applyLanguageUI();
}

function initTableDetection() {
    const urlParams = new URLSearchParams(window.location.search);
    const tableParam = urlParams.get("table");

    if (tableParam && !isNaN(tableParam) && Number(tableParam) >= 1 && Number(tableParam) <= 20) {
        state.tableNumber = String(Number(tableParam));
        if (!Array.from(tableSelector.options).some(opt => opt.value === state.tableNumber)) {
            const opt = document.createElement("option");
            opt.value = state.tableNumber;
            opt.textContent = `#${state.tableNumber.padStart(2, "0")}`;
            opt.className = "text-stone-900";
            tableSelector.appendChild(opt);
        }
    } else {
        state.tableNumber = "4";
    }

    tableSelector.value = state.tableNumber;
    syncTableLabels();
}

function syncTableLabels() {
    const tr = t();
    const formatted = `#${state.tableNumber.padStart(2, "0")}`;
    document.getElementById("cart-bar-table").textContent = formatted;
    document.getElementById("drawer-table-badge").textContent = `${tr.tableLabel} ${formatted}`;
    document.getElementById("pay-table-label").textContent = `${tr.tableLabel} ${formatted}`;
}

function renderCategoryPills() {
    const tr = t();
    categoryPillsContainer.innerHTML = CATEGORIES.map(cat => {
        const isActive = state.selectedCategory === cat;
        const activeClasses = isActive
            ? "bg-leaf text-white shadow-sm border-leaf"
            : "bg-white text-stone-600 hover:bg-stone-100 border-cream-border";
        const label = tr.categories[cat] || cat;

        return `
            <button 
                type="button"
                data-category="${cat}"
                class="category-pill shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${activeClasses}"
            >
                ${label}
            </button>
        `;
    }).join("");

    document.querySelectorAll(".category-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            state.selectedCategory = btn.dataset.category;
            renderCategoryPills();
            renderMenu();
        });
    });
}

function getSpiceBadge(spice) {
    const tr = t();
    const styles = {
        "Mild": "bg-emerald-50 text-emerald-700 border-emerald-200",
        "Medium": "bg-amber-50 text-amber-700 border-amber-200",
        "Spicy": "bg-orange-50 text-orange-700 border-orange-200",
        "Fiery": "bg-red-50 text-red-700 border-red-200",
        "Sweet": "bg-pink-50 text-pink-700 border-pink-200"
    };
    const text = tr.spiceLabels[spice] || spice;
    return `<span class="text-[10px] font-bold px-2 py-0.5 rounded-md border ${styles[spice] || styles.Mild}">${text}</span>`;
}

function renderMenu() {
    const tr = t();
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = MENU_ITEMS.filter(item => {
        const matchesCategory = state.selectedCategory === "All" || item.category === state.selectedCategory;
        const matchesVeg = !state.vegOnly || item.isVeg;
        const matchesSearch = !query ||
            item.name.toLowerCase().includes(query) ||
            item.tamilName.includes(query) ||
            item.region.toLowerCase().includes(query) ||
            item.regionTa.includes(query) ||
            item.desc.toLowerCase().includes(query) ||
            item.descTa.includes(query);

        return matchesCategory && matchesVeg && matchesSearch;
    });

    const catLabel = tr.categories[state.selectedCategory] || state.selectedCategory;
    menuSectionTitle.textContent = state.selectedCategory === "All"
        ? (state.vegOnly ? tr.pureVegTitle : tr.allDishesTitle)
        : `${catLabel}${state.vegOnly ? ` (${tr.vegOnly})` : ""}`;
    dishCountLabel.textContent = tr.itemsSuffix(filtered.length);

    if (filtered.length === 0) {
        menuContainer.classList.add("hidden");
        emptyState.classList.remove("hidden");
        lucide.createIcons();
        return;
    }

    menuContainer.classList.remove("hidden");
    emptyState.classList.add("hidden");

    menuContainer.innerHTML = filtered.map(item => {
        const qty = state.cart[item.id] || 0;
        const vegIcon = item.isVeg
            ? `<span title="${tr.vegBadge}" class="w-4 h-4 rounded-sm border-2 border-green-600 flex items-center justify-center shrink-0 bg-white"><span class="w-2 h-2 rounded-full bg-green-600"></span></span>`
            : `<span title="${tr.nonVegBadge}" class="w-4 h-4 rounded-sm border-2 border-red-600 flex items-center justify-center shrink-0 bg-white"><span class="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[7px] border-b-red-600"></span></span>`;

        const actionControl = qty === 0
            ? `<button 
                type="button"
                onclick="updateCart(${item.id}, 1)"
                class="bg-leaf-light hover:bg-leaf text-leaf hover:text-white border border-leaf/30 font-extrabold text-xs px-4 py-2 rounded-xl transition-all active:scale-95 shadow-2xs"
               >
                ${tr.addBtn}
               </button>`
            : `<div class="flex items-center bg-leaf text-white rounded-xl shadow-sm overflow-hidden">
                <button type="button" onclick="updateCart(${item.id}, -1)" aria-label="Decrease quantity" class="px-2.5 py-1.5 hover:bg-leaf-dark font-bold text-sm transition">−</button>
                <span class="px-2.5 text-xs font-extrabold min-w-[24px] text-center">${qty}</span>
                <button type="button" onclick="updateCart(${item.id}, 1)" aria-label="Increase quantity" class="px-2.5 py-1.5 hover:bg-leaf-dark font-bold text-sm transition">+</button>
               </div>`;

        return `
            <article class="bg-cream-card rounded-2xl p-3.5 border border-cream-border shadow-2xs hover:shadow-md transition-shadow flex gap-3.5">
                <div class="flex-1 min-w-0">
                    <div class="flex items-center gap-2 mb-1 flex-wrap">
                        ${vegIcon}
                        <span class="text-[10px] font-bold uppercase tracking-wider text-stone-400 bg-stone-100 px-2 py-0.5 rounded-md">${getDishRegion(item)}</span>
                        ${getSpiceBadge(item.spice)}
                    </div>

                    <h3 class="font-extrabold text-stone-900 text-base leading-snug">${getDishTitle(item)}</h3>
                    <p class="text-xs font-semibold text-leaf mb-1">${getDishSubtitle(item)}</p>
                    <p class="text-xs text-stone-500 line-clamp-2 leading-relaxed mb-3">${getDishDesc(item)}</p>

                    <div class="flex items-center justify-between pt-1">
                        <span class="text-base font-extrabold text-stone-900">₹${item.price}</span>
                        ${actionControl}
                    </div>
                </div>

                <div class="w-24 h-24 rounded-2xl ${item.bgTone} border border-stone-200/70 flex flex-col items-center justify-center shrink-0 self-center relative overflow-hidden">
                    <span class="text-4xl drop-shadow-xs select-none" role="img" aria-label="${item.name}">${item.emoji}</span>
                    <span class="text-[9px] font-bold text-stone-500 mt-1.5 bg-white/80 px-2 py-0.5 rounded-full">${tr.minsSuffix(item.prepTime)}</span>
                </div>
            </article>
        `;
    }).join("");

    lucide.createIcons();
}

function calculateTotalsFromMap(itemMap) {
    let totalItems = 0;
    let subtotal = 0;
    let maxPrepTime = 10;

    Object.entries(itemMap).forEach(([id, qty]) => {
        const dish = MENU_ITEMS.find(d => d.id === Number(id));
        if (dish) {
            totalItems += qty;
            subtotal += dish.price * qty;
            if (dish.prepTime > maxPrepTime) maxPrepTime = dish.prepTime;
        }
    });

    const cgst = +(subtotal * 0.025).toFixed(2);
    const sgst = +(subtotal * 0.025).toFixed(2);
    const gst = Math.round(subtotal * 0.05);
    const grandTotal = subtotal + gst;

    return { totalItems, subtotal, cgst, sgst, gst, grandTotal, maxPrepTime };
}

window.updateCart = function(dishId, delta) {
    const current = state.cart[dishId] || 0;
    const next = current + delta;

    if (next <= 0) {
        delete state.cart[dishId];
    } else {
        state.cart[dishId] = next;
    }

    renderMenu();
    updateCartUI();
};

function updateCartUI() {
    const { totalItems, subtotal, gst, grandTotal } = calculateTotalsFromMap(state.cart);

    if (totalItems > 0) {
        floatingCartBar.classList.remove("translate-y-28", "opacity-0", "pointer-events-none");
        document.getElementById("cart-bar-count").textContent = totalItems;
        document.getElementById("cart-bar-total").textContent = `₹${grandTotal}`;
    } else {
        floatingCartBar.classList.add("translate-y-28", "opacity-0", "pointer-events-none");
        closeCartDrawer();
    }

    const cartEntries = Object.entries(state.cart);
    if (cartEntries.length === 0) {
        cartItemsList.innerHTML = `<p class="text-center text-xs text-stone-400 py-6">${state.lang === "ta" ? "உங்கள் தட்டு காலியாக உள்ளது." : "Your plate is empty."}</p>`;
    } else {
        cartItemsList.innerHTML = cartEntries.map(([id, qty]) => {
            const dish = MENU_ITEMS.find(d => d.id === Number(id));
            if (!dish) return "";
            const dotColor = dish.isVeg ? "bg-green-600" : "bg-red-600";
            const borderColor = dish.isVeg ? "border-green-600" : "border-red-600";

            return `
                <div class="bg-white p-3 rounded-2xl border border-cream-border flex items-center justify-between gap-3">
                    <div class="flex items-start gap-2.5 min-w-0">
                        <span class="w-3.5 h-3.5 mt-1 rounded-xs border ${borderColor} flex items-center justify-center shrink-0">
                            <span class="w-1.5 h-1.5 rounded-full ${dotColor}"></span>
                        </span>
                        <div class="min-w-0">
                            <div class="text-xs font-extrabold text-stone-800 truncate">${getDishTitle(dish)}</div>
                            <div class="text-[11px] text-stone-500">${getDishSubtitle(dish)}</div>
                            <div class="text-xs font-bold text-leaf mt-0.5">₹${dish.price * qty}</div>
                        </div>
                    </div>

                    <div class="flex items-center bg-cream border border-stone-200 rounded-xl overflow-hidden shrink-0">
                        <button type="button" onclick="updateCart(${dish.id}, -1)" class="px-2.5 py-1 text-stone-700 hover:bg-stone-200 font-bold text-sm">−</button>
                        <span class="px-2 text-xs font-extrabold text-stone-900">${qty}</span>
                        <button type="button" onclick="updateCart(${dish.id}, 1)" class="px-2.5 py-1 text-leaf hover:bg-stone-200 font-bold text-sm">+</button>
                    </div>
                </div>
            `;
        }).join("");
    }

    document.getElementById("bill-subtotal").textContent = `₹${subtotal}`;
    document.getElementById("bill-gst").textContent = `₹${gst}`;
    document.getElementById("bill-grand-total").textContent = `₹${grandTotal}`;
}

function openCartDrawer() {
    cartBackdrop.classList.remove("hidden");
    requestAnimationFrame(() => {
        cartBackdrop.classList.remove("opacity-0");
        cartDrawer.classList.remove("translate-y-full");
    });
}

function closeCartDrawer() {
    cartBackdrop.classList.add("opacity-0");
    cartDrawer.classList.add("translate-y-full");
    setTimeout(() => {
        cartBackdrop.classList.add("hidden");
    }, 300);
}

function startLiveDeliverySimulation() {
    if (state.deliveryTimer) clearInterval(state.deliveryTimer);
    state.deliveryStage = 0;
    updateLiveTrackerUI(true);

    state.deliveryTimer = setInterval(() => {
        const stages = t().stages;
        if (state.deliveryStage < stages.length - 1) {
            state.deliveryStage += 1;
            updateLiveTrackerUI(true);
        } else {
            clearInterval(state.deliveryTimer);
        }
    }, 7000);
}

function updateLiveTrackerUI(animate = false) {
    if (state.orderCount === 0) {
        menuLiveTracker.classList.add("hidden");
        return;
    }

    const tr = t();
    menuLiveTracker.classList.remove("hidden");
    if (animate) {
        menuLiveTracker.classList.remove("tracker-highlight");
        void menuLiveTracker.offsetWidth;
        menuLiveTracker.classList.add("tracker-highlight");
    }

    const stage = tr.stages[state.deliveryStage] || tr.stages[0];
    const sessionTotals = calculateTotalsFromMap(state.confirmedOrders);

    document.getElementById("tracker-status-title").textContent = stage.title;
    document.getElementById("tracker-tamil-sub").textContent = stage.tamil;
    document.getElementById("tracker-order-id").textContent = state.lastOrderId;
    document.getElementById("tracker-eta-badge").textContent = stage.eta;
    document.getElementById("tracker-progress-bar").style.width = stage.progress;

    const modalLiveText = document.getElementById("modal-live-status-text");
    if (modalLiveText) modalLiveText.textContent = `${tr.statusPrefix} ${stage.title}`;

    for (let i = 0; i < 4; i++) {
        const lbl = document.getElementById(`step-label-${i}`);
        if (i <= state.deliveryStage) {
            lbl.className = "text-leaf font-extrabold";
        } else {
            lbl.className = "text-stone-400";
        }
    }

    const pulseDot = document.getElementById("tracker-pulse-dot");
    if (state.deliveryStage === 3) {
        pulseDot.classList.remove("live-dot");
        trackerFastForwardBtn.classList.add("hidden");
    } else {
        pulseDot.classList.add("live-dot");
        trackerFastForwardBtn.classList.remove("hidden");
    }

    const payBadge = document.getElementById("tracker-payment-badge");
    if (state.isPaid) {
        payBadge.innerHTML = tr.paymentPaid(state.paymentMethod);
        trackerActionBtn.textContent = tr.viewTaxBillBtn;
        trackerActionBtn.className = "text-[11px] font-extrabold bg-turmeric text-stone-950 px-3 py-1 rounded-lg shadow-xs transition";
        document.getElementById("header-bill-label").textContent = tr.headerBillPaid;
    } else {
        payBadge.innerHTML = tr.paymentPending(`₹${sessionTotals.grandTotal}`);
        trackerActionBtn.textContent = tr.payBillBtn;
        trackerActionBtn.className = "text-[11px] font-extrabold bg-leaf hover:bg-leaf-dark text-white px-3 py-1 rounded-lg shadow-xs transition";
        document.getElementById("header-bill-label").textContent = tr.headerBillPending(`₹${sessionTotals.grandTotal}`);
    }
}

function handlePlaceOrder() {
    const { totalItems, maxPrepTime } = calculateTotalsFromMap(state.cart);
    if (totalItems === 0) return;

    Object.entries(state.cart).forEach(([id, qty]) => {
        state.confirmedOrders[id] = (state.confirmedOrders[id] || 0) + qty;
    });

    state.orderCount += 1;
    state.lastOrderId = `#NV-${Math.floor(1000 + Math.random() * 9000)}`;
    state.lastPrepTime = maxPrepTime;
    state.isPaid = false;

    const notes = document.getElementById("cooking-notes").value.trim();
    if (notes) state.lastNotes = notes;

    state.cart = {};
    document.getElementById("cooking-notes").value = "";
    renderMenu();
    updateCartUI();
    closeCartDrawer();

    startLiveDeliverySimulation();
    openKitchenReceiptModal(true);
}

function refreshReceiptModalText() {
    const tr = t();
    const sessionTotals = calculateTotalsFromMap(state.confirmedOrders);

    document.getElementById("receipt-order-id").textContent = state.lastOrderId;
    document.getElementById("receipt-table").textContent = `${tr.tableLabel} #${state.tableNumber.padStart(2, "0")}`;
    document.getElementById("receipt-prep-time").textContent = tr.minsRange(state.lastPrepTime);
    document.getElementById("receipt-session-count").textContent = tr.ordersCount(state.orderCount);
    document.getElementById("receipt-total").textContent = `₹${sessionTotals.grandTotal}`;

    const receiptItemsHtml = Object.entries(state.confirmedOrders).map(([id, qty]) => {
        const dish = MENU_ITEMS.find(d => d.id === Number(id));
        return `
            <div class="flex justify-between items-center text-stone-700">
                <span><strong class="text-stone-900">${qty}×</strong> ${getDishTitle(dish)}</span>
                <span class="font-bold">₹${dish.price * qty}</span>
            </div>
        `;
    }).join("");
    document.getElementById("receipt-items-list").innerHTML = receiptItemsHtml;

    const notesBox = document.getElementById("receipt-notes-box");
    if (state.lastNotes) {
        notesBox.classList.remove("hidden");
        document.getElementById("receipt-notes-text").textContent = state.lastNotes;
    } else {
        notesBox.classList.add("hidden");
    }
}

function openKitchenReceiptModal(autoClose = false) {
    if (state.autoCloseTimer) clearTimeout(state.autoCloseTimer);
    headerActiveBillBtn.classList.remove("hidden");
    refreshReceiptModalText();
    updateLiveTrackerUI(false);

    receiptModal.classList.remove("hidden");
    receiptModal.classList.add("flex");
    lucide.createIcons();

    if (autoClose) {
        autoCloseHint.classList.remove("hidden");
        state.autoCloseTimer = setTimeout(() => {
            receiptModal.classList.add("hidden");
            receiptModal.classList.remove("flex");
            autoCloseHint.classList.add("hidden");
            window.scrollTo({ top: 0, behavior: "smooth" });
            updateLiveTrackerUI(true);
        }, 2000);
    } else {
        autoCloseHint.classList.add("hidden");
    }
}

function openPaymentModal() {
    if (state.autoCloseTimer) clearTimeout(state.autoCloseTimer);
    const { grandTotal } = calculateTotalsFromMap(state.confirmedOrders);
    syncTableLabels();
    document.getElementById("pay-amount-display").textContent = `₹${grandTotal}`;

    receiptModal.classList.add("hidden");
    receiptModal.classList.remove("flex");

    paymentModal.classList.remove("hidden");
    paymentModal.classList.add("flex");
    lucide.createIcons();
}

document.querySelectorAll(".pay-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const selectedTab = btn.dataset.payTab;

        document.querySelectorAll(".pay-tab-btn").forEach(b => {
            b.classList.remove("bg-white", "text-leaf", "shadow-xs", "font-extrabold");
            b.classList.add("text-stone-600", "font-bold");
        });
        btn.classList.add("bg-white", "text-leaf", "shadow-xs", "font-extrabold");
        btn.classList.remove("text-stone-600", "font-bold");

        document.getElementById("pay-panel-upi").classList.toggle("hidden", selectedTab !== "upi");
        document.getElementById("pay-panel-card").classList.toggle("hidden", selectedTab !== "card");
        document.getElementById("pay-panel-cash").classList.toggle("hidden", selectedTab !== "cash");
    });
});

function refreshInvoiceModalText() {
    if (!lastInvoiceMeta) return;
    const tr = t();
    const { subtotal, cgst, sgst, grandTotal } = calculateTotalsFromMap(state.confirmedOrders);

    document.getElementById("inv-number").textContent = lastInvoiceMeta.invNum;
    document.getElementById("inv-datetime").textContent = lastInvoiceMeta.dateTime;
    document.getElementById("inv-table").textContent = `${tr.tableLabel} #${state.tableNumber.padStart(2, "0")}`;
    document.getElementById("inv-pay-mode").textContent = state.paymentMethod;
    document.getElementById("inv-txn-id").textContent = lastInvoiceMeta.txnId;

    document.getElementById("inv-items-list").innerHTML = Object.entries(state.confirmedOrders).map(([id, qty]) => {
        const dish = MENU_ITEMS.find(d => d.id === Number(id));
        return `
            <div class="flex justify-between items-start text-stone-700 border-b border-stone-100 pb-1.5">
                <div>
                    <div class="font-bold text-stone-900">${getDishTitle(dish)}</div>
                    <div class="text-[10px] text-stone-400">${qty} × ₹${dish.price}</div>
                </div>
                <span class="font-extrabold text-stone-900">₹${(dish.price * qty).toFixed(2)}</span>
            </div>
        `;
    }).join("");

    document.getElementById("inv-subtotal").textContent = `₹${subtotal.toFixed(2)}`;
    document.getElementById("inv-cgst").textContent = `₹${cgst.toFixed(2)}`;
    document.getElementById("inv-sgst").textContent = `₹${sgst.toFixed(2)}`;
    document.getElementById("inv-grand-total").textContent = `₹${grandTotal.toFixed(2)}`;
}

window.processPayment = function(paymentMethod) {
    state.isPaid = true;
    state.paymentMethod = paymentMethod;
    updateLiveTrackerUI(false);

    const now = new Date();
    const locale = state.lang === "ta" ? "ta-IN" : "en-IN";
    const dateStr = now.toLocaleDateString(locale, { day: "2-digit", month: "short", year: "numeric" });
    const timeStr = now.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });

    lastInvoiceMeta = {
        invNum: `INV-${now.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        dateTime: `${dateStr}, ${timeStr}`,
        txnId: `TXN${Math.floor(10000000 + Math.random() * 90000000)}`
    };

    refreshInvoiceModalText();

    paymentModal.classList.add("hidden");
    paymentModal.classList.remove("flex");

    finalBillModal.classList.remove("hidden");
    finalBillModal.classList.add("flex");
    lucide.createIcons();
};

// Event Listeners Setup
document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

tableSelector.addEventListener("change", (e) => {
    state.tableNumber = e.target.value;
    syncTableLabels();
    const newUrl = `${window.location.pathname}?table=${state.tableNumber}&lang=${state.lang}`;
    window.history.replaceState({}, "", newUrl);
});

searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    clearSearchBtn.classList.toggle("hidden", !state.searchQuery);
    renderMenu();
});

clearSearchBtn.addEventListener("click", () => {
    state.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    renderMenu();
});

vegToggleBtn.addEventListener("click", () => {
    state.vegOnly = !state.vegOnly;
    vegToggleBtn.setAttribute("aria-checked", String(state.vegOnly));

    if (state.vegOnly) {
        vegToggleBtn.classList.add("border-green-600", "bg-emerald-50");
        vegSwitchTrack.classList.replace("bg-stone-300", "bg-green-600");
        vegSwitchThumb.classList.add("translate-x-3");
    } else {
        vegToggleBtn.classList.remove("border-green-600", "bg-emerald-50");
        vegSwitchTrack.classList.replace("bg-green-600", "bg-stone-300");
        vegSwitchThumb.classList.remove("translate-x-3");
    }
    renderMenu();
});

document.getElementById("reset-filters-btn").addEventListener("click", () => {
    state.selectedCategory = "All";
    state.searchQuery = "";
    state.vegOnly = false;
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    vegToggleBtn.setAttribute("aria-checked", "false");
    vegToggleBtn.classList.remove("border-green-600", "bg-emerald-50");
    vegSwitchTrack.classList.replace("bg-green-600", "bg-stone-300");
    vegSwitchThumb.classList.remove("translate-x-3");
    renderCategoryPills();
    renderMenu();
});

openCartBtn.addEventListener("click", openCartDrawer);
closeCartBtn.addEventListener("click", closeCartDrawer);
cartBackdrop.addEventListener("click", closeCartDrawer);
placeOrderBtn.addEventListener("click", handlePlaceOrder);

newOrderBtn.addEventListener("click", () => {
    if (state.autoCloseTimer) clearTimeout(state.autoCloseTimer);
    receiptModal.classList.add("hidden");
    receiptModal.classList.remove("flex");
    window.scrollTo({ top: 0, behavior: "smooth" });
});

trackerViewItemsBtn.addEventListener("click", () => {
    openKitchenReceiptModal(false);
});

headerActiveBillBtn.addEventListener("click", () => {
    if (state.isPaid) {
        finalBillModal.classList.remove("hidden");
        finalBillModal.classList.add("flex");
    } else {
        openKitchenReceiptModal(false);
    }
});

trackerFastForwardBtn.addEventListener("click", () => {
    const stages = t().stages;
    if (state.deliveryStage < stages.length - 1) {
        state.deliveryStage += 1;
        updateLiveTrackerUI(true);
    }
});

trackerActionBtn.addEventListener("click", () => {
    if (state.isPaid) {
        finalBillModal.classList.remove("hidden");
        finalBillModal.classList.add("flex");
    } else {
        openPaymentModal();
    }
});

proceedToPayBtn.addEventListener("click", openPaymentModal);
closePaymentBtn.addEventListener("click", () => {
    paymentModal.classList.add("hidden");
    paymentModal.classList.remove("flex");
});

billBackToMenuBtn.addEventListener("click", () => {
    finalBillModal.classList.add("hidden");
    finalBillModal.classList.remove("flex");
    window.scrollTo({ top: 0, behavior: "smooth" });
});

finishSessionBtn.addEventListener("click", () => {
    if (state.deliveryTimer) clearInterval(state.deliveryTimer);
    if (state.autoCloseTimer) clearTimeout(state.autoCloseTimer);
    state.cart = {};
    state.confirmedOrders = {};
    state.orderCount = 0;
    state.lastNotes = "";
    state.isPaid = false;
    state.deliveryStage = 0;
    lastInvoiceMeta = null;

    headerActiveBillBtn.classList.add("hidden");
    menuLiveTracker.classList.add("hidden");

    finalBillModal.classList.add("hidden");
    finalBillModal.classList.remove("flex");
    renderMenu();
    updateCartUI();
});

window.addEventListener("DOMContentLoaded", () => {
    initTableDetection();
    initLanguage();
    lucide.createIcons();
});
