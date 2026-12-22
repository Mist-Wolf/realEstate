# 🏠 DEGMAK ESTATES - Application Map

## 📍 Application Routes & Components

```
┌─────────────────────────────────────────────────────────────────┐
│                    DEGMAK ESTATES APPLICATION                   │
│                  Laravel 11 + React 19 + Tailwind               │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                         PUBLIC ROUTES                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  GET /                          → Home.tsx                      │
│  ├── Hero Section                                               │
│  ├── What We Do (4 cards)                                       │
│  ├── Featured Properties Grid                                   │
│  ├── Statistics Section                                         │
│  └── Why Choose Us                                              │
│                                                                 │
│  GET /about                     → About.tsx                     │
│  ├── Company Description                                        │
│  ├── Services List (4 items)                                    │
│  └── Why Choose Us Cards                                        │
│                                                                 │
│  GET /contact                   → Contact.tsx                   │
│  ├── Contact Form (validated)                                   │
│  ├── Contact Info Cards                                         │
│  └── CTA Section                                                │
│  POST /contact                  → ContactController@store       │
│                                                                 │
│  GET /properties                → Properties/Index.tsx          │
│  ├── Property Cards Grid                                        │
│  ├── Bed/Bath/Price Display                                     │
│  └── Status Badges                                              │
│                                                                 │
│  GET /properties/{pid}          → Properties/Detail.tsx         │
│  ├── Image Carousel (5 images)                                  │
│  ├── Property Specifications                                    │
│  ├── Description                                                │
│  ├── Agent Contact Info                                         │
│  └── Property Summary Table                                     │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    AUTHENTICATION ROUTES                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  GET /login                     → Fortify Login Page            │
│  POST /login                    → AuthController@login          │
│  ├── Validates credentials                                      │
│  ├── Creates session                                            │
│  └── Redirects to /                                             │
│                                                                 │
│  GET /register                  → Fortify Register Page         │
│  POST /register                 → AuthController@register       │
│  ├── Validates input                                            │
│  ├── Creates user record                                        │
│  ├── Handles image upload                                       │
│  └── Auto-login + redirect                                      │
│                                                                 │
│  POST /logout                   → AuthController@logout         │
│  └── Destroys session                                           │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                   PROTECTED USER ROUTES                         │
│                    (requires auth middleware)                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  GET /submit-property           → Properties/Submit.tsx         │
│  ├── Multi-section Form                                         │
│  ├── Basic Info (title, type)                                   │
│  ├── Property Details (BHK, bed, bath)                          │
│  ├── Price & Location                                           │
│  ├── Description (textarea)                                     │
│  └── 5 Image Uploads with Preview                               │
│  POST /submit-property          → PropertyController@store     │
│  ├── Validates all fields                                       │
│  ├── Handles 5 image uploads                                    │
│  └── Stores in database                                         │
│                                                                 │
│  GET /my-properties             → PropertyController@userProps  │
│  └── Shows logged-in user's properties                          │
│                                                                 │
│  GET /profile                   → Profile/Show.tsx              │
│  ├── Shows current user profile                                 │
│  ├── Edit mode toggle                                           │
│  ├── Update form (name, phone, image)                           │
│  └── User's properties list                                     │
│                                                                 │
│  GET /profile/{id}              → Profile/Show.tsx              │
│  └── View any user's public profile                             │
│                                                                 │
│  POST /profile/update           → ProfileController@update     │
│  ├── Validates changes                                          │
│  ├── Updates user record                                        │
│  └── Handles profile image                                      │
│                                                                 │
│  PUT /properties/{pid}          → PropertyController@update    │
│  └── Update property details                                    │
│                                                                 │
│  DELETE /properties/{pid}       → PropertyController@destroy   │
│  └── Delete property (owner only)                               │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                       ADMIN PANEL ROUTES                        │
│                    (requires admin middleware)                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  GET /admin/dashboard           → Admin/Dashboard.tsx          │
│  ├── Welcome Card                                               │
│  ├── Total Users Card (blue)                                    │
│  ├── Total Properties Card (green)                              │
│  ├── Total Agents Card (purple)                                 │
│  ├── Available Properties Card (orange)                         │
│  └── Quick Actions Panel                                        │
│                                                                 │
│  GET /admin/users               → Admin/UsersList.tsx          │
│  ├── Table of all users                                         │
│  ├── User type badges                                           │
│  ├── View profile button                                        │
│  └── Delete user button                                         │
│  DELETE /admin/users/{id}       → AdminController@deleteUser   │
│                                                                 │
│  GET /admin/agents              → Admin/AgentsList.tsx         │
│  ├── Agent cards with images                                    │
│  ├── Contact information                                        │
│  ├── Property count display                                     │
│  └── View profile button                                        │
│                                                                 │
│  GET /admin/properties          → Admin/PropertiesList.tsx     │
│  ├── Table of all properties                                    │
│  ├── Property images                                            │
│  ├── Owner information                                          │
│  ├── Status badges                                              │
│  ├── View details button                                        │
│  └── Delete button                                              │
│  DELETE /admin/properties/{id}  → AdminController@propertyDel  │
│                                                                 │
│  GET /admin/properties/add      → Admin/PropertyAdd.tsx        │
│  ├── Complete property form                                     │
│  ├── Admin can add on behalf of users                           │
│  ├── All property fields                                        │
│  └── 5 image uploads                                            │
│  POST /admin/properties/add     → AdminController@propertyAdd  │
│                                                                 │
│  POST /admin/logout             → AuthController@adminLogout   │
│  └── Destroys admin session                                     │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                      DATABASE STRUCTURE                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  users (Primary Key: u_id)                                      │
│  ├── u_fname, u_lname                                           │
│  ├── u_email (unique)                                           │
│  ├── u_phone                                                    │
│  ├── u_pass (plain text)                                        │
│  ├── u_type (user/agent)                                        │
│  └── u_image                                                    │
│                                                                 │
│  property (Primary Key: pid)                                    │
│  ├── uid (foreign → users.u_id)                                 │
│  ├── title, type                                                │
│  ├── bedroom, bathroom, kitchen, balcony, hall                  │
│  ├── floor, totalfloor, area                                    │
│  ├── price, location, city, state                               │
│  ├── description                                                │
│  ├── image, image2, image3, image4, image5                      │
│  └── status (available/sold/rent)                               │
│                                                                 │
│  admin (Primary Key: a_id)                                      │
│  ├── a_fname, a_lname                                           │
│  ├── a_email (unique)                                           │
│  └── a_pass (plain text)                                        │
│                                                                 │
│  contact (Primary Key: c_id)                                    │
│  ├── name, email, phone                                         │
│  ├── subject, message                                           │
│  └── created_at                                                 │
│                                                                 │
│  state (Primary Key: sid)                                       │
│  └── sname                                                      │
│                                                                 │
│  about (Primary Key: id)                                        │
│  ├── title                                                      │
│  └── content                                                    │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                        FILE STORAGE                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  storage/app/public/properties/                                 │
│  └── {filename}.jpg/png/etc                                     │
│      ↓ symlinked to                                             │
│  public/storage/properties/                                     │
│  └── Accessible via: /storage/properties/{filename}             │
│                                                                 │
│  storage/app/public/users/                                      │
│  └── {filename}.jpg/png/etc                                     │
│      ↓ symlinked to                                             │
│  public/storage/users/                                          │
│  └── Accessible via: /storage/users/{filename}                  │
│                                                                 │
│  public/images/                                                 │
│  └── General images (logo, backgrounds, etc.)                   │
│  └── Accessible via: /images/{filename}                         │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    COMPONENT HIERARCHY                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Layout.tsx (Public Pages)                                      │
│  ├── Header                                                     │
│  │   ├── Logo                                                   │
│  │   ├── Navigation Menu                                        │
│  │   ├── User Dropdown (if logged in)                           │
│  │   └── Mobile Menu Toggle                                     │
│  ├── {children} (page content)                                  │
│  └── Footer                                                     │
│      ├── About section                                          │
│      ├── Quick Links                                            │
│      └── Copyright                                              │
│                                                                 │
│  AdminLayout.tsx (Admin Pages)                                  │
│  ├── Sidebar                                                    │
│  │   ├── Logo/Title                                             │
│  │   ├── Dashboard Link                                         │
│  │   ├── Users Section                                          │
│  │   │   ├── All Users                                          │
│  │   │   └── Agents                                             │
│  │   ├── Properties Section                                     │
│  │   │   ├── All Properties                                     │
│  │   │   └── Add Property                                       │
│  │   └── Logout                                                 │
│  ├── Top Navbar                                                 │
│  │   ├── Menu Toggle                                            │
│  │   └── Welcome Message                                        │
│  └── {children} (admin page content)                            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                      USER FLOW DIAGRAM                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  New Visitor                                                    │
│      │                                                          │
│      ├─→ Browse Properties (public)                             │
│      ├─→ View Property Details (public)                         │
│      ├─→ Read About Us (public)                                 │
│      ├─→ Contact Form (public)                                  │
│      │                                                          │
│      └─→ Register                                               │
│           │                                                     │
│           ├─→ As User                                           │
│           │    ├─→ Submit Property                              │
│           │    ├─→ Manage Properties                            │
│           │    └─→ Edit Profile                                 │
│           │                                                     │
│           └─→ As Agent                                          │
│                ├─→ Submit Property (as agent)                   │
│                ├─→ Profile shows "Agent" badge                  │
│                └─→ Listed in Agents section                     │
│                                                                 │
│  Admin User                                                     │
│      │                                                          │
│      └─→ Admin Login (/admin/login)                             │
│           │                                                     │
│           ├─→ View Dashboard (statistics)                       │
│           ├─→ Manage Users (view/delete)                        │
│           ├─→ View Agents                                       │
│           ├─→ Manage Properties (view/delete)                   │
│           ├─→ Add Property (on behalf of users)                 │
│           └─→ Admin Logout                                      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    TECHNOLOGY STACK                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Backend Layer                                                  │
│  ├── PHP 8.2+                                                   │
│  ├── Laravel 11.x                                               │
│  ├── MySQL 5.7+ / MariaDB 10.3+                                 │
│  └── Eloquent ORM                                               │
│                                                                 │
│  Frontend Layer                                                 │
│  ├── React 19.x                                                 │
│  ├── TypeScript 5.x                                             │
│  ├── Tailwind CSS 4.x                                           │
│  └── Lucide React (icons)                                     │
│                                                                 │
│  Bridge Layer                                                   │
│  ├── Inertia.js 2.x                                             │
│  └── Server-side rendering                                      │
│                                                                 │
│  Build Tools                                                    │
│  ├── Vite 7.x                                                   │
│  ├── Laravel Vite Plugin                                        │
│  └── Tailwind Vite Plugin                                       │
│                                                                 │
│  Development Tools                                              │
│  ├── Composer (PHP dependencies)                                │
│  ├── NPM (JS dependencies)                                      │
│  └── Artisan (Laravel CLI)                                      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════

Total Components: 14 React components  
Total Controllers: 5 PHP controllers  
Total Models: 6 Eloquent models  
Total Migrations: 6 database migrations  
Total Routes: 25+ routes  

Status: ✅ 100% COMPLETE

═══════════════════════════════════════════════════════════════════
```
