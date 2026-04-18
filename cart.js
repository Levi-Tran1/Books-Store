export function addToCart(book) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const index = cart.findIndex(item => item.id === book.id);
    
    if (index > -1) {
        cart[index].quantity += 1;
    } else {
        cart.push({ ...book, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`Đã thêm "${book.name}" vào giỏ hàng!`);
    window.dispatchEvent(new Event('cartUpdated')); // Thông báo để popup cập nhật
}

export function buyNow(book) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const index = cart.findIndex(item => item.id === book.id);
    if (index === -1) {
        cart.push({ ...book, quantity: 1 });
        localStorage.setItem('cart', JSON.stringify(cart));
    }
    window.location.href = "checkout.html";
}