# Ecommerce Micro Frontends with Module Federation

A complete demonstration of Micro Frontend architecture using Webpack 5 Module Federation, featuring a multi-framework ecommerce application with independent deployable modules.

## 🎯 Demo for DevFest Lagos 2025

This project demonstrates the concepts presented in the talk: **"Micro Frontends with Module Federation: Building Scalable Apps in React & Angular"**

## 🏗️ Architecture Overview

This ecommerce platform is split into 6 independent micro frontends:

```
┌─────────────────────────────────────────────────────┐
│                 Shell App (Host)                    │
│         Navigation, Routing, Layout, Auth           │
│                Port: 3000                            │
└──────────────────┬──────────────────────────────────┘
                   │
       ┌───────────┴───────────┬─────────────┐
       │                       │             │
┌──────▼──────┐      ┌─────────▼────┐  ┌────▼────────┐
│  Products   │      │     Cart     │  │  Checkout   │
│   (React)   │      │  (Angular*)  │  │   (React)   │
│  Port: 3001 │      │  Port: 3002  │  │  Port: 3003 │
└─────────────┘      └──────────────┘  └─────────────┘
       │                       │             │
┌──────▼──────┐      ┌─────────▼────┐
│  Profile    │      │    Orders    │
│   (React)   │      │  (Angular*)  │
│  Port: 3004 │      │  Port: 3005  │
└─────────────┘      └──────────────┘

*Note: Cart and Orders are implemented as React for demo simplicity
but represent Angular modules in the architecture diagram
```

### Micro Frontends

1. **Shell (Host)** - `localhost:3000`
   - Main container application
   - Global navigation and routing
   - Loads and orchestrates all remotes
   - **Tech**: React + React Router

2. **Products** - `localhost:3001`
   - Product catalog and listing
   - Search and filtering
   - Add to cart functionality
   - **Tech**: React
   - **Exposed**: `./ProductList`

3. **Cart** - `localhost:3002`
   - Shopping cart management
   - Quantity updates
   - Cart summary
   - **Tech**: React (represents Angular)
   - **Exposed**: `./Cart`

4. **Checkout** - `localhost:3003`
   - Multi-step checkout flow
   - Shipping information
   - Payment processing
   - Order confirmation
   - **Tech**: React
   - **Exposed**: `./Checkout`

5. **Profile** - `localhost:3004`
   - User account management
   - Personal information
   - Address management
   - Preferences
   - **Tech**: React
   - **Exposed**: `./Profile`

6. **Orders** - `localhost:3005`
   - Order history
   - Order tracking
   - Order details
   - **Tech**: React (represents Angular)
   - **Exposed**: `./Orders`

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Basic understanding of React and Webpack

### Installation

1. **Clone or navigate to the project:**
```bash
cd ecommerce-microfrontends
```

2. **Install dependencies for all apps:**

You'll need to install dependencies for each micro frontend. Run these commands:

```bash
# Shell app
cd shell && npm install && cd ..

# Products
cd products && npm install && cd ..

# Cart
cd cart && npm install && cd ..

# Checkout
cd checkout && npm install && cd ..

# Profile
cd profile && npm install && cd ..

# Orders
cd orders && npm install && cd ..
```

**Or use this one-liner:**
```bash
for dir in shell products cart checkout profile orders; do (cd $dir && npm install); done
```

### Running the Application

You need to run ALL micro frontends simultaneously for the full application to work.

**Option 1: Manual (Recommended for learning)**

Open 6 separate terminal windows and run:

```bash
# Terminal 1 - Shell (Host)
cd shell && npm start

# Terminal 2 - Products
cd products && npm start

# Terminal 3 - Cart
cd cart && npm start

# Terminal 4 - Checkout
cd checkout && npm start

# Terminal 5 - Profile
cd profile && npm start

# Terminal 6 - Orders
cd orders && npm start
```

**Option 2: Using a process manager (Advanced)**

Install `concurrently` globally:
```bash
npm install -g concurrently
```

Then run from the root directory:
```bash
concurrently \
  "cd shell && npm start" \
  "cd products && npm start" \
  "cd cart && npm start" \
  "cd checkout && npm start" \
  "cd profile && npm start" \
  "cd orders && npm start"
```

### Accessing the Application

Once all services are running:

- **Main Application**: http://localhost:3000
- **Products Standalone**: http://localhost:3001
- **Cart Standalone**: http://localhost:3002
- **Checkout Standalone**: http://localhost:3003
- **Profile Standalone**: http://localhost:3004
- **Orders Standalone**: http://localhost:3005

## 📦 Module Federation Configuration

### Shell App (Host)

```javascript
new ModuleFederationPlugin({
  name: 'shell',
  remotes: {
    products: 'products@http://localhost:3001/remoteEntry.js',
    cart: 'cart@http://localhost:3002/remoteEntry.js',
    checkout: 'checkout@http://localhost:3003/remoteEntry.js',
    profile: 'profile@http://localhost:3004/remoteEntry.js',
    orders: 'orders@http://localhost:3005/remoteEntry.js',
  },
  shared: {
    react: { singleton: true, requiredVersion: '^18.2.0' },
    'react-dom': { singleton: true, requiredVersion: '^18.2.0' },
  },
})
```

### Remote Apps (Example: Products)

```javascript
new ModuleFederationPlugin({
  name: 'products',
  filename: 'remoteEntry.js',
  exposes: {
    './ProductList': './src/components/ProductList',
  },
  shared: {
    react: { singleton: true, requiredVersion: '^18.2.0' },
    'react-dom': { singleton: true, requiredVersion: '^18.2.0' },
  },
})
```

## 🎨 Features Demonstrated

### ✅ Independent Deployment
Each micro frontend can be deployed independently without affecting others.

### ✅ Technology Freedom
Mix React and Angular (or any framework) in the same application.

### ✅ Shared Dependencies
React and ReactDOM are shared across all apps (singleton mode).

### ✅ Error Boundaries
Graceful error handling when remotes fail to load.

### ✅ Lazy Loading
Components are loaded on-demand when needed.

### ✅ Type Safety
Proper TypeScript types can be shared (not shown in this demo for simplicity).

## 📚 Key Concepts

### 1. **Host vs Remote**

- **Host (Shell)**: The main application that consumes remote modules
- **Remote**: Independent applications that expose modules to be consumed

### 2. **Shared Dependencies**

```javascript
shared: {
  react: { singleton: true },  // Only one instance across all apps
  'react-dom': { singleton: true }
}
```

The `singleton: true` flag ensures only one version of React loads, preventing conflicts.

### 3. **Dynamic Imports**

```javascript
const ProductList = lazy(() => import('products/ProductList'));
```

Remotes are loaded dynamically at runtime, not build time.

### 4. **Error Boundaries**

```jsx
<ErrorBoundary>
  <Suspense fallback={<Loading />}>
    <RemoteComponent />
  </Suspense>
</ErrorBoundary>
```

Protect your app from remote failures with proper error handling.

## 🛠️ Development

### Adding a New Micro Frontend

1. Create a new directory
2. Add `package.json` with dependencies
3. Configure `webpack.config.js` with Module Federation
4. Expose your components
5. Update Shell app to import the remote
6. Add routing in Shell app

### Project Structure

```
ecommerce-microfrontends/
├── shell/                 # Host application
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── App.js
│   │   └── index.js
│   ├── webpack.config.js
│   └── package.json
├── products/              # Products remote
│   ├── public/
│   ├── src/
│   │   └── components/
│   │       └── ProductList.js
│   ├── webpack.config.js
│   └── package.json
├── cart/                  # Cart remote
├── checkout/              # Checkout remote
├── profile/               # Profile remote
├── orders/                # Orders remote
└── README.md
```

## 🐛 Troubleshooting

### Port Already in Use

If you get "port already in use" errors:
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>
```

### Remote Not Loading

1. Ensure all apps are running
2. Check browser console for errors
3. Verify the remote URL in Shell's webpack config
4. Check CORS headers (should be allowed)

### React Version Conflicts

Ensure all apps use the same React version (18.2.0) in `package.json`.

## 🚢 Production Deployment

### Build for Production

```bash
# Build each app
cd shell && npm run build
cd ../products && npm run build
cd ../cart && npm run build
cd ../checkout && npm run build
cd ../profile && npm run build
cd ../orders && npm run build
```

### Deployment Strategy

1. **Deploy remotes first** to their respective URLs
2. **Update Shell app** with production remote URLs
3. **Deploy Shell app** last

Example production webpack config:
```javascript
remotes: {
  products: 'products@https://products.yourapp.com/remoteEntry.js',
  cart: 'cart@https://cart.yourapp.com/remoteEntry.js',
  // ...
}
```

## 📖 Learning Resources

- [Webpack Module Federation Docs](https://webpack.js.org/concepts/module-federation/)
- [Micro Frontends](https://micro-frontends.org/)
- [Module Federation Examples](https://github.com/module-federation/module-federation-examples)

## 🎓 Presentation Notes

This code accompanies the DevFest Lagos 2025 presentation. Key talking points:

1. **Architecture**: How the apps are structured
2. **Configuration**: Module Federation setup
3. **Benefits**: Team autonomy, independent deployments
4. **Challenges**: Dependency management, testing
5. **Best Practices**: Error boundaries, shared dependencies

## 🤝 Contributing

This is a demo project for educational purposes. Feel free to:
- Fork and experiment
- Add new micro frontends
- Improve error handling
- Add state management
- Implement actual backend integration

## 📝 License

MIT License - Feel free to use this code for learning and presentations.

## 👨‍💻 Author

Created for DevFest Lagos 2025
**Talk**: "Micro Frontends with Module Federation: Building Scalable Apps in React & Angular"

---

## 🎯 Next Steps

1. **Run the app** and explore the architecture
2. **Make changes** to one micro frontend and see hot reload
3. **Break things** - try stopping one remote and see error boundaries
4. **Add features** - implement shared state or event bus
5. **Deploy** - try deploying each app independently

Happy coding! 🚀
