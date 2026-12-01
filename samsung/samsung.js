const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});


document.addEventListener('DOMContentLoaded', function() {
  const skinCareLink = document.querySelector('.nav-item.dropdown > a');
  if(skinCareLink){
    skinCareLink.addEventListener('click', function(e){
        if(window.innerWidth <= 850) {
            e.preventDefault();
            const parentLi = this.parentElement;
            parentLi.classList.toggle('open-skin');
        }
    });
  }
  const accHeaders = document.querySelectorAll('.acc-header');
  accHeaders.forEach(header => {
    header.addEventListener('click', function() {
        if(window.innerWidth <= 850){
            const group = this.parentElement;
            const body = group.querySelector('.acc-body');
            if(group.classList.contains('active')){
                group.classList.remove('active');
                body.style.maxHeight = null;
            } else {
                group.classList.add('active');
                body.style.maxHeight = body.scrollHeight + "px";
            }
        }
    });
  });
});









document.addEventListener('DOMContentLoaded', function() {
  const skinCareLink11 = document.querySelector('.nav-item11.dropdown11 > a');
  if(skinCareLink11){
    skinCareLink11.addEventListener('click', function(e){
        if(window.innerWidth <= 850) {
            e.preventDefault();
            const parentLi11 = this.parentElement;
            parentLi11.classList.toggle('open-skin11');
        }
    });
  }
  const accHeaders11 = document.querySelectorAll('.acc-header11');
  accHeaders11.forEach(header => {
    header.addEventListener('click', function() {
        if(window.innerWidth <= 850){
            const group11 = this.parentElement;
            const body11 = group11.querySelector('.acc-body11');
            if(group11.classList.contains('active')){
                group11.classList.remove('active');
                body11.style.maxHeight = null;
            } else {
                group11.classList.add('active');
                body11.style.maxHeight = body11.scrollHeight + "px";
            }
        }

    });
  });
});




document.addEventListener('DOMContentLoaded', function() {
  const skinCareLink12 = document.querySelector('.nav-item12.dropdown12 > a');
  if(skinCareLink12){
    skinCareLink12.addEventListener('click', function(e){
        if(window.innerWidth <= 850) {
            e.preventDefault();
            const parentLi12 = this.parentElement;
            parentLi12.classList.toggle('open-skin12');
        }
    });
  }
  const accHeaders12 = document.querySelectorAll('.acc-header12');
  accHeaders12.forEach(header => {
    header.addEventListener('click', function() {
        if(window.innerWidth <= 850){
            const group12 = this.parentElement;
            const body12 = group12.querySelector('.acc-body12');
            if(group12.classList.contains('active')){
                group12.classList.remove('active');
                body12.style.maxHeight = null;
            } else {
                group12.classList.add('active');
                body12.style.maxHeight = body12.scrollHeight + "px";
            }
        }
    });
  });
});



document.addEventListener('DOMContentLoaded', function() {
  const skinCareLink13 = document.querySelector('.nav-item13.dropdown13 > a');
  if(skinCareLink13){
    skinCareLink13.addEventListener('click', function(e){
        if(window.innerWidth <= 850) {
            e.preventDefault();
            const parentLi13 = this.parentElement;
            parentLi13.classList.toggle('open-skin13');
        }
    });
  }
  const accHeaders13 = document.querySelectorAll('.acc-header13');
  accHeaders13.forEach(header => {
    header.addEventListener('click', function() {
        if(window.innerWidth <= 850){
            const group13 = this.parentElement;
            const body13 = group13.querySelector('.acc-body13');
            if(group13.classList.contains('active')){
                group13.classList.remove('active');
                body13.style.maxHeight = null;
            } else {
                group13.classList.add('active');
                body13.style.maxHeight = body13.scrollHeight + "px";
            }
        }
    });
  });
});



document.addEventListener('DOMContentLoaded', function() {
  const skinCareLink14 = document.querySelector('.nav-item14.dropdown14 > a');
  if(skinCareLink14){
    skinCareLink14.addEventListener('click', function(e){
        if(window.innerWidth <= 850) {
            e.preventDefault();
            const parentLi14 = this.parentElement;
            parentLi14.classList.toggle('open-skin14');
        }
    });
  }
  const accHeaders14 = document.querySelectorAll('.acc-header14');
  accHeaders14.forEach(header => {
    header.addEventListener('click', function() {
        if(window.innerWidth <= 850){
            const group14 = this.parentElement;
            const body14 = group14.querySelector('.acc-body14');
            if(group14.classList.contains('active')){
                group14.classList.remove('active');
                body14.style.maxHeight = null;
            } else {
                group14.classList.add('active');
                body14.style.maxHeight = body14.scrollHeight + "px";
            }
        }
    });
  });
});

document.addEventListener('DOMContentLoaded', function() {
  const skinCareLink15 = document.querySelector('.nav-item15.dropdown15 > a');
  if(skinCareLink15){
    skinCareLink15.addEventListener('click', function(e){
        if(window.innerWidth <= 850) {
            e.preventDefault();
            const parentLi15 = this.parentElement;
            parentLi15.classList.toggle('open-skin15');
        }
    });
  }
  const accHeaders15 = document.querySelectorAll('.acc-header15');
  accHeaders15.forEach(header => {
    header.addEventListener('click', function() {
        if(window.innerWidth <= 850){
            const group15 = this.parentElement;
            const body15 = group15.querySelector('.acc-body15');
            if(group15.classList.contains('active')){
                group15.classList.remove('active');
                body15.style.maxHeight = null;
            } else {
                group15.classList.add('active');
                body15.style.maxHeight = body15.scrollHeight + "px";
            }
        }
    });
  });
});

document.addEventListener('DOMContentLoaded', function() {
  const skinCareLink16 = document.querySelector('.nav-item16.dropdown16 > a');
  if(skinCareLink16){
    skinCareLink16.addEventListener('click', function(e){
        if(window.innerWidth <= 850) {
            e.preventDefault();
            const parentLi16 = this.parentElement;
            parentLi16.classList.toggle('open-skin16');
        }
    });
  }
  const accHeaders16 = document.querySelectorAll('.acc-header16');
  accHeaders16.forEach(header => {
    header.addEventListener('click', function() {
        if(window.innerWidth <= 850){
            const group16 = this.parentElement;
            const body16 = group16.querySelector('.acc-body16');
            if(group16.classList.contains('active')){
                group16.classList.remove('active');
                body16.style.maxHeight = null;
            } else {
                group16.classList.add('active');
                body16.style.maxHeight = body16.scrollHeight + "px";
            }
        }
    });
  });
});

document.addEventListener('DOMContentLoaded', function() {
  const skinCareLink17 = document.querySelector('.nav-item17.dropdown17 > a');
  if(skinCareLink17){
    skinCareLink17.addEventListener('click', function(e){
        if(window.innerWidth <= 850) {
            e.preventDefault();
            const parentLi17 = this.parentElement;
            parentLi17.classList.toggle('open-skin17');
        }
    });
  }
  const accHeaders17 = document.querySelectorAll('.acc-header17');
  accHeaders17.forEach(header => {
    header.addEventListener('click', function() {
        if(window.innerWidth <= 850){
            const group17 = this.parentElement;
            const body17 = group17.querySelector('.acc-body17');
            if(group17.classList.contains('active')){
                group17.classList.remove('active');
                body17.style.maxHeight = null;
            } else {
                group17.classList.add('active');
                body17.style.maxHeight = body17.scrollHeight + "px";
            }
        }
    });
  });
});
document.querySelectorAll('[class*="acc-body"] a').forEach(link => {
    link.addEventListener('click', () => {
        if(window.innerWidth <= 850){
            document.getElementById('mobile-menu').classList.remove('active');
        }
    });
});

let filteredProduct = [];
let allProducts = [];
let currentPage = 1;
const itemsPerPage = [14, 11, 14, 13, 12, 14, 14, 13, 16, 16, 15, 14, 14, 16, 15, 16, 16,16,16,16,20,16,16];
async function loadProducts(){
    try{
        const response = await fetch('data.json');
       allProducts = await response.json();
    } catch (error){
        console.error("خطأ في تحميل الملف JSON:", error);
    }
}
function displayPage(page){
    if(typeof pushAppHistory === 'function'){
        pushAppHistory('filter', page);
    }
    currentPage = page;
    const container = document.getElementById('products-grid');
    if(!container || !Array.isArray(allProducts) || allProducts.length === 0) return;
    let startIndex = 0;
    for(let i = 0; i < page - 1; i++){
        startIndex += itemsPerPage[i] || 12;
    }
    const currentSize = itemsPerPage[page - 1] || 12;
    const endIndex = startIndex + currentSize;
    const paginatedItems = productsData.slice(startIndex, endIndex);
    renderProducts(paginatedItems);
    setupPagination(productsData.length);
}
function renderProducts(products, targetContainerId = 'products-grid'){
    const container = document.getElementById(targetContainerId);
    if(!container) return;
    container.innerHTML = '';
    products.forEach((item, index)=> {
        const isLiked = wishlist.map(String).includes(String(item.id));
        const cartItem = cart.find(cartItem => cartItem.id == item.id);
        const currentQty = cartItem ? cartItem.qty : 0;
    if(item.hasOptions){
          actionButtonHTML = `<button class="choose-options-btn00" onclick='openOptionModal(${JSON.stringify(item)})'>Choose options عرض الخيارات</button>`;
    }else if(item.isSoldOut){
        actionButtonHTML = `<button class="sold-out-btn00" disabled>Sold out نافذه</button>`;
    }else{
         actionButtonHTML = `
        <div class="puantity-counter00">
        <button class="qty-btn00" onclick="handleMinusClick(this, ${item.id})">-</button>
        <span class="qty-val00">${currentQty}</span>
        <button class="qty-btn00" onclick="handlePlusClick(this, ${item.id})">+</button>
        </div>`;
    }
        let badgeHTML = '';
        if(item.isNew){
            badgeHTML += `<span class="badge-new00">NEW</span>`;
        }
        if(item.isSoldOut){
            badgeHTML += `<span class="badge-sold-out00">Sold out نافذه</span>`;
        }else if(item.isOnSale){
            badgeHTML += `<span class="badge-sale00">Sale خصم</span>`;
        }
        const priceHTML = (item.isOnSale && item.oldPrice)
        ? `<span class="old-price00">${item.oldPrice}</span> <span class="current-price00">${item.price}</span>`
        : `<span class="current-price00">${item.price}</span>`;
        let homeRibbonHTML = '';
        if((targetContainerId === 'home-products-grid'  || targetContainerId === 'products-grid') && item.showRibbon){
            homeRibbonHTML = `<div class="home-sale-ribbon">${item.discountText || 'SALE'}</div>`;
        }
        const cardHTML = `
        <div class="product-card00" id="${item.id}" data-product-id="${item.id}" style="animation-delay: ${index * 0.15}s;">
        <div class="product-img-box00">
        ${homeRibbonHTML}
        ${badgeHTML}
        <button class="wishlist-btn00 ${isLiked ? 'active' : ''}" data-id="${item.id}"
        onclick="toggleHeart(${item.id}, this)">
        <i class="fa-${isLiked ? 'solid' : 'regular'} fa-heart"></i>
        </button>
        <a href="product.html?id=${item.id}">
        <img src="${item.image}" alt="${item.title}" class="main-img"/>
        <img src="${item.hoverImage}" alt="${item.title}" class="hover-img"/>
        </a>
        </div>
        <div class="product-datails00">
        <h3 class="product-name00">${item.title}</h3>
        <span class="product-brand-name00">${item.brand}</span>
        <div class="product-price-val00">${priceHTML}</div>
        </div>
        <div class="product-card-footer00">
        ${actionButtonHTML}
        </div>
        </div>
        `;
        container.insertAdjacentHTML('beforeend', cardHTML);
    });
}
document.addEventListener('DOMContentLoaded', () =>{
    if(typeof updateBadge === 'function'){
        updateBadge();
    }
});
function navigatePageWithOverlay(targetPage){
    if(window.__pageTransitionBusy) return;
    window.__pageTransitionBusy = true;
    let overlayBtn = document.getElementById('page-transition-overlay');
    if(!overlayBtn){
        overlayBtn = document.createElement('div');
        overlayBtn.id = 'page-transition-overlay';
        overlayBtn.className = 'page-transition-overlay';
        document.body.appendChild(overlayBtn);
    }
    overlayBtn.classList.add('is-active');
    setTimeout(() => {
        displayPage(targetPage);
        overlayBtn.classList.remove('is-active');
        window.__pageTransitionBusy = false;
        window.scrollTo({top: 0, behavior: 'auto'});
    }, 1000);
}
function setupPagination(totalItems){
    const paginationContaner = document.getElementById('pagination');
    if(!paginationContaner) return;
    paginationContaner.innerHTML= '';
    let accumulated = 0;
    let pageCount = 0;
    while(accumulated < totalItems){
        const sizeForThisPage = itemsPerPage[pageCount] || 12;
        accumulated += sizeForThisPage;
        pageCount++;
    }
    if(pageCount <= 1) return;
    const prevBtn = document.createElement('button');
    prevBtn.className = 'page-nav-btn';
    prevBtn.innerHTML = '&#10094;';
    prevBtn.disabled = (currentPage === 1);
    prevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if(currentPage > 1){
            navigatePageWithOverlay(currentPage - 1);
            //window.scrollTo({top: 0, behavior: 'smooth'});
        }
    });
    paginationContaner.appendChild(prevBtn);
    let startIndex = Math.max(1, currentPage - 1);
    let endIndex = startIndex + 3;
    if(endIndex > pageCount){
        endIndex = pageCount;
        startIndex = Math.max(1, endIndex - 3);
    }
    if(endIndex === pageCount && startIndex > 1){
        const dotsStart = document.createElement('span');
        dotsStart.className = 'pagination-dots';
        dotsStart.innerText = '...';
        paginationContaner.appendChild(dotsStart);
    }
    for(let i = startIndex; i <= endIndex; i++){
        const btn = document.createElement('button');
        btn.className = `page-btn ${i === currentPage ? 'active' : ''}`;
        btn.innerText = i;
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if(i !== currentPage){
                navigatePageWithOverlay(i);
            }
            //window.scrollTo({top: 0, behavior: 'smooth'});
        });
        paginationContaner.appendChild(btn);
    }
    if(endIndex < pageCount){
        const dotsEnd = document.createElement('span');
        dotsEnd.className = 'pagination-dots';
        dotsEnd.innerText = '...';
        paginationContaner.appendChild(dotsEnd);
    }
    const nextBtn = document.createElement('button');
    nextBtn.className = 'page-nav-btn';
    nextBtn.innerHTML = '&#10095;';
    nextBtn.disabled = (currentPage === pageCount);
    nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if(currentPage < pageCount){
            navigatePageWithOverlay(currentPage + 1);
            //window.scrollTo({top: 0, behavior: 'smooth'});
        }
    });
    paginationContaner.appendChild(nextBtn);
}
document.addEventListener('DOMContentLoaded', ()=> {
    loadProducts();
    const removeBtn = document.getElementById('remove-all-btn');
    if(removeBtn){
        removeBtn.addEventListener('click', (e) => {
            e.preventDefault();
    if(removeBtn.dataset.loading === 'true') return;
    removeBtn.dataset.loading = 'true';
    const originalHTML = removeBtn.innerHTML;
    removeBtn.classList.add('is-loading');
    removeBtn.innerHTML = `<span class="remove-all-spinner" aria-hidden="true"></span>`;
    setTimeout(() => {
        removeAllFilters();
        removeBtn.innerHTML = originalHTML;
        removeBtn.classList.remove('is-loading');
        removeBtn.dataset.loading = 'false';
    }, 2000);
        });
    }
});



let wishlist = JSON.parse(localStorage.getItem('my-wishlist')) || [];
function updateBadge(){
    const badge = document.getElementById('wishlist-badge');
    if(!badge) return;
    badge.innerText = wishlist.length;
    badge.classList.toggle('show', wishlist.length > 0);
}
document.addEventListener('DOMContentLoaded', () =>{
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    if(!productId) return;
    let wishlist = JSON.parse(localStorage.getItem('my-wishlist')) || [];
    const isLiked = wishlist.includes(String(productId));
    const container = document.getElementById('product-wishlist-container');
    if(!container) return;
    let initialLikes = 0 ;
    container.innerHTML = `
    <div class="wishlist-link" style="cursor:pointer; display:inline-flex; align-items:center; gap:6px;" onclick="toggleProductPageHeart('${productId}', this)">
    <i class="${isLiked ? 'fa-solid' : 'fa-regular'} fa-heart" id="product-page-heart-icon" style="${isLiked ? 'color:#000; font-size:20px;' : ''}"></i>
    <span id="product-page-count">${initialLikes + (isLiked ? 1 : 0)}</span>
    </div>
    `;
});
function toggleProductPageHeart(productId, element){
    let wishlist = JSON.parse(localStorage.getItem('my-wishlist')) || [];
    const cleanId = String(productId);
    const index = wishlist.indexOf(cleanId);
    const heartIcon = element.querySelector('i');
    const countSpan = element.querySelector('span');
    let currentCount = countSpan ? parseInt(countSpan.innerText) || 120 : 120;
    if(index > -1){
        wishlist.splice(index, 1);
        currentCount -= 1;
    if(heartIcon){
        heartIcon.className = 'fa-regular fa-heart';
        heartIcon.style.color = '';
    }
    }else{
        wishlist.push(cleanId);
        currentCount += 1;
    if(heartIcon){
        heartIcon.className = 'fa-solid fa-heart';
        heartIcon.style.color = '#000';
        }
    }
    if(countSpan) countSpan.innerText = currentCount;
    localStorage.setItem('my-wishlist', JSON.stringify(wishlist));
    if(typeof updateBadge === 'function'){
        updateBadge();
    }
}
function filterProudcts(){
    const inStockChecked = document.getElementById('filter-in-stock')?.checked;
    const outOfStockChecked = document.getElementById('filter-out-of-stock')?.checked;
    if(!inStockChecked && !outOfStockChecked){
       filteredProduct = [...allProducts];
       if(typeof productsData !== 'undefined'){
        productsData = [...allProducts];
       }
       displayPage(1);
        return;
    }
    filteredProduct = allProducts.filter(item => {
        const isOut = item.isSoldOut === true;
        if(inStockChecked){
            return !isOut;
        }
        if(outOfStockChecked){
            return isOut;
        } 
        return true;
    });
    if(typeof productsData !== 'undefined'){
        productsData = [...filteredProduct];
    }
    displayPage(1);
}


function handleCheckboxChange(type){
    const inStockBox = document.getElementById('filter-in-stock');
    const outOfStockBox = document.getElementById('filter-out-of-stock');
    if(!inStockBox || !outOfStockBox) return

    if(type === 'in' && inStockBox.checked){
        outOfStockBox.checked = false;
    }else if(type ==='out' && outOfStockBox.checked){
        inStockBox.checked = false;
    }
    const homeGrid = document.getElementById('home-products-grid');
    const isHomeActive = homeGrid && window.getComputedStyle(homeGrid).display !== 'none';
    if(isHomeActive){
        if(!window.allHomeProducts) return;
        const inChecked = inStockBox.checked;
        const outChecked = outOfStockBox.checked;

        if(!inChecked && !outChecked){
            window.filteredHomeProducts = [...window.allHomeProducts];
        } else{
            window.filteredHomeProducts = window.allHomeProducts.filter(item => {
                const isOuts = item.isSoldOut === true || item.isSoldOut === "true";
                if(inChecked){
                     return !isOuts;
                }
                if(outChecked){
                     return isOuts;
                };
                return true;
            });
        }
        displayHomePage(1);
    }else{
        filterProudcts();
    }
    
}


let isProcessing = false;
function toggleHeart(id, element){
    if(isProcessing) return;
    isProcessing = true;
    const toast = document.getElementById('toast-notification');
    const progressBar = document.getElementById('toast-progress');
    const toastContent = document.getElementById('toast-content');
    const toastText = document.getElementById('toast-text');
    const cleanId = String(id);
    const index = wishlist.findIndex(item => String(item) === cleanId);
    const isAdding = (index === -1);

    progressBar.style.transition = 'none';
    progressBar.style.width = '0%';
    toastContent.classList.remove('show-text');
    toast.classList.add('active');
    setTimeout(() => {
        progressBar.style.transition = 'width 2s linear';
        progressBar.style.width = '100%';
    }, 50);
    setTimeout(() => {
        toastText.innerText = isAdding ? "Item Saved" : "Item Removed";
        toastContent.classList.add('show-text');
        const icon = element.querySelector('i');
    if(isAdding){
       if(!wishlist.map(String).includes(cleanId)){
        wishlist.push(cleanId);
       }
        element.classList.add('active');
        if(icon){
            icon.classList.remove('fa-regular');
            icon.classList.add('fa-solid');
        }
    }else{
        wishlist.splice(index, 1);
        element.classList.remove('active');
        if(icon){
            icon.classList.remove('fa-solid');
            icon.classList.add('fa-regular');
        }
    }
    localStorage.setItem('my-wishlist', JSON.stringify(wishlist));
    updateBadge();
    }, 850);
    setTimeout(() => {
        toast.classList.remove('active');
        isProcessing = false;
    }, 2500);
}
function openWishlistDrawer(){
    renderWishlistDrawer();
    document.getElementById('wishlist-drawer').classList.add('open');
    document.getElementById('wishlist-overlay').classList.add('active');
}
function closeWishlistDrawer(){
    document.getElementById('wishlist-drawer').classList.remove('open');
    document.getElementById('wishlist-overlay').classList.remove('active');
}


function renderWishlistDrawer(){
    const container = document.getElementById('wishlist-drawer-items');
    const countSpan = document.getElementById('drawer-item-count');
    const titleHeader = document.getElementById('other-items-title');
    const uniqueWishlist = [...new Set(wishlist.map(id => String(id)))];
    const savedItems = wishlist.map(id => allProducts.find(item => String(item.id) === String(id))).filter(Boolean);
    countSpan.innerText = savedItems.length > 0 ? `(${savedItems.length})` : '';
    titleHeader.innerText = `Other items in my Wishlist ${savedItems.length > 0 ? `(${savedItems.length})` : ''}`;
    if(savedItems.length === 0){
        container.innerHTML = `
        <div class="empty-wishlist-view">
        <i class="fa-solid fa-heart" style="font-size: 30px ; color: #e63946; margin-bottom: 8px;"></i>
        <p>Your wishlist is empty</p>
        <span>Add more items to this wishlist and see them here</span>
        </div>
        `;
    } else{
        container.innerHTML = savedItems.map(item => `
            <div class="drawer-product-card">
            <button class="remove-item-btn" onclick="removeFromWishlistDrawer(${item.id})" title="Remove">
            <i class="fa-regular fa-trash-can"></i>
            </button>
            <img src="${item.image}" alt="${item.title}"/>
            <div class="drawer-product-info">
            <p class="price">${item.price}</p>
            <p class="title">${item.title}</p>
            <button class="add-to-cart-drawer-btn">Add To Cart</button>
            </div>
            </div>
            `).join('');
    }
}

function removeFromWishlistDrawer(id){
    const cleanId = String(id);
    const index = wishlist.findIndex(item => String(item) === cleanId);
    if(index !== -1){
        wishlist.splice(index, 1);
        localStorage.setItem('my-wishlist', JSON.stringify(wishlist));
        updateBadge();
        renderWishlistDrawer();
    const allHearts = document.querySelectorAll('.wishlist-btn00');
      allHearts.forEach(btn => {
        const onclickAttr = btn.getAttribute('onclick') || '';
        const dataId = btn.getAttribute('data-id') || '';
       if(dataId === cleanId || onclickAttr.includes(`toggleHeart(${cleanId})`)){
        btn.classList.remove('active');
        const icon = btn.querySelector('i');
        if(icon){
            icon.className = 'fa-regular fa-heart';
        }
       }
      });
    }
}



document.addEventListener('DOMContentLoaded', () => {
    const headerHeartBtn = document.getElementById('wishlist-icon-btn');
    if(headerHeartBtn){
        headerHeartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openWishlistDrawer();
        });
    }
});


let activeFilters = {
    inStock: true,
    outOfStock: false,
    minPrice: null,
    maxPrice: null
};
function updateActiveFiltersUI(){
    const container = document.getElementById('active-filters-container');
    if(!container) return;
    if(!activeFilters.inStock && !activeFilters.outOfStock && !activeFilters.minPrice && !activeFilters.maxPrice){
        container.style.display = 'flex';
        return;
    }
    container.style.display = 'flex';
    let pillsHTML = '';
    if(activeFilters.inStock){
        pillsHTML += `
        <div class="filter-pill">
        Availability: In stock
        <button onclick="removeSingleFilter('inStock')">&times;</button>
        </div>`;
    }
    if(activeFilters.outOfStock){
        pillsHTML += `
        <div class="filter-pill">
         Availability: Out of stock
         <button onclick="removeSingleFilter('outOfStock')">&times;</button>
        </div>`;
    }
    pillsHTML += `<button class="remove-all-btn" onclick="removeAllFilters()">Remove all</button>`;
    container.innerHTML = pillsHTML;
}
function removeSingleFilter(filterType){
    if(filterType === 'inStock'){
        activeFilters.inStock = false;
        const check = document.getElementById('in-stock-check');
        if(check) check.checked = false;
    } else if(filterType === 'outOfStock'){
        activeFilters.outOfStock = false;
        const check = document.getElementById('out-of-stock-check');
        if(check) check.checked = false;
    }
    updateActiveFiltersUI();
    applyFiltersAndRender();
}


function removeAllFilters(){
    const homeGrid = document.getElementById('home-products-grid');
    const homePagination = document.getElementById('home-pagination');
    const filterGrid = document.getElementById('products-grid');
    const filterPagination = document.getElementById('pagination');

    const removeBtnDesktop = document.getElementById('remove-all-btn');
    const removeBtnMobile = document.getElementById('remove-all-btn-mobile');
    const backBtn = document.getElementById('back-to-home-btn');

    if(homeGrid) homeGrid.style.display = 'none';
    if(homePagination) homePagination.style.display = 'none';
    if(removeBtnDesktop) removeBtnDesktop.style.display = 'none';
    if(removeBtnMobile) removeBtnMobile.style.display = 'none';
    
    if(filterGrid) filterGrid.style.display = 'grid';
    if(filterPagination) filterPagination.style.display = 'flex';
    if(backBtn) backBtn.style.display = 'inline-block';

    activeFilters.inStock = false;
    activeFilters.outOfStock = false;
    activeFilters.minPrice = null;
    activeFilters.maxPrice = null;
    const inStockCheck = document.getElementById('in-stock-check');
    const outOfStockCheck = document.getElementById('out-of-stock-check');
    if(inStockCheck) inStockCheck.checked = false;
    if(outOfStockCheck) outOfStockCheck.checked = false;
    if(typeof updateActiveFiltersUI === 'function') updateActiveFiltersUI();
    if(typeof closeFilterDrawer === 'function') closeFilterDrawer();
    productsData = [...allProducts];
    if(typeof displayPage === 'function'){
        displayPage(1);
    }
}
function showHomePage(){
const homeGrid = document.getElementById('home-products-grid');
const homePagination = document.getElementById('home-pagination');
const filterGrid = document.getElementById('products-grid');
const filterPagination = document.getElementById('pagination');

const removeBtnDesktop = document.getElementById('remove-all-btn');
const removeBtnMobile = document.getElementById('remoe-all-btn-mobile');
const backBtn = document.getElementById('back-to-home-btn');

if(filterGrid) filterGrid.style.display = 'none';
if(filterPagination) filterPagination.style.display = 'none';
if(backBtn) backBtn.style.display = 'none';
if(homeGrid) homeGrid.style.display = 'grid';
if(homePagination) homePagination.style.display = 'flex';
if(removeBtnDesktop) removeBtnDesktop.style.display = 'inline-block';
if(removeBtnMobile) removeBtnMobile.style.display = 'inline-block';
if(typeof displayHomePage === 'function'){
    displayHomePage(1);
}
}







function handleMobileFilterCheng(type, element){
    const inBox = document.getElementById('in-stock-check');
    const outBox = document.getElementById('out-of-stock-check');
    if(element){
        if(type === 'in' && element.checked && outBox){
        outBox.checked = false;
    } else if(type === 'out' && element.checked && inBox){
        inBox.checked = false;
    }
    }
   const homeGrid = document.getElementById('home-products-grid');
   const isHomeActive = homeGrid && window.getComputedStyle(homeGrid).display !== 'none';
   if(isHomeActive && typeof window.allHomeProducts !== 'undefined'){
    if(inBox && inBox.checked){
        window.filteredHomeProducts = window.allHomeProducts.filter(product => {
            const isOut = product.isSoldOut === true || product.isSoldOut === "true" || product.isSoldOut == 1;
            return !isOut;
        });
    }else if(outBox && outBox.checked){
         window.filteredHomeProducts = window.allHomeProducts.filter(product => {
             const isOut = product.isSoldOut === true || product.isSoldOut === "true" || product.isSoldOut == 1;
             return isOut;
         });
    }else{
        window.filteredHomeProducts = [...window.allHomeProducts];
    }
    if(typeof displayHomePage === 'function'){
        displayHomePage(1);
    }
   }
   else{
    if(typeof allProducts !== 'undefined' && Array.isArray(allProducts)){
        if((!inBox || !inBox.checked) && (!outBox || !outBox.checked)){
            if(typeof filteredProduct !== 'undefined') filteredProduct = [...allProducts];
            if(typeof productsData !== 'undefined') productsData = [...allProducts];
            if(typeof displayPage === 'function'){
                displayPage(1);
            }else if(typeof renderProducts === 'function'){
                const productGrid = document.getElementById('products-grid');
                if(productGrid) productGrid.innerHTML = '';
                renderProducts(allProducts);
            }
            return;
        }
        let tempFiltered = allProducts.filter(item => {
            const isOut = item.isSoldOut === true || item.isSoldOut === "true" || item.isSoldOut == 1;
            if(inBox && inBox.checked){
                return !isOut;
            }
            if(outBox && outBox.chscked){
                return isOut;
            }
            return true;
        });
        if(typeof filteredProduct !== 'undefined'){
            filteredProduct = [...tempFiltered];
        }
        if(typeof productsData !== 'undefined'){
            productsData = [...tempFiltered];
        }
        const productGrid = document.getElementById('products-grid');
            if(productGrid) productGrid.innerHTML = '';

            if(typeof displayPage === 'function'){
                displayPage(1);
            }else if(typeof renderProducts === 'function'){
                renderProducts(tempFiltered);
            }
    }
   }
}



function applyFiltersAndRender(){
    if(typeof allProducts === 'undefined') return;
    let filtered = allProducts.filter(product => {
        if(!activeFilters.inStock && !activeFilters.outOfStock) return true;
        if(activeFilters.inStock && product.inStock) return true;
        if(activeFilters.outOfStock && !product.inStock) return true;
        return false;
    });
    if(typeof renderProducts === 'function'){
        renderProducts(filtered);
    }
}
function openFilterDrawer(){
    const drawer = document.getElementById('filter-drawer');
    const overlay = document.getElementById('filter-overlay');
    if(drawer && overlay){
        drawer.classList.add('open');
        overlay.classList.add('active');
        switchFilterView('main');
    }
}
function closeFilterDrawer(){
    const drawer = document.getElementById('filter-drawer');    const overlay = document.getElementById('filter-overlay');
    if(drawer && overlay){
        drawer.classList.remove('open');
        overlay.classList.remove('active');
    }
}
function switchFilterView(viewName){
    document.querySelectorAll('.filter-view').forEach(view => {
        view.classList.remove('active');
    });
    const targetView = document.getElementById(`filter-${viewName}-view`);
    if(targetView){
        targetView.classList.add('active');
    }
}
let currentVariants = [];
function openOptionModal(productData){
if(!productData) return;

document.getElementById('modal-product-title').innerText = productData.title;
let initialPrice = productData.price;
if(productData.variants && productData.variants.length > 0){
    initialPrice = productData.variants[0].price;
}
document.getElementById('modal-product-price').innerText = initialPrice;
document.getElementById('modal-product-img').src = productData.image;
if(productData.variants && productData.variants.length > 0){
    currentVariants = productData.variants.map(v => ({
        ...v,
        quantity: 0
    }));
} else{
    currentVariants = [];
}
renderModalVariants();
const modal = document.getElementById('options-modal');
if(modal){
    modal.classList.add('active');
    modal.style.display = 'flex';
}    
}
function renderModalVariants(){
    const container1 = document.getElementById('modal-options-list');
    if(!container1) return;

    let totalItemsCount = 0;
    let overallSubtotal = 0;
    container1.innerHTML = currentVariants.map((v, index) => {
        const rawPrice = typeof v.price === 'number'
        ? v.price
        : parseFloat(String(v.price).replace(/[^0-9.]/g, '')) || 0;
        const rawOldPrice = (v.oldPrice) ? parseFloat(String(v.oldPrice).replace(/[^0-9.]/g, '')) : 0;
        const qty = v.quantity || 0;
        const itemTotal = rawPrice * qty;
        totalItemsCount += qty;
        overallSubtotal += itemTotal;
        let quantityColHTML = '';
        if(v.variantSoldOut === true){
            quantityColHTML = `<span class="modal-sold-out-text">Sold out نافذه</span>`;
        }else{
        const deleteButtonHTML = qty > 0
        ? `<button class="delete-icon-btn" onclick="handleQtyReset(${index})" title="حذف">
        <i class="fa-regular fa-trash-can"></i>
        </button>`
        : '';
        quantityColHTML = `
        <div class="quantity-counter123">
        <button class="qty-btn123" onclick="handleQtyChange(${index}, -1)">-</button>
        <span class="qty-val123">${qty}</span>
        <button class="qty-btn123" onclick=" handleQtyChange(${index}, 1)">+</button>
        </div>
         ${deleteButtonHTML}
        `;
        }
        return`
         <div class="option-item">
        <div class="variant-info">
        <img src="${v.image}" alt="${v.name}">
        <div>
        <div class="variant-name">${v.name}</div>
        <small class="variant-sku">${v.sku || ''}</small>
        </div>
        </div>
        <div class="quantity-col">
        ${quantityColHTML}
        </div>
        <div class="variant-price">
        ${rawOldPrice > 0 ? `<span style="text-decoration:line-through; color:#888; font-size:12px;
             margin-right:6px;">${rawOldPrice.toLocaleString()}IQD</span>` : ''}
        ${rawPrice.toLocaleString()} IQD/ea
        </div>
        <div class="variant-total">${itemTotal.toLocaleString()} IQD</div>
        </div>
        `;
    }).join('');
    document.querySelector('.total-items').innerText = `${totalItemsCount} Total items`;
    document.querySelector('.subtotal-price').innerText = `${overallSubtotal.toLocaleString()} IQD Product subtotal`;
}
function handleQtyChange(index, change){
    if(currentVariants[index].quantity + change < 0) return;
    const spinner = document.getElementById('modal-spinner');
    if(spinner) spinner.classList.add('show');
    setTimeout(() => {
        currentVariants[index].quantity += change;
        renderModalVariants();
        if(spinner) spinner.classList.remove('show');
    }, 500)
}
function handleQtyReset(index){
    const spinner = document.getElementById('modal-spinner')
     if(spinner) spinner.classList.add('show');
   setTimeout(() => {
    if(currentVariants[index]){
        currentVariants[index].quantity = 0;
    }
    renderModalVariants();
    if(spinner) spinner.classList.remove('show');
   }, 500)
}
function triggerUpdate(actionCallback){
    const spinner = document.getElementById('modal-spinner');
    if(spinner) spinner.classList.add('show');
    setTimeout(() => {
        actionCallback();
        if(spinner) spinner.classList.remove('show');
    }, 4000);
}
function updateVariantQty(index, change){
    if(currentVariants[index].quantity + change >= 0){
        currentVariants[index].quantity += change;
        renderModalVariants();
    }
}
function resetVariantQty(index){
    currentVariants[index].quantity = 0;
    renderModalVariants();
}
function removeAllVariants(){
    currentVariants.forEach(v => v.quantity = 0);
    renderModalVariants();
}
function closeOptionsModal(){
    const modals = document.getElementById('options-modal');
    if(modals){
        modals.classList.remove('show');
        modals.classList.remove('active');
        modals.style.setProperty('display', 'none');
    }
}
document.addEventListener('DOMContentLoaded', () => {
    const modals = document.getElementById('options-modal');
    if(modals){
        modals.addEventListener('click', (e) => {
            if(e.target === modals){
               closeOptionsModal();
            }
        });
    }
});


let totalCartItem = 0;
function handlePlusClick(buttonElement, productId){
    const counterBox = buttonElement.parentElement;
    const qtyNumberSpan = counterBox.querySelector('.qty-val00') || counterBox.querySelector('#qty-val');
    if(!qtyNumberSpan) return;
    let currentQty = parseInt(qtyNumberSpan.innerText) || 0;
   currentQty++;
   qtyNumberSpan.innerText = currentQty;
   runLoadingBar(counterBox, () => {
   addToCartById(productId);
    if(currentQty === 1) openOptionsModal();
    updateCartBadge(1);
   });
}
function handleMinusClick(buttonElement, productId){
    const counterBox = buttonElement.parentElement;
    const qtyNumberSpan = counterBox.querySelector('.qty-val00') || counterBox.querySelector('#qty-val');
    if(!qtyNumberSpan) return;
    let currentQty = parseInt(qtyNumberSpan.innerText) || 0;
    if(currentQty > 0){
    currentQty--;
    qtyNumberSpan.innerText = currentQty;
    runLoadingBar(counterBox, () => {
        removeFromCartById(productId);
        updateCartBadge(-1);
    });
}
}
function runLoadingBar(counterBox, callback){
counterBox.style.position = 'relative';
counterBox.style.overflow = 'hidden';
let loaderBar = counterBox.querySelector('.loading-bar-indicator');
if(!loaderBar){
    loaderBar = document.createElement('div');
    loaderBar.className = 'loading-bar-indicator';
    counterBox.appendChild(loaderBar);
}
   loaderBar.style.transition = 'none';
   loaderBar.style.width = '0%';
   loaderBar.style.opacity = '1';
   loaderBar.style.position = 'absolute';
   loaderBar.style.top = '0';
   loaderBar.style.left = '0';
   loaderBar.style.height = '2px';
   loaderBar.style.backgroundColor = '#000000';
   loaderBar.style.zIndex = '10';
   setTimeout(() => {
    loaderBar.style.transition = 'width 1.9s ease-in-out';
    loaderBar.style.width = '100%';
   }, 20)
   setTimeout(() => {
    loaderBar.style.transition = 'opacity 0.3s ease-out';
    loaderBar.style.opacity = '0';
    if(callback) callback();
   }, 1920);
   setTimeout(() => {
    loaderBar.style.width = '0%';
   }, 2250);
}
function itemOptionsModal(){
    const modal = document.getElementById('optionsModal');
    if(modal) modal.remove();
}
function openOptionsModal(){
    if(document.getElementById('optionsModal')) return;
    const modalHtml = `
    <div class="options-modal-overlay" id="optionsModal" onclick="if(event.target === this) itemOptionsModal()">
    <div class="options-modal-card">
    <span class="modal-close-btn" onclick="itemOptionsModal()">&times;</span>
    <h2>منتجات العنايه بالدوره الشهريه</h2>
    <p class="modal-subtitle">مصنوعه من القطن العضوي, خاليه تماما من البلاستك</p>
    <div class="modal-products-grid">
    <div class="modal-product-item">
    <img src="/samsung/img/js(1).webp" alt="Tampons"/>
    <p class="p-title">Adaye Barely-There Tampons</p>
    <p class="p-price">IQD 11,500</p>
    <button class="modal-add-btn">Add to cart</button>
    </div>
    <div class="modal-product-item">
    <img src="/samsung/img/js(2).webp" alt="Tampons"/>
    <p class="p-title">Adaye Barely-There Tampons</p>
    <p class="p-sub">Regular</p>
    <p class="p-price">IQD 11,500</p>
    <button class="modal-add-btn">Add to cart</button>
    </div>
    <div class="modal-product-item">
    <img src="/samsung/img/js(3).webp" alt="Tampons"/>
    <p class="p-title">Adaye Barely-There Tampons</p>
    <p class="p-sub">Pmfokreok,voe</p>
    <p class="p-price">IQD 11,500</p>
    <button class="modal-add-btn">Add to cart</button>
    </div>
    </div>
    <button class="modal-footer-close" onclick="itemOptionsModal()">Close</button>
    </div>
    </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

function updateCartBadge(changeAmount){
    totalCartItem += changeAmount;
    if(totalCartItem < 0) totalCartItem = 0;
    const cartBadge = document.getElementById('cart-badge');
    if(cartBadge){
        cartBadge.innerText = totalCartItem;
        cartBadge.style.display = totalCartItem > 0 ? 'flex' : 'none';
    }
}



function openCartDrawer(){
    document.getElementById('cartDrawer').classList.add('open');
    document.getElementById('cartDrawerOverlay').classList.add('open');
    renderCartContents()
}
function closeCartDrawer(){
    document.getElementById('cartDrawer').classList.remove('open');
    document.getElementById('cartDrawerOverlay').classList.remove('open');
}
let cart = JSON.parse(localStorage.getItem('userCart')) || [];
let productsData = [];
fetch('data.json')
.then(res => res.json())
.then(data => {
    productsData = data;
})
.catch(err => console.error("Error loading json:", err));
function parsePrice(priceString){
    if(typeof priceString === 'number') return priceString;
    return parseInt(String(priceString).replace(/[^0-9]/g, '')) || 0;
}
function addToCartById(productId){
    const existingItem = cart.find(item => item.id == productId);
    if(existingItem){
        existingItem.qty++;
          updateTotalCartBadge();
    renderCartContents();
    saveCartToStorage();
    return;
    }
    const baseId = String(productId).split('-')[0];
    const product = productsData.find(p => p.id == baseId || p.id == productId);
    if(!product){
        console.error("المنتج غير موجود", productId);
        return;
    }
    let pOldPrice = 0;
    let pPrice = parsePrice(product.price);
    if(product.oldPrice){
        pOldPrice = parsePrice(product.oldPrice);
    }
    let pImg = product.image;
    let pTitle = product.title;
    let pId = product.id;
    if(product.variants && product.variants.length > 0){
        let activeIdx = typeof selectedVariantIndex !== 'undefined' ? selectedVariantIndex : 0;
        const sizeContainer = document.getElementById('size-container');
        if(sizeContainer){
            const activeBtn = sizeContainer.querySelector('button.active');
            if(activeBtn){
                const buttons = Array.from(sizeContainer.querySelectorAll('button'));
                const foundIdx = buttons.indexOf(activeBtn);
                if(foundIdx !== -1) activeIdx = foundIdx;
            }
        }
        const currentVariant = product.variants[activeIdx];
        if(currentVariant){
            pPrice = parsePrice(currentVariant.price);
            if(currentVariant.oldPrice){
                pOldPrice = parsePrice(currentVariant.oldPrice);
            }
            if(currentVariant.image){
                pImg = currentVariant.image;
            }
            pTitle = product.title + `(${currentVariant.name})`;
            pId = String(product.id) + '-' + String(currentVariant.id);
        }
    }
    
        cart.push({
            id: pId,
            title: pTitle,
            brand: product.brand,
            price: pPrice,
            oldPrice: pOldPrice,
            image: pImg,
            qty: 1
        });
    
    updateTotalCartBadge();
    renderCartContents();
    saveCartToStorage();
}
window.addEventListener('pageshow', () => {
    updateTotalCartBadge();
    renderCartContents();
    const checkoutBtn = document.querySelector('.checkout-btn');
    if(checkoutBtn){
        checkoutBtn.disabled = false;
        checkoutBtn.innerHTML = `أتمام الطلبCheckout`;
    }
    cart.forEach(item => {
        const productCard = document.querySelector(`[data-product-id="${item.id}"]`) || document.getElementById(item.id);
        if(productCard){
            const qtySpan = productCard.querySelector('.qty-val00');
            if(qtySpan){
                qtySpan.innerText = item.qty;
            }
        }
    });
});
function saveCartToStorage(){
    localStorage.setItem('userCart', JSON.stringify(cart));
}
function removeFromCartById(productId){
    const itemIndex = cart.findIndex(item => item.id == productId);
    if(itemIndex > -1){
        cart[itemIndex].qty--;
        if(cart[itemIndex].qty <= 0){
            cart.splice(itemIndex, 1);
        }
    }
    updateTotalCartBadge();
    renderCartContents();
    saveCartToStorage();
}
function updateTotalCartBadge(){
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const cartBadge = document.getElementById('cart-badge');
    if(cartBadge){
        cartBadge.innerText = totalQty;
        cartBadge.style.display = totalQty > 0 ? 'flex' : 'none';
    }
}
function renderCartContents(){
    const drawerBody = document.getElementById('cartDrawerBody');
    const drawerCount = document.getElementById('drawerCartCount');
    if(!drawerBody) return;
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    if(drawerCount) drawerCount.innerText = totalQty;
    if(cart.length === 0){
        drawerBody.innerHTML = `
        <div class="empty-cart-view">
        <p>Your cart is currently empty.</p>
        <button class="continue-btn" onclick="closeCartDrawer()">Continue shopping</button>
        </div>
        `;
        return;
    }
    const itemsHtml = cart.map(item => `
        <div class="cart-item">
        <img src="${item.image}" alt="${item.title}"/>
        <div class="cart-item-details">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-bottom">
        <div class="item-qty-box">
        <button onclick="removeFromCartById('${item.id}')">-</button>
        <span style="padding: 0 8px; font-size: 11px;">${item.qty}</span>
        <button onclick="addToCartById('${item.id}')">+</button>
        </div>

        <div class="item-price">
        ${item.oldPrice ? `<div style="text-decoration:line-through; color:#888; font-size:11px;
            ">${(parseFloat(String(item.oldPrice).replace(/[^0-9.]/g, '')) * item.qty).toLocaleString()} IQD</div>` : ''}
        <div>${(typeof item.price === 'number' ? item.price : parseFloat(String(item.price).replace(/[^0-9.]/g, '')) * item.qty).toLocaleString()} IQD</div>
        </div>

        </div>
        </div>
        <i class="fa-regular fa-trash-can delete-item-btn" onclick="deleteCartItem('${item.id}', event)"></i>
        </div>
        `).join('');
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    drawerBody.innerHTML = `
    <div class="cart-item-list">
    ${itemsHtml}
    </div>
    <div class="cart-options-actions">
    <div><i class="fa-regular fa-pen-to-square"></i>أضافة ملاحضه Add note</div>
    <div><i class="fa-solid fa-ticket"></i> Apply Discount</div>
    </div>
    <div class="cart-summary">
    <div class="subtotal-row">
    <span>Subtotal</span>
    <span>${subtotal.toLocaleString()}IQD</span>
    </div>
    <div class="shipping-note">Shipping fee and tex are ]calculated at checkout</div>
    <button class="checkout-btn" onclick="goToCheckout()" >أتمام الطلبCheckout</button>
    <span class="continue-shopping-link" onclick="closeCartDrawer()">Continue shopping متابعة التسوق</span>
    <div class="payment-badges">
    <img src="/samsung/img/VISA.svg">
    <img src="/samsung/img/Bgg.svg">
    <img src="/samsung/img/stripe.svg">
    </div>
    </div>
    `;
}
function goToCheckout(){
    if(!cart || cart.length === 0){
        alert("العربه فارغه!");
        return;
    }
    const checkoutBtn = document.querySelector('.checkout-btn');
    if(checkoutBtn){
        checkoutBtn.disabled = true;
        checkoutBtn.innerHTML = `<span class="spinner-circle"></span>`;
    }
    
    localStorage.setItem('checkoutCart', JSON.stringify(cart));
    setTimeout(() => {
        window.location.href = 'BuyItNow.html';
    }, 3000);
}


function deleteCartItem(itemId, event){
    const deleteIcon = event ? event.currentTarget : null;
    if(deleteIcon){
        deleteIcon.style.pointerEvents = 'none';
        deleteIcon.className = "Aspinner-circle";
    }
    setTimeout(() => {
    cart = cart.filter(item => String(item.id) !== String(itemId));
    updateTotalCartBadge();
    renderCartContents();
    saveCartToStorage();
    const productCard = document.querySelector(`[data-product-id="${itemId}"]`) || document.getElementById(itemId);
        if(productCard){
            const qtySpan = productCard.querySelector('.qty-val00');
            if(qtySpan){
                qtySpan.innerText = "0";
            }
        }
    }, 2000);
}
function openCartDrawer(){
    document.getElementById('cartDrawer').classList.add('open');
    document.getElementById('cartDrawerOverlay').classList.add('open');
    renderCartContents();
    saveCartToStorage();

}
function closeCartDrawer(){
    document.getElementById('cartDrawer').classList.remove('open');
    document.getElementById('cartDrawerOverlay').classList.remove('open');
}
let appHistory = [{type: 'home', page: 1}];
function pushAppHistory(type, page){
    const lastState = appHistory[appHistory.length - 1];
    if(!lastState || lastState.type !== type || lastState.page !== page){
        appHistory.push({type, page});
    }
}
function handleAppBack(){
    console.log('PRODUCT BACK:',{
        path: window.location.pathname,
        referrer: document.referrer,
        historyLength: window.history.length
    });

    const isHomePage = window.location.pathname.endsWith('samsung.html') || window.location.pathname === '/';
    if(!isHomePage){
        if(document.referrer && document.referrer.includes(window.location.host)){
            window.history.back();
        }else{
            window.location.href = 'samsung.html';
        }
        return;
    }
    if(typeof appHistory !== 'undefined' && appHistory.length > 1){
        appHistory.pop();
        const prevState = appHistory[appHistory.length - 1];
        const homeGrid = document.getElementById('home-products-grid');
        const homePagination = document.getElementById('home-pagination');
        const filterGrid = document.getElementById('products-grid');
        const filterPagination = document.getElementById('pagination');
        const removeBtnDesktop = document.getElementById('remove-all-btn');
        const removeBtnMobile = document.getElementById('remove-all-btn-mobile');
        const backBtn = document.getElementById('back-to-home-btn');
        if(prevState.type === 'home'){
            if(filterGrid) filterGrid.style.display = 'none';
            if(filterPagination) filterPagination.style.display = 'none';
            if(homeGrid) homeGrid.style.display = 'grid';
            if(homePagination) homePagination.style.display = 'flex';
            
            if(removeBtnDesktop) removeBtnDesktop.style.display = 'inline-block';
            if(removeBtnMobile) removeBtnMobile.style.display = 'inline-block';
            if(backBtn) backBtn.style.display = 'none';
            if(typeof displayHomePage === 'function'){
                displayHomePage(prevState.page);
            }
        }else{
            if(homeGrid) homeGrid.style.display = 'none';
            if(homePagination) homePagination.style.display = 'none';
            if(filterGrid) filterGrid.style.display = 'grid';
            if(filterPagination) filterPagination.style.display = 'flex';
            if(removeBtnDesktop) removeBtnDesktop.style.display = 'none';
            if(removeBtnMobile) removeBtnMobile.style.display = 'none';
            if(backBtn) backBtn.style.display = 'inline-block';
            if(typeof displayPage === 'function'){
                displayPage(prevState.page);
            }
        }
    }else{
        if(typeof showHomePage === 'function'){
            showHomePage();
        }
    }
}

function toggleRewardsDrawer(){
    const drawerNav = document.getElementById('rewardsDrawer');
    const overlayNav = document.getElementById('rewardsOverlay');
    drawerNav.classList.toggle('active');
    overlayNav.classList.toggle('active');
    if(document.getElementById('referralFormView')){
        document.getElementById('referralFormView').style.display = 'none';
        document.getElementById('referralSuccessView').style.display = 'none';
        document.getElementById('referralMainView').style.display = 'block';
    }
}
function toggleAccordion(header){
    const itemNav = header.parentElement;
    itemNav.classList.toggle('open');
}
function handleJoinProgram(btn){
    if(!btn.dataset.originalText){
        btn.dataset.originalText = btn.innerHTML;
    }
    btn.style.pointerEvents = 'none';

    btn.innerHTML = `<span class="button-spinner"></span>`;
    setTimeout(() => {
        window.location.href = '/signin.html';
    }, 1500);
}
window.addEventListener('pageshow', function (event) {
    const btn = document.getElementById('joinProgramBtn');
    if(btn && btn.dataset.originalText){
        btn.innerHTML = btn.dataset.originalText;
        btn.style.pointerEvents = 'auto';
    }
});
function handleSignInClick(event){
    event.preventDefault();
    window.location.href = '/signin.html';
}
function handleGetLinkBtn(btn){
    document.getElementById('referralMainView').style.display = 'none';
    document.getElementById('referralFormView').style.display = 'block';
}
function backToReferralMain(){
    document.getElementById('referralFormView').style.display = 'none';
    document.getElementById('referralMainView').style.display = 'block';
}
function submitReferralEmail(){
    const emailInput = document.getElementById('userReferralEmail');
    const errorMsg = document.getElementById('emailErrorMsg');
    const emailValue = emailInput.value.trim().toLowerCase();
    if(emailValue.endsWith('@gmail.com') && emailValue. length > 10) {
        errorMsg.style.display = 'none';
    document.getElementById('referralFormView').style.display = 'none';
    document.getElementById('referralSuccessView').style.display = 'block';    
    } else{
        errorMsg.innerText = 'أدخل البريد الأكتروني @gmail.com';
        errorMsg.style.display = 'block';
    }
}
function backToReferralForm(){
     document.getElementById('referralSuccessView').style.display = 'none';
     document.getElementById('referralFormView').style.display = 'block'; 
}
function copyReferralLink(){
    navigator.clipboard.writeText('https://skincarebyself.com?referralCode=GsK2wxllgdO');
    alert('تم نسخ الرابط');
}

document.addEventListener("DOMContentLoaded", function(){
    initNotifyModal();
    const productNameElem = document.querySelector('.product-summary h3') || document.querySelector('h1');
    const prodcutName = productNameElem ? productNameElem.innerText.trim() : "Default Product";
    const isProductSoldOut = false;
    checkAndNotifyIfAvailable(prodcutName, isProductSoldOut);
});
function initNotifyModal(){
    const notifyBtn = document.getElementById('notify-btn');
    const modal = document.getElementById('notify-modal');
    const closeModal = document.getElementById('close-modal');
    const submitNotify = document.getElementById('submit-notify');
    const userEmail = document.getElementById('user-email');
    const successMsg = document.getElementById('success-msg');
    const closeSuccess = document.getElementById('close-success');
    if(notifyBtn && modal){
        notifyBtn.addEventListener('click', function(){
            modal.style.display = 'flex';
        });
    }
    if(closeModal && modal){
        closeModal.addEventListener('click', function(){
            modal.style.display = 'none';
        });
    }
    window.addEventListener('click', function(event){
        if(event.target === modal){
            modal.style.display = 'none';
        }
    });
    if(submitNotify){
        submitNotify.addEventListener('click', function(){
            const emailVal = userEmail.value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if(emailPattern.test(emailVal)){
                const productNameElem = document.querySelector('.product-summary h3') || document.querySelector('h1');
                const prodcutName = productNameElem ? productNameElem.innerText.trim() : "Default Product";
                const notifyData = {
                    email: emailVal,
                    prodcutName: prodcutName,
                    status: 'waiting'
                };
                localStorage.setItem('notify_' + prodcutName, JSON.stringify(notifyData));

            if(successMsg) successMsg.style.display = 'flex';
              if(notifyBtn){
                notifyBtn.innerHTML = "We will notify you when the item is available";
            }
            userEmail.value = "";
            }else{
                alert("Please Provide Valid Email");
            }
        });
    }
    if(closeSuccess){
        closeSuccess.addEventListener('click', function(e){
            e.preventDefault();
            if(successMsg) successMsg.style.display = 'none';
            if(modal) modal.style.display = 'none';
        });
    }
}
function checkAndNotifyIfAvailable(prodcutName, isSoldOut){
    if(isSoldOut === false){
        const savedData = localStorage.getItem('notify_' + prodcutName);
        if(savedData){
            const notifyData = JSON.parse(savedData);
            if(notifyData && notifyData.status === 'waiting'){
                emailjs.send('service_mpugze6', 'template_aena759', {
                    to_email: notifyData.email,
                    product_name: prodcutName,
                    otp_code: "المنتج الذي طلبته أصبح متوفر الان شكرا لكم self أهلا بك في"
                }, 'qAJ0ltuE1Q5J-0KNH')
                .then(() => {
                    console.log("تم الأرسال");
                    notifyData.status = 'sent';
                    localStorage.setItem('notify_' + prodcutName, JSON.stringify(notifyData));
                })
                .catch((error) => {
                    console.log("خطأ في الأرسال", error);
                });
            }
        }
    }
}

const sortToPageMap = {
    'featured': 10,
    'most': 2,
    'best': 19,
    'a-z': 13,
    'z-a': 16,
    'price-low': 18,
    'price-high': 4,
    'data-old': 6,
    'data-new': 9
};
document.addEventListener('DOMContentLoaded', () => {
    const sortSelect = document.getElementById('sort-by');
    if(!sortSelect) return;
    let lastSelectedVal = sortSelect.value;
    sortSelect.addEventListener('click', (e) => {
        const selectedVal = e.target.value;
        if(!selectedVal || selectedVal === lastSelectedVal) return;
        const targetPage = sortToPageMap[selectedVal];
        if(!targetPage) return;
        lastSelectedVal = selectedVal;
        const homeGrid = document.getElementById('home-products-grid');
        const isHomeVisible = homeGrid && window.getComputedStyle(homeGrid).display !== 'none';
        if(isHomeVisible){
            if(typeof navigateHomePageWithOverlay === 'function'){
                navigateHomePageWithOverlay(targetPage);
            } else if(typeof displayHomePage === 'function'){
                displayHomePage(targetPage);
            }
        }else{
            if(typeof navigatePageWithOverlay === 'function'){
                navigatePageWithOverlay(targetPage);
            }else if(typeof displayPage === 'function'){
                displayPage(targetPage);
            }
        }
    });
});


