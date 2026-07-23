import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { User, Category, Product, Cart, CartItem } from './src/models/index.js';

dotenv.config();

const categoriesData = [
  { name: 'Electronics', description: 'Gadgets, devices, and computing hardware' },
  { name: 'Books', description: 'Fiction, non-fiction, academic books, and literature' },
  { name: 'Fashion', description: 'Clothing, footwear, watches, and accessories' },
  { name: 'Home & Kitchen', description: 'Appliances, decor, cookware, and furniture' },
  { name: 'Sports & Outdoors', description: 'Fitness equipment, athletic gear, and camping supplies' }
];

const productsTemplate = {
  Electronics: [
    { title: 'Premium Wireless Headphones', description: 'Active noise-cancelling headphones with 40h battery life and high fidelity audio.', price: 199.99, stock: 45, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500' },
    { title: 'Ergonomic Mechanical Keyboard', description: 'Hot-swappable tactile switches, RGB backlighting, and solid aluminum build.', price: 129.50, stock: 30, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500' },
    { title: 'Ultra-Wide 4K Gaming Monitor', description: '34-inch curved display, 144Hz refresh rate, 1ms response time, HDR400.', price: 449.99, stock: 15, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500' },
    { title: 'Fast Charging Power Bank', description: '20000mAh capacity, dual USB-C power delivery, and smart indicator lights.', price: 39.99, stock: 120, image: 'https://images.unsplash.com/photo-1609592424109-dd9892f1b17c?w=500' },
    { title: 'Smart Fitness Smartwatch', description: 'Heart rate monitor, built-in GPS, sleep tracking, and up to 10 days of battery life.', price: 179.99, stock: 60, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500' }
  ],
  Books: [
    { title: 'The Clean Coder', description: 'A Code of Conduct for Professional Programmers by Robert C. Martin.', price: 29.99, stock: 25, image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500' },
    { title: 'Designing Data-Intensive Applications', description: 'The big ideas behind reliable, scalable, and maintainable systems by Martin Kleppmann.', price: 42.50, stock: 40, image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500' },
    { title: 'Refactoring', description: 'Improving the Design of Existing Code by Martin Fowler.', price: 37.99, stock: 18, image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=500' },
    { title: 'Eloquent JavaScript', description: 'A Modern Introduction to Programming by Marijn Haverbeke.', price: 24.95, stock: 50, image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=500' },
    { title: 'Introduction to Algorithms', description: 'Comprehensive guide to algorithms and data structures by Cormen, Leiserson, Rivest, and Stein.', price: 89.99, stock: 10, image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=500' }
  ],
  Fashion: [
    { title: 'Classic Leather Jacket', description: '100% genuine lambskin leather bomber jacket with zippered pockets.', price: 249.00, stock: 12, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500' },
    { title: 'Minimalist Stainless Steel Watch', description: 'Water-resistant luxury quartz watch with a sleek black mesh strap.', price: 115.00, stock: 35, image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500' },
    { title: 'Athletic Running Sneakers', description: 'Breathable mesh upper with advanced impact absorption soles.', price: 85.00, stock: 80, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500' },
    { title: 'Premium Cotton Hooded Sweatshirt', description: 'Soft interior lining, adjustable drawstring, and unisex tailored fit.', price: 45.00, stock: 150, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500' },
    { title: 'Polarized Wayfarer Sunglasses', description: 'UVA/UVB protection, lightweight frame, and scratch-resistant lenses.', price: 55.00, stock: 95, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500' }
  ],
  'Home & Kitchen': [
    { title: 'Programmable Multi-Cooker', description: '9-in-1 electric pressure cooker, slow cooker, rice cooker, and steamer.', price: 99.95, stock: 50, image: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=500' },
    { title: 'Chef Professional Knife Set', description: '8-piece high-carbon stainless steel knives with acrylic stand.', price: 149.00, stock: 20, image: 'https://images.unsplash.com/photo-1593113630400-ea4288922497?w=500' },
    { title: 'Automatic Espresso Machine', description: '15-bar pump espresso maker with integrated milk frothing steam wand.', price: 299.99, stock: 15, image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=500' },
    { title: 'Dimmable Smart Bedside Lamp', description: 'App-controlled touch desk lamp with millions of colors.', price: 34.99, stock: 75, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500' },
    { title: 'Stainless Steel Water Flask', description: 'Double-walled vacuum insulated, keeps cold for 24h, hot for 12h.', price: 24.50, stock: 200, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500' }
  ],
  'Sports & Outdoors': [
    { title: 'Ultra-Lightweight Camping Tent', description: '3-person double layer waterproof tent for hiking, trekking, and outdoors.', price: 120.00, stock: 22, image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=500' },
    { title: 'Adjustable Dumbbell Set', description: 'All-in-one selectorized dumbbells ranging from 5 to 52.5 lbs.', price: 329.00, stock: 10, image: 'https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=500' },
    { title: 'Premium Yoga Mat', description: 'Eco-friendly non-slip TPE mat with alignment lines, 6mm thickness.', price: 35.00, stock: 110, image: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=500' },
    { title: 'Waterproof Hiking Backpack', description: '50L high-capacity outdoor backpack with rain cover and hydration port.', price: 65.00, stock: 45, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500' },
    { title: 'Commuter Hybrid Bicycle', description: '21-speed lightweight aluminum frame road bike with disc brakes.', price: 499.00, stock: 8, image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=500' }
  ]
};

const seed = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
      throw new Error('MONGODB_URI is not set in environment variables');
    }

    console.log('Connecting to database...');
    await mongoose.connect(mongoUri);
    console.log('Database connected successfully.');

    // Clean up
    console.log('Clearing existing database collections...');
    await Promise.all([
      User.deleteMany({}),
      Category.deleteMany({}),
      Product.deleteMany({}),
      Cart.deleteMany({}),
      CartItem.deleteMany({})
    ]);
    console.log('Collections cleared.');

    // 1. Create Users
    console.log('Seeding Users...');
    const adminUser = await User.create({
      name: 'System Administrator',
      email: 'admin@ecommerce.com',
      password: 'AdminPass123!',
      role: 'admin'
    });

    const user1 = await User.create({
      name: 'Alice Smith',
      email: 'alice@example.com',
      password: 'Password123!',
      role: 'user'
    });

    const user2 = await User.create({
      name: 'Bob Jones',
      email: 'bob@example.com',
      password: 'Password123!',
      role: 'user'
    });

    const user3 = await User.create({
      name: 'Charlie Brown',
      email: 'charlie@example.com',
      password: 'Password123!',
      role: 'user'
    });
    console.log('Seeded users (1 admin, 3 users).');

    // 2. Create Categories
    console.log('Seeding Categories...');
    const categoriesMap = {};
    for (const cat of categoriesData) {
      const createdCategory = await Category.create(cat);
      categoriesMap[cat.name] = createdCategory._id;
    }
    console.log('Categories seeded.');

    // 3. Create Products
    console.log('Seeding 25 Products...');
    const allProducts = [];
    for (const [catName, productsList] of Object.entries(productsTemplate)) {
      const categoryId = categoriesMap[catName];
      for (const p of productsList) {
        const product = await Product.create({
          ...p,
          category: categoryId,
          createdBy: adminUser._id
        });
        allProducts.push(product);
      }
    }
    console.log('25 Products seeded successfully.');

    // 4. Create Sample Carts and CartItems for Users
    console.log('Seeding Carts and CartItems...');
    const regularUsers = [user1, user2, user3];

    for (let i = 0; i < regularUsers.length; i++) {
      const user = regularUsers[i];
      const cart = await Cart.create({
        user: user._id,
        totalPrice: 0
      });

      // Select 2 products for each user's cart
      const randomProducts = [
        allProducts[(i * 3) % allProducts.length],
        allProducts[(i * 3 + 2) % allProducts.length]
      ];

      let cartTotalPrice = 0;
      for (const prod of randomProducts) {
        const qty = 2; // Quantity 2
        const subtotal = prod.price * qty;
        cartTotalPrice += subtotal;

        await CartItem.create({
          cart: cart._id,
          product: prod._id,
          quantity: qty,
          subtotal: subtotal
        });
      }

      // Update cart total price
      cart.totalPrice = cartTotalPrice;
      await cart.save();
    }

    console.log('Carts and CartItems seeded.');
    console.log('✅ Database seeding complete.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seed();
