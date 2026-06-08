"""
DSA Hash Table Implementation for Mobile Shop Inventory
Using Separate Chaining for collision resolution
"""

class Node:
    """Node for linked list in hash table"""
    def __init__(self, key, value):
        self.key = key
        self.value = value
        self.next = None

class HashTable:
    """Hash Table implementation with separate chaining"""
    
    def __init__(self, capacity=100):
        """
        Initialize hash table
        :param capacity: Size of hash table (number of buckets)
        """
        self.capacity = capacity
        self.size = 0
        self.buckets = [None] * self.capacity
    
    def _hash(self, key):
        """
        Hash function using Python's built-in hash
        Returns index between 0 and capacity-1
        """
        return hash(str(key)) % self.capacity
    
    def _hash_custom(self, key):
        """
        Custom hash function for product IDs (e.g., MB001)
        Polynomial rolling hash implementation
        """
        if not key:
            return 0
        
        key_str = str(key)
        p = 31  # Prime number
        m = self.capacity
        hash_value = 0
        p_pow = 1
        
        for char in key_str:
            hash_value = (hash_value + (ord(char) - ord('A') + 1) * p_pow) % m
            p_pow = (p_pow * p) % m
        
        return hash_value
    
    def insert(self, key, value):
        """
        Insert key-value pair into hash table
        Time Complexity: O(1) average, O(n) worst case
        """
        index = self._hash_custom(key)
        
        # If bucket is empty, create new node
        if self.buckets[index] is None:
            self.buckets[index] = Node(key, value)
            self.size += 1
            return True
        
        # If bucket has nodes, traverse to check for existing key
        current = self.buckets[index]
        while current:
            if current.key == key:
                current.value = value  # Update existing
                return True
            if current.next is None:
                break
            current = current.next
        
        # Add new node at the end (separate chaining)
        current.next = Node(key, value)
        self.size += 1
        return True
    
    def get(self, key):
        """
        Get value by key from hash table
        Time Complexity: O(1) average, O(n) worst case
        """
        index = self._hash_custom(key)
        current = self.buckets[index]
        
        while current:
            if current.key == key:
                return current.value
            current = current.next
        
        return None  # Key not found
    
    def delete(self, key):
        """
        Delete key-value pair from hash table
        Time Complexity: O(1) average, O(n) worst case
        """
        index = self._hash_custom(key)
        current = self.buckets[index]
        previous = None
        
        while current:
            if current.key == key:
                if previous:
                    previous.next = current.next
                else:
                    self.buckets[index] = current.next
                self.size -= 1
                return True
            previous = current
            current = current.next
        
        return False  # Key not found
    
    def update(self, key, value):
        """
        Update value for existing key
        """
        return self.insert(key, value)  # Insert handles update
    
    def search(self, key):
        """
        Search for key in hash table
        Returns (found, value) tuple
        """
        value = self.get(key)
        return (value is not None, value)
    
    def display(self):
        """
        Display all elements in hash table
        """
        print("\n" + "="*50)
        print("HASH TABLE CONTENTS (Separate Chaining)")
        print("="*50)
        
        for i in range(self.capacity):
            if self.buckets[i] is not None:
                print(f"Bucket {i}: ", end="")
                current = self.buckets[i]
                while current:
                    print(f"[{current.key}: {current.value['name']}]", end=" -> " if current.next else "")
                    current = current.next
                print()
        print(f"\nTotal elements: {self.size}")
        print(f"Load factor: {self.size / self.capacity:.2f}")
        print("="*50)
    
    def get_all_items(self):
        """
        Get all key-value pairs from hash table
        """
        all_items = []
        for i in range(self.capacity):
            current = self.buckets[i]
            while current:
                all_items.append({
                    'key': current.key,
                    'value': current.value
                })
                current = current.next
        return all_items
    
    def clear(self):
        """Clear all items from hash table"""
        self.buckets = [None] * self.capacity
        self.size = 0
    
    def get_collision_count(self):
        """Count number of collisions in hash table"""
        collisions = 0
        for i in range(self.capacity):
            count = 0
            current = self.buckets[i]
            while current:
                count += 1
                current = current.next
            if count > 1:  # More than one item in bucket means collision
                collisions += (count - 1)
        return collisions


class MobileShopHashTable(HashTable):
    """Specialized Hash Table for Mobile Shop Inventory"""
    
    def __init__(self, capacity=50):  # Smaller capacity for demo
        super().__init__(capacity)
        self.product_counter = 0
    
    def add_product(self, product_data):
        """
        Add product to hash table
        product_data should have at least 'product_id' and other details
        """
        product_id = product_data.get('product_id')
        if not product_id:
            return False, "Product ID is required"
        
        success = self.insert(product_id, product_data)
        if success:
            self.product_counter += 1
            return True, f"Product {product_id} added to hash table"
        return False, "Failed to add product"
    
    def get_product(self, product_id):
        """Get product by ID from hash table"""
        return self.get(product_id)
    
    def remove_product(self, product_id):
        """Remove product from hash table"""
        success = self.delete(product_id)
        if success:
            self.product_counter -= 1
            return True, f"Product {product_id} removed from hash table"
        return False, f"Product {product_id} not found in hash table"
    
    def update_product(self, product_id, updates):
        """Update product in hash table"""
        product = self.get(product_id)
        if not product:
            return False, f"Product {product_id} not found"
        
        # Update product data
        product.update(updates)
        self.insert(product_id, product)  # Update in hash table
        return True, f"Product {product_id} updated in hash table"
    
    def search_product(self, product_id):
        """Search for product in hash table"""
        product = self.get(product_id)
        return (product is not None, product)
    
    def get_all_products(self):
        """Get all products from hash table"""
        items = self.get_all_items()
        products = []
        for item in items:
            product = item['value'].copy()
            product['hash_bucket'] = self._hash_custom(item['key'])
            products.append(product)
        return products
    
    def get_inventory_stats(self):
        """Get inventory statistics from hash table"""
        products = self.get_all_products()
        
        if not products:
            return {
                'total_products': 0,
                'total_items': 0,
                'total_value': 0,
                'hash_stats': {
                    'size': self.size,
                    'capacity': self.capacity,
                    'load_factor': 0,
                    'collisions': 0
                }
            }
        
        total_items = sum(p.get('quantity', 0) for p in products)
        total_value = sum(p.get('quantity', 0) * p.get('price', 0) for p in products)
        
        # Get hash table statistics
        collisions = self.get_collision_count()
        load_factor = self.size / self.capacity if self.capacity > 0 else 0
        
        return {
            'total_products': self.size,
            'total_items': total_items,
            'total_value': total_value,
            'hash_stats': {
                'size': self.size,
                'capacity': self.capacity,
                'load_factor': round(load_factor, 2),
                'collisions': collisions,
                'collision_rate': round(collisions / self.size * 100, 2) if self.size > 0 else 0
            }
        }


# Test the hash table implementation
if __name__ == "__main__":
    print("🧪 Testing Hash Table Implementation")
    print("-" * 40)
    
    # Create hash table instance
    hash_table = MobileShopHashTable(capacity=10)
    
    # Test data
    test_products = [
        {'product_id': 'MB001', 'name': 'iPhone 14', 'brand': 'Apple', 'quantity': 10, 'price': 999.99},
        {'product_id': 'MB002', 'name': 'Galaxy S23', 'brand': 'Samsung', 'quantity': 15, 'price': 849.99},
        {'product_id': 'MB003', 'name': 'Pixel 7', 'brand': 'Google', 'quantity': 8, 'price': 599.99},
    ]
    
    # Test insertion
    print("1. Testing Insertion:")
    for product in test_products:
        success, message = hash_table.add_product(product)
        print(f"   {message}")
    
    # Test search
    print("\n2. Testing Search:")
    product = hash_table.get_product('MB001')
    print(f"   Product MB001: {product['name'] if product else 'Not found'}")
    
    # Test update
    print("\n3. Testing Update:")
    success, message = hash_table.update_product('MB001', {'quantity': 12, 'price': 899.99})
    print(f"   {message}")
    
    # Test delete
    print("\n4. Testing Delete:")
    success, message = hash_table.remove_product('MB003')
    print(f"   {message}")
    
    # Test stats
    print("\n5. Testing Statistics:")
    stats = hash_table.get_inventory_stats()
    print(f"   Total Products: {stats['total_products']}")
    print(f"   Total Items: {stats['total_items']}")
    print(f"   Total Value: ${stats['total_value']:.2f}")
    print(f"   Hash Table Load Factor: {stats['hash_stats']['load_factor']}")
    print(f"   Collisions: {stats['hash_stats']['collisions']}")
    
    # Display hash table
    print("\n6. Hash Table Structure:")
    hash_table.display()