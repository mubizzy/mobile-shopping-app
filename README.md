# React Native Shopping App

A mobile shopping application built with React Native, Expo, React Navigation, Zustand, Supabase, TypeScript, and NativeWind.

## Features

- User authentication (signup, login, logout) using Supabase
- Product management (list, add) with Supabase database
- State management with Zustand
- UI styling with NativeWind (Tailwind CSS)
- TypeScript for type safety

## Prerequisites

- Node.js (v14 or newer)
- npm or yarn
- Expo CLI
- Supabase account

## Setup

1. Clone the repository

```bash
git clone <repository-url>
cd react-assesment
```

2. Install dependencies

```bash
npm install
```

3. Configure Supabase

   - Create a new project in Supabase
   - Enable Email Auth in Authentication settings
   - Get your Supabase URL and anon key from the project settings
   - Update the `lib/supabase.ts` file with your Supabase URL and anon key
   - Create the products table by running the SQL in `supabase-schema.sql` in the Supabase SQL editor

```typescript
// lib/supabase.ts
const supabaseUrl = 'YOUR_SUPABASE_URL';
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY';
```

4. Start the development server

```bash
npm start
```

5. Run on a device or emulator
   - Press `a` to run on Android emulator
   - Press `i` to run on iOS simulator (requires macOS)
   - Scan the QR code with the Expo Go app on your physical device

## Project Structure

```
├── App.tsx              # Main application component
├── babel.config.js      # Babel configuration
├── components/          # Reusable components
│   └── Navigation.tsx   # Navigation component
├── lib/                 # Library code
│   ├── store/           # Zustand stores
│   │   └── authStore.ts # Authentication store
│   └── supabase.ts      # Supabase client configuration
├── screens/                 # Application screens
│   ├── AddProductScreen.tsx  # Add product screen
│   ├── HomeScreen.tsx        # Home screen
│   ├── LoginScreen.tsx       # Login screen
│   ├── ProductListScreen.tsx # Product list screen
│   └── SignupScreen.tsx      # Signup screen
├── types/               # TypeScript type definitions
│   └── navigation.ts    # Navigation types
└── tailwind.config.js   # Tailwind CSS configuration
```

## Setting Up the Products Feature

The application includes a product management feature that requires a `products` table in your Supabase database. To set up this table:

1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. Copy the contents of the `supabase-schema.sql` file from this project
4. Paste and run the SQL in the Supabase SQL Editor

This will create the necessary table with the correct permissions for storing and retrieving products.

## Using the Products Feature

1. Navigate to the Home screen
2. Click on "See All" in the Featured Products section to view all products
3. On the Product List screen, click "Add New" to add a new product
4. Fill in the product details and click "Add Product" to save

## License

MIT