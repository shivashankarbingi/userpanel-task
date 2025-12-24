function showSection(id) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(id).classList.add('active');
}

/* Invoice Details */
function viewInvoice(id) {
    let content = "";

    if (id === 1) {
        content = `
            <p><b>Invoice No:</b> INV-1001</p>
            <p><b>Date:</b> 10-Jan-2025</p>
            <p><b>Amount:</b> ₹2,500</p>
            <p><b>Items:</b> Web Hosting</p>
        `;
    } else if (id === 2) {
        content = `
            <p><b>Invoice No:</b> INV-1002</p>
            <p><b>Date:</b> 15-Jan-2025</p>
            <p><b>Amount:</b> ₹1,800</p>
            <p><b>Items:</b> Domain Registration</p>
        `;
    } else {
        content = `
            <p><b>Invoice No:</b> INV-1003</p>
            <p><b>Date:</b> 22-Jan-2025</p>
            <p><b>Amount:</b> ₹3,200</p>
            <p><b>Items:</b> SSL + Hosting</p>
        `;
    }

    document.getElementById("invoiceContent").innerHTML = content;
    showSection("invoiceDetails");
}

/* Order Details */
function viewOrder(id) {
    let content = "";

    if (id === 1) {
        content = `
            <p><b>Order ID:</b> ORD-501</p>
            <p><b>Status:</b> Delivered</p>
            <p><b>Total:</b> ₹2,000</p>
            <p><b>Items:</b> Laptop Bag</p>
        `;
    } else if (id === 2) {
        content = `
            <p><b>Order ID:</b> ORD-502</p>
            <p><b>Status:</b> Processing</p>
            <p><b>Total:</b> ₹1,500</p>
            <p><b>Items:</b> Wireless Mouse</p>
        `;
    } else {
        content = `
            <p><b>Order ID:</b> ORD-503</p>
            <p><b>Status:</b> Cancelled</p>
            <p><b>Total:</b> ₹900</p>
            <p><b>Items:</b> USB Keyboard</p>
        `;
    }

    document.getElementById("orderContent").innerHTML = content;
    showSection("orderDetails");
}
