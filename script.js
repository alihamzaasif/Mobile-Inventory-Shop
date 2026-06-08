// API Base URL
const API_URL = 'http://localhost:5000/api';

// DOM Elements
let currentProductId = '';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadStats();
    loadAllProducts();
    setupEventListeners();
});

// Set up event listeners
function setupEventListeners() {
    // Add product form
    document.getElementById('addProductForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addProduct();
    });

    // Update product form
    document.getElementById('updateProductForm').addEventListener('submit', function(e) {
        e.preventDefault();
        updateProduct();
    });
}

// Show specific form
function showForm(formType) {
    // Hide all forms
    document.getElementById('addForm').style.display = 'none';
    document.getElementById('searchForm').style.display = 'none';
    document.getElementById('updateForm').style.display = 'none';
    document.getElementById('deleteForm').style.display = 'none';
    document.getElementById('productsList').style.display = 'none';

    // Show selected form
    document.getElementById(formType + 'Form').style.display = 'block';
    document.getElementById('productsList').style.display = 'block';
}

// Load statistics
async function loadStats() {
    try {
        const response = await fetch(`${API_URL}/stats`);
        const data = await response.json();
        
        if (data.success) {
            document.getElementById('totalProducts').textContent = data.stats.total_products;
            document.getElementById('totalItems').textContent = data.stats.total_items;
            document.getElementById('totalValue').textContent = `$${data.stats.total_value.toFixed(2)}`;
        }
    } catch (error) {
        showMessage('Error loading statistics', 'error');
    }
}

// Load all products
async function loadAllProducts() {
    try {
        const response = await fetch(`${API_URL}/products`);
        const data = await response.json();
        
        if (data.success) {
            displayProducts(data.products);
        }
    } catch (error) {
        showMessage('Error loading products', 'error');
    }
}

// Display products in table
function displayProducts(products) {
    const tableBody = document.getElementById('productsTableBody');
    tableBody.innerHTML = '';
    
    if (products.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="8" style="text-align: center;">No products found</td></tr>';
        return;
    }
    
    products.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.product_id}</td>
            <td>${product.name}</td>
            <td>${product.brand}</td>
            <td>${product.quantity}</td>
            <td>$${product.price}</td>
            <td>${product.storage}</td>
            <td>${product.color}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editProduct('${product.product_id}')">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="action-btn delete-btn" onclick="confirmDelete('${product.product_id}')">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Add new product
async function addProduct() {
    const productData = {
        product_id: document.getElementById('addProductId').value,
        name: document.getElementById('addName').value,
        brand: document.getElementById('addBrand').value,
        quantity: parseInt(document.getElementById('addQuantity').value),
        price: parseFloat(document.getElementById('addPrice').value),
        storage: document.getElementById('addStorage').value,
        color: document.getElementById('addColor').value
    };
    
    // Validation
    if (!productData.product_id || !productData.name || !productData.brand) {
        showMessage('Please fill all required fields', 'error');
        return;
    }
    
    if (productData.quantity < 0 || productData.price < 0) {
        showMessage('Quantity and price must be positive numbers', 'error');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/products`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(productData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            showMessage('Product added successfully!', 'success');
            document.getElementById('addProductForm').reset();
            loadAllProducts();
            loadStats();
        } else {
            showMessage(data.error, 'error');
        }
    } catch (error) {
        showMessage('Error adding product', 'error');
    }
}

// Search product
async function searchProduct() {
    const productId = document.getElementById('searchId').value.trim();
    
    if (!productId) {
        showMessage('Please enter a product ID', 'error');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/products/${productId}`);
        const data = await response.json();
        
        const resultDiv = document.getElementById('searchResult');
        
        if (data.success) {
            const product = data.product;
            resultDiv.innerHTML = `
                <h4>Product Found:</h4>
                <div class="product-details">
                    <p><strong>ID:</strong> ${product.product_id}</p>
                    <p><strong>Name:</strong> ${product.name}</p>
                    <p><strong>Brand:</strong> ${product.brand}</p>
                    <p><strong>Quantity:</strong> ${product.quantity}</p>
                    <p><strong>Price:</strong> $${product.price}</p>
                    <p><strong>Storage:</strong> ${product.storage}</p>
                    <p><strong>Color:</strong> ${product.color}</p>
                </div>
            `;
        } else {
            resultDiv.innerHTML = '<p class="error">Product not found!</p>';
        }
    } catch (error) {
        showMessage('Error searching product', 'error');
    }
}

// Load product for update
async function loadProductForUpdate() {
    const productId = document.getElementById('updateSearchId').value.trim();
    
    if (!productId) {
        showMessage('Please enter a product ID', 'error');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/products/${productId}`);
        const data = await response.json();
        
        if (data.success) {
            const product = data.product;
            currentProductId = product.product_id;
            
            document.getElementById('updateName').value = product.name;
            document.getElementById('updateBrand').value = product.brand;
            document.getElementById('updateQuantity').value = product.quantity;
            document.getElementById('updatePrice').value = product.price;
            document.getElementById('updateStorage').value = product.storage;
            document.getElementById('updateColor').value = product.color;
            
            document.getElementById('updateProductForm').style.display = 'block';
            showMessage('Product loaded for editing', 'success');
        } else {
            showMessage('Product not found', 'error');
        }
    } catch (error) {
        showMessage('Error loading product', 'error');
    }
}

// Update product
async function updateProduct() {
    if (!currentProductId) {
        showMessage('No product selected for update', 'error');
        return;
    }
    
    const updateData = {
        name: document.getElementById('updateName').value,
        brand: document.getElementById('updateBrand').value,
        quantity: parseInt(document.getElementById('updateQuantity').value),
        price: parseFloat(document.getElementById('updatePrice').value),
        storage: document.getElementById('updateStorage').value,
        color: document.getElementById('updateColor').value
    };
    
    if (updateData.quantity < 0 || updateData.price < 0) {
        showMessage('Quantity and price must be positive numbers', 'error');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/products/${currentProductId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updateData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            showMessage('Product updated successfully!', 'success');
            document.getElementById('updateProductForm').style.display = 'none';
            document.getElementById('updateSearchId').value = '';
            loadAllProducts();
            loadStats();
        } else {
            showMessage(data.error, 'error');
        }
    } catch (error) {
        showMessage('Error updating product', 'error');
    }
}

// Delete product
async function deleteProduct() {
    const productId = document.getElementById('deleteId').value.trim();
    
    if (!productId) {
        showMessage('Please enter a product ID', 'error');
        return;
    }
    
    if (!confirm(`Are you sure you want to delete product ${productId}?`)) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/products/${productId}`, {
            method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (data.success) {
            showMessage('Product deleted successfully!', 'success');
            document.getElementById('deleteId').value = '';
            loadAllProducts();
            loadStats();
        } else {
            showMessage(data.error, 'error');
        }
    } catch (error) {
        showMessage('Error deleting product', 'error');
    }
}

// Edit product (quick edit from table)
async function editProduct(productId) {
    document.getElementById('updateSearchId').value = productId;
    showForm('update');
    await loadProductForUpdate();
}

// Confirm delete from table
function confirmDelete(productId) {
    if (confirm(`Are you sure you want to delete product ${productId}?`)) {
        fetch(`${API_URL}/products/${productId}`, {
            method: 'DELETE'
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showMessage('Product deleted successfully!', 'success');
                loadAllProducts();
                loadStats();
            } else {
                showMessage(data.error, 'error');
            }
        })
        .catch(error => {
            showMessage('Error deleting product', 'error');
        });
    }
}

// Show message
function showMessage(message, type) {
    const messageBox = document.getElementById('messageBox');
    messageBox.textContent = message;
    messageBox.className = `message-box ${type}`;
    messageBox.style.display = 'block';
    
    setTimeout(() => {
        messageBox.style.display = 'none';
    }, 3000);
}