const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('nav-links');
if(bar){
    bar.addEventListener('click',()=>{
        nav.classList.add('active');
        bar.style.display = 'none';
        close.style.display = 'block';
        document.body.classList.add('mobile-menu-open');
    });
}

if(close){
    close.addEventListener('click',()=>{
        nav.classList.remove('active');
        close.style.display = 'none';
        bar.style.display = 'block';
        document.body.classList.remove('mobile-menu-open');
    });
}

const wrapper=document.querySelector(".wrapper");
const registerLink=document.querySelector(".reg-link");
const loginLink=document.querySelector(".log-link");
const buttonPopup=document.querySelector(".login");
const iconClose=document.querySelector(".icon-close");
iconClose.onclick=()=>{
    wrapper.classList.remove("active-popup");
    wrapper.classList.remove("active-profile");
    document.body.classList.remove('mobile-menu-open');
};
registerLink.onclick = () => {
    wrapper.classList.add("active");
};
loginLink.onclick=()=>{
    wrapper.classList.remove("active");
};
buttonPopup.onclick=()=>{
    wrapper.classList.add("active-popup");
};

const profileLink = document.querySelector(".profile-link");
const logoutBtn = document.querySelector(".logout-btn");

if (profileLink) {
    profileLink.addEventListener("click", (e) => {
        e.preventDefault();
        const isLoggedIn = checkLoginStatus();
        
        if (isLoggedIn) {
            wrapper.classList.add("active-profile");
            wrapper.classList.add("active-popup");
            loadProfileData();
        } else {
            wrapper.classList.remove("active-profile");
            wrapper.classList.add("active-popup");
        }
    });
}

if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        logoutUser();
        wrapper.classList.remove("active-popup");
        wrapper.classList.remove("active-profile");
    });
}

function checkLoginStatus() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

function loadProfileData() {
    const userData = JSON.parse(localStorage.getItem('userData')) || {};
    document.getElementById('profile-name').textContent = userData.name || 'Not available';
    document.getElementById('profile-email').textContent = userData.email || 'Not available';
    document.getElementById('profile-date').textContent = userData.joinDate || 'Not available';
}

function logoutUser() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userData');
    cartCount.textContent = '0';
}
document.querySelector('.log form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userData', JSON.stringify({
        email: email,
        name: 'John Doe', 
        joinDate: new Date().toLocaleDateString()
    }));
    wrapper.classList.remove('active-popup');
    alert('Login successful!');
});



function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        if (nav.classList.contains('active')) {
            nav.classList.remove('active');
            close.style.display = 'none';
            bar.style.display = 'block';
            document.body.classList.remove('mobile-menu-open');
        }
        
        window.scrollTo({
            top: section.offsetTop - 100,
            behavior: 'smooth'
        });
    }
}


const checkoutModal = document.querySelector('.checkout-modal');
const checkoutClose = document.querySelector('.checkout-close');
const nextBtn = document.querySelector('.next-btn');
const backBtn = document.querySelector('.back-btn');
const payBtn = document.querySelector('.pay-btn');
const doneBtn = document.querySelector('.done-btn');
const steps = document.querySelectorAll('.step');
let iconCart = document.querySelector(".icon-cart");
let closeCart = document.querySelector(".close");
let body = document.querySelector("body");
let listCart = document.querySelector(".listCart");
let cartCount = document.querySelector(".icon-cart span");
let totalPriceElement = document.querySelector(".totalPrice");

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let totalPrice = 0;

function updateCartCount() {
    let total = 0;
    cart.forEach(item => {
        total += item.quantity;
    });
    cartCount.textContent = total;
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(productName, productPrice, productImage) {
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: productPrice,
            image: productImage,
            quantity: 1
        });
    }
    
    updateCartCount();
    updateCartDisplay();
}

function updateCartDisplay() {
    listCart.innerHTML = '';
    totalPrice = 0;
    
    cart.forEach((item, index) => {
        totalPrice += item.price * item.quantity;
        
        let cartItem = document.createElement('div');
        cartItem.className = 'item';
        cartItem.innerHTML = `
            <div class="image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="name">${item.name}</div>
            <div class="totalPrice">₹${(item.price * item.quantity).toFixed(2)}</div>
            <div class="quantity">
                <span class="minus" data-index="${index}">-</span>
                <span>${item.quantity}</span>
                <span class="plus" data-index="${index}">+</span>
            </div>
        `;
        listCart.appendChild(cartItem);
    });
    
    if (totalPriceElement) {
        totalPriceElement.textContent = `Total: ₹${totalPrice.toFixed(2)}`;
    }
}

listCart.addEventListener('click', (e) => {
    if (e.target.classList.contains('minus')) {
        const index = e.target.getAttribute('data-index');
        if (cart[index].quantity > 1) {
            cart[index].quantity--;
        } else {
            cart.splice(index, 1);
        }
        updateCartCount();
        updateCartDisplay();
    } else if (e.target.classList.contains('plus')) {
        const index = e.target.getAttribute('data-index');
        cart[index].quantity++;
        updateCartCount();
        updateCartDisplay();
    }
});

document.querySelectorAll('.cart').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const productElement = button.closest('.pro');
        const productName = productElement.querySelector('h5').textContent;
        const productPrice = parseFloat(productElement.querySelector('p').textContent.replace('Price: ₹', ''));
        const productImage = productElement.querySelector('img').src;
        
        addToCart(productName, productPrice, productImage);
    });
});

iconCart.addEventListener('click', () => {
    body.classList.toggle('showCart');
    if (body.classList.contains('showCart')) {
        updateCartDisplay();
    }
});

document.querySelector('.close').addEventListener('click', () => {
    body.classList.remove('showCart');
});

document.querySelector('.checkout').addEventListener('click', (e) => {
    e.preventDefault();
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    body.classList.remove('showCart');
    checkoutModal.classList.add('active');
});
checkoutClose.addEventListener('click', () => {
    checkoutModal.classList.remove('active');
});

nextBtn.addEventListener('click', () => {
    
    const shippingForm = document.getElementById('shipping-form');
    const inputs = shippingForm.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = 'red';
        } else {
            input.style.borderColor = '#ddd';
        }
    });
    
    if (isValid) {
        changeStep(1);
    } else {
        alert('Please fill all required fields');
    }
});
document.querySelectorAll('#nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        close.style.display = 'none';
        bar.style.display = 'block';
        document.body.classList.remove('mobile-menu-open');
    });
});
backBtn.addEventListener('click', () => {
    changeStep(0);
});

payBtn.addEventListener('click', () => {

    payBtn.textContent = 'Processing...';
    payBtn.disabled = true;
    
    setTimeout(() => {
        changeStep(2);
        
        displayOrderSummary();
        
        displayShippingInfo();
        
        cart = [];
        updateCartCount();
        updateCartDisplay();
    }, 2000);
});

doneBtn.addEventListener('click', () => {
    checkoutModal.classList.remove('active');
});

function changeStep(stepIndex) {
    steps.forEach((step, index) => {
        if (index === stepIndex) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

function displayOrderSummary() {
    const orderItems = document.getElementById('order-items');
    orderItems.innerHTML = '';
    
    cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'order-item';
        itemElement.innerHTML = `
            <span>${item.name} (${item.quantity})</span>
            <span>₹${(item.price * item.quantity).toFixed(2)}</span>
        `;
        orderItems.appendChild(itemElement);
    });
    
    document.getElementById('order-total-amount').textContent = `₹${totalPrice.toFixed(2)}`;
}

function displayShippingInfo() {
    const shippingDetails = document.getElementById('shipping-details');
    const name = document.getElementById('full-name').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const zip = document.getElementById('zip').value;
    
    shippingDetails.innerHTML = `
        ${name}<br>
        ${address}<br>
        ${city}, ${zip}
    `;
}

updateCartCount();




document.addEventListener('DOMContentLoaded', function() {
    
    const popupLinks = document.querySelectorAll('.popup-link');
    const popupCloseButtons = document.querySelectorAll('.popup-close');
    
    popupLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const popupId = this.getAttribute('data-popup');
            const popup = document.getElementById(popupId);
            
            if (popup) {
                popup.classList.add('active');
                document.body.classList.add('popup-open');
            }
        });
    });
    
    popupCloseButtons.forEach(button => {
        button.addEventListener('click', function() {
            const popup = this.closest('.popup-container');
            popup.classList.remove('active');
            document.body.classList.remove('popup-open');
        });
    });
    
});



document.addEventListener('DOMContentLoaded', function() {
    const newsletterBtn = document.getElementById('newsletterBtn');
    const emailInput = document.getElementById('newsletterEmail');
    
    if (newsletterBtn && emailInput) {
        newsletterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const email = emailInput.value.trim();
            
            if (!email) {
                alert('Please enter your email address');
                return;
            }
            
            if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
                alert('Please enter a valid email address');
                return;
            }
            
            alert(`Thank you for subscribing!\nYou will receive newsletters at: ${email}`);
            
            emailInput.value = '';
        });
    }
});
