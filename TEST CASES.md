**TEST CASES**



(Mobile Shop Inventory Management System)



**Test Case 1: Add New Mobile Product**



Test Case ID: TC-01

Objective: Verify that a new mobile product is added successfully to Hash Table + Database + SQL file.



**Input:**



Product ID: MB006

Name: Redmi Note 13

Brand: Xiaomi

Quantity: 10

Price: 300

Storage: 128GB

Color: Black





**Steps:**



Open the website in browser.



Click Add Product.



Enter the above details.



Click Save Product.



**Expected Output:**



Product added successfully message displayed.



Product appears in inventory table.



Product stored in SQLite database.



Product exported to mobile\_shop.sql.



Hash table size increases by 1.



**Actual Output:**



Product added successfully and visible in inventory list.



**Status: ✅ Pass**



**Test Case 2: Search Existing Mobile by Product ID**



Test Case ID: TC-02

Objective: Verify search functionality using Product ID.



**Input:**



Product ID: MB001





**Steps:**



Click Search Product.



Enter Product ID.



Click Search.



**Expected Output:**



Product details displayed:



Name: iPhone 15



Brand: Apple



Quantity: 5



Price: 500



**Actual Output:**



Correct product details displayed.



**Status: ✅ Pass**



**Test Case 3: Update Mobile Quantity and Price**



Test Case ID: TC-03

Objective: Verify product update in Hash Table + Database + SQL file.



**Input:**



Product ID: MB002

New Quantity: 8

New Price: 420





**Steps:**



Click Update Product.



Enter Product ID.



Load product.



Modify quantity and price.



Click Update Product.



**Expected Output:**



Success message shown.



Updated values reflected in inventory table.



Database record updated.



SQL export updated.



Hash table updated.



**Actual Output:**



Product updated successfully.



**Status: ✅ Pass**



**Test Case 4: Delete Existing Mobile Product**



Test Case ID: TC-04

Objective: Verify product deletion from Hash Table + Database + SQL file.



**Input:**



Product ID: MB003





**Steps:**



Click Delete Product.



Enter Product ID.



Confirm deletion.



**Expected Output:**



Product removed from inventory list.



Product deleted from database.



Product removed from hash table.



SQL file updated.



**Actual Output:**



Product deleted successfully.



**Status: ✅ Pass**



**Test Case 5: Search Non-Existing Product**



Test Case ID: TC-05

Objective: Verify system behavior for invalid Product ID.



**Input:**



Product ID: MB999





**Steps:**



Click Search Product.



Enter invalid Product ID.



Click Search.



**Expected Output:**



“Product not found” message displayed.



No crash or system error.



**Actual Output:**



Product not found message shown.



**Status: ✅ Pass**

