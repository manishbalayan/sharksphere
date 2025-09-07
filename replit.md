# E-Cell Web Platform

## Overview

This is a comprehensive university E-cell (entrepreneurship cell) web platform built with React, Express.js, and PostgreSQL. The application serves as a digital hub for entrepreneurship activities, featuring event management, blog publishing, resource sharing, and community building. It includes both a public-facing website and a complete admin panel for content management. The platform emphasizes a Material Design 3-inspired UI with smooth animations and modern interactive elements.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**React SPA with Modern Tooling**: The frontend is built as a single-page application using React with TypeScript, bundled by Vite. The app uses Wouter for client-side routing and React Query (TanStack Query) for state management and API caching.

**Material Design 3-Inspired UI System**: The interface strictly follows Material Design 3 principles with:
- Custom components built with Radix UI primitives and styled with Tailwind CSS
- Shadcn/ui component library as the foundation
- Material Symbols icon library for consistent iconography
- Framer Motion for smooth animations and page transitions
- Ripple effects on interactive elements and elevated card components

**Component Structure**: The app uses a well-organized component hierarchy with shared UI components (buttons, cards, forms), layout components (AppBar, Footer, MobileDrawer), and page-specific components. All interactive elements include hover states, focus management, and accessibility features.

**Authentication Integration**: Frontend integrates with Replit's OpenID Connect authentication system, providing seamless user login and session management with automatic token refresh.

### Backend Architecture

**Express.js REST API**: The backend follows RESTful conventions with Express.js, providing separate endpoints for public content and admin-only operations. Route protection is implemented through authentication middleware.

**Authentication Strategy**: Uses Passport.js with OpenID Connect strategy for Replit authentication. Session management is handled through PostgreSQL-backed sessions with automatic cleanup and configurable TTL.

**Data Access Layer**: Implements a storage abstraction pattern with TypeScript interfaces, providing clean separation between business logic and database operations. All database queries use Drizzle ORM with prepared statements for performance and security.

### Data Storage Solutions

**PostgreSQL Database**: Uses Neon serverless PostgreSQL as the primary database with connection pooling for optimal performance. The database schema includes tables for users, events, blog posts, resources, newsletter subscribers, community members, startups, jobs, and site statistics.

**Schema Management**: Database schema is version-controlled using Drizzle Kit migrations. The schema includes proper indexing for performance, foreign key constraints for data integrity, and default values for realistic placeholder data.

**Session Storage**: User sessions are stored in PostgreSQL using connect-pg-simple, providing persistent session management across server restarts.

### External Dependencies

**Neon Database**: Serverless PostgreSQL database with WebSocket support for real-time features and automatic scaling.

**Replit Authentication**: OpenID Connect provider for user authentication, eliminating the need for custom user management.

**UI Component Libraries**: 
- Radix UI for accessible primitive components
- Shadcn/ui for pre-built styled components
- Material Symbols for consistent iconography
- Framer Motion for animations and transitions

**Development Tools**: Vite for fast development builds, TypeScript for type safety, Tailwind CSS for styling, and ESLint/Prettier for code quality.

The architecture emphasizes type safety, developer experience, and maintainability while providing a production-ready platform for university entrepreneurship activities.