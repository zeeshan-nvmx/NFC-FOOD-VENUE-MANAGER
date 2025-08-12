# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React-based NFC Food Venue Manager frontend application that manages stalls, customers, orders, and card recharging in a food venue context. The application supports multiple user roles including Master Admin, Recharger, Recharger Admin, Stall Admin, and Stall Cashier.

## Common Development Commands

- **Development server**: `npm run dev` - Starts Vite dev server with HMR
- **Build**: `npm run build` - Builds production bundle using Vite
- **Lint**: `npm run lint` - Runs ESLint on JS/JSX files with max 0 warnings
- **Preview**: `npm run preview` - Preview production build locally

## Architecture Overview

### Tech Stack
- **Frontend**: React 18 + Vite (using SWC for fast refresh)
- **Styling**: SCSS modules with global color/mixin variables
- **Routing**: React Router v6 with createBrowserRouter
- **HTTP Client**: Axios with interceptors for token management
- **UI Components**: Ant Design (antd) for consistent UI elements
- **State Management**: React Context (AuthContext, CartContext)
- **Notifications**: React Hot Toast

### Project Structure

- **`/src/app/`** - Main App component with CartContext provider
- **`/src/routes/`** - Router configuration with all route definitions
- **`/src/layouts/`** - RootLayout with navigation and authentication guards
- **`/src/context/`** - React contexts (AuthContext, CartContext)
- **`/src/configurations/`** - API endpoints and base URL configuration
- **`/src/utilities/`** - Axios instance, constants, and utility functions
- **`/src/hooks/`** - Custom React hooks (useAxios, useLocalStorage, useToggler)
- **`/src/components/`** - Organized by feature: auth, cart, customer, stall, etc.
- **`/src/pages/`** - Page-level components that combine multiple components
- **`/src/global/`** - SCSS variables and mixins shared across components

### Key Patterns

#### Authentication
- Token-based authentication stored in localStorage
- Axios interceptors automatically add Bearer tokens to requests
- 401 responses automatically clear localStorage and reload page
- RootLayout guards routes requiring authentication

#### API Integration
- Centralized API configuration in `configurations.js`
- Axios instance with request/response interceptors in `axiosInstance.js`
- Custom `useAxios` hook for consistent API calling patterns

#### Component Organization
- Each component has its own directory with `.jsx` and `.module.scss` files
- SCSS modules prevent style conflicts
- Components are organized by feature/domain (auth, cart, customer, stall, etc.)

#### User Roles
- Five distinct roles: masterAdmin, recharger, rechargerAdmin, stallAdmin, stallCashier
- Role constants defined in `utilities/constants.js`
- Different UI/functionality based on user role

### Backend Integration
- Production API: `https://nfc-food-stall-venue-management-production.up.railway.app/api/v1`
- Localhost development API commented out in configurations

### Printing Features
- `react-to-print` and `react-thermal-printer` for receipt generation
- Receipt component in cart module handles order printing