# Overview

This is a modern full-stack coffee shop website built with React, TypeScript, Express.js, and PostgreSQL. The application showcases Stellar Coffee Co., featuring product listings, location information, customer testimonials, and newsletter subscriptions. The frontend uses a component-driven architecture with shadcn/ui components, while the backend provides a RESTful API structure with database integration through Drizzle ORM.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework & Build Tools:**
- **Vite + React 18**: Modern development environment with fast HMR and TypeScript support
- **TypeScript**: Full type safety across the application
- **Wouter**: Lightweight client-side routing for single-page application navigation

**UI & Styling:**
- **Tailwind CSS**: Utility-first styling with custom design system variables
- **shadcn/ui**: Pre-built accessible components built on Radix UI primitives
- **Custom Design System**: Coffee shop themed color palette with dark/light mode support
- **CSS Variables**: Centralized theming system with consistent spacing and colors

**State Management:**
- **TanStack Query**: Server state management, caching, and data fetching
- **React Hook Form**: Form state management with validation
- **Zustand** (implied): Client-side state management for UI state

**Component Structure:**
- **Atomic Design**: Components organized into UI primitives, composed sections, and full pages
- **Custom Hooks**: Reusable logic for mobile detection, scroll animations, and toast notifications
- **Type-Safe Props**: All components use TypeScript interfaces for props validation

## Backend Architecture

**Server Framework:**
- **Express.js**: RESTful API server with middleware support
- **TypeScript**: Full type safety on the backend
- **ESM Modules**: Modern JavaScript module system

**Database Layer:**
- **PostgreSQL**: Primary database with connection via Neon serverless
- **Drizzle ORM**: Type-safe database operations with schema migrations
- **Schema-First Design**: Database schema defined in TypeScript with automatic type generation

**Development Features:**
- **Hot Reloading**: Development server with automatic restart on changes
- **Logging Middleware**: Request/response logging for API endpoints
- **Error Handling**: Centralized error handling middleware
- **CORS Support**: Cross-origin request handling

## Data Models

**Core Entities:**
- **Users**: Authentication and profile information
- **Products**: Coffee products with pricing, images, and categories
- **Locations**: Coffee shop locations with addresses and operating hours
- **Newsletter Subscriptions**: Email subscription management

**Schema Features:**
- **UUID Primary Keys**: Using PostgreSQL's gen_random_uuid()
- **Timestamps**: Automatic created_at tracking
- **Data Validation**: Zod schema validation for API inputs
- **Type Generation**: Automatic TypeScript types from database schema

## External Dependencies

**Database & Infrastructure:**
- **Neon Database**: Serverless PostgreSQL hosting
- **Drizzle Kit**: Database migrations and schema management

**UI & Design:**
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Typography (Inter, DM Sans, Fira Code, Geist Mono)

**Development Tools:**
- **Vite**: Build tool and development server
- **ESBuild**: Fast JavaScript/TypeScript bundling
- **PostCSS**: CSS processing with Autoprefixer

**Frontend Libraries:**
- **TanStack Query**: Data fetching and caching
- **React Hook Form**: Form handling and validation
- **Wouter**: Lightweight routing
- **date-fns**: Date manipulation utilities
- **clsx + tailwind-merge**: Conditional CSS class handling

**Authentication & Sessions:**
- **connect-pg-simple**: PostgreSQL session storage
- **express-session**: Session management middleware

**Development Environment:**
- **Replit Integration**: Cartographer plugin for development insights
- **Runtime Error Overlay**: Development error handling
- **TypeScript**: Static type checking and IntelliSense