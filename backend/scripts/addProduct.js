// Run this script with: node scripts/addProduct.js
// Ensure your backend server is running on port 5000

async function addProduct() {
  const API_URL = 'http://localhost:5000/api';
  
  try {
    // 1. Login to get the Token
    console.log('Logging in as superadmin...');
    const loginRes = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ loginId: 'superadmin', password: 'admin123' })
    });

    if (!loginRes.ok) throw new Error(`Login failed: ${loginRes.statusText}`);
    const { token } = await loginRes.json();
    console.log('Login successful.');

    // 2. Get an existing Category ID
    console.log('Fetching categories...');
    const catRes = await fetch(`${API_URL}/categories`);
    const categories = await catRes.json();

    if (!categories || categories.length === 0) {
      throw new Error('No categories found. Please create a category first.');
    }
    
    const categoryId = categories[0]._id;
    console.log(`Selected Category: ${categories[0].name}`);

    // 3. Create the Product
    const newProduct = {
      name: "New Automated Product",
      sku: `AUTO-${Date.now()}`,
      category: categoryId,
      price: 199.99,
      description: "This product was added via a Node.js script.",
      imageUrl: "https://placehold.co/600x400",
      materials: ["Steel", "Glass"],
      sizes: [{ name: "Standard", dimensions: "20x20 in" }]
    };

    console.log('Adding product...');
    const prodRes = await fetch(`${API_URL}/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(newProduct)
    });

    if (!prodRes.ok) throw new Error(`Failed to add product: ${await prodRes.text()}`);
    
    const product = await prodRes.json();
    console.log('✅ Product added successfully:', product.name);
    console.log('ID:', product._id);

  } catch (error) {
    console.error('Error:', error.message);
  }
}

addProduct();