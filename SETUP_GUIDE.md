# DEGMAK ESTATES - Laravel + React Real Estate Application

## 🎯 Project Migration Complete

This project has been successfully transformed from a traditional PHP application to a modern Laravel 11 + React 19 + Tailwind CSS 4 application.

## 📦 Tech Stack

- **Backend**: Laravel 11
- **Frontend**: React 19 with TypeScript
- **Styling**: Tailwind CSS 4
- **Build Tool**: Vite 7
- **Bridge**: Inertia.js
- **Icons**: Lucide React
- **Database**: MySQL/MariaDB

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
# Install PHP dependencies
composer install

# Install Node.js dependencies
npm install
```

### 2. Environment Configuration

```bash
# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Configure database in .env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=real_estate
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

### 3. Database Setup

```bash
# Create database
mysql -u root -p
CREATE DATABASE real_estate;
exit;

# Run migrations
php artisan migrate

# Optional: Seed database with states
php artisan db:seed
```

### 4. Storage Setup

```bash
# Create storage symlink for public access
php artisan storage:link

# Create necessary directories
mkdir -p storage/app/public/properties
mkdir -p storage/app/public/users
```

### 5. Copy Images from Old Project

```bash
# Copy property images
cp -r "Real-ESTATE/admin/property/*" storage/app/public/properties/

# Copy user images
cp -r "Real-ESTATE/admin/users/*" storage/app/public/users/

# Copy other images
cp -r "Real-ESTATE/Images/*" public/images/
```

### 6. Build and Run

```bash
# Development mode (runs both Laravel and Vite dev servers)
npm run dev

# In another terminal, start Laravel server
php artisan serve

# Production build
npm run build
```

## 📁 Project Structure

```
realEstate/
├── app/
│   ├── Http/Controllers/
│   │   ├── AuthController.php       # User & Admin authentication
│   │   ├── PropertyController.php   # Property CRUD operations
│   │   ├── HomeController.php       # Homepage & contact
│   │   ├── AdminController.php      # Admin panel management
│   │   └── ProfileController.php    # User profile management
│   └── Models/
│       ├── User.php                 # User model (u_id primary key)
│       ├── Property.php             # Property model (pid primary key)
│       ├── Admin.php                # Admin model (a_id primary key)
│       ├── Contact.php              # Contact form submissions
│       ├── State.php                # States/locations
│       └── About.php                # About page content
├── resources/
│   └── js/
│       ├── layouts/
│       │   ├── Layout.tsx           # Main public layout
│       │   └── AdminLayout.tsx      # Admin panel layout
│       └── pages/
│           ├── Home.tsx             # Homepage
│           ├── About.tsx            # About page
│           ├── Contact.tsx          # Contact page
│           ├── Properties/
│           │   ├── Index.tsx        # Property listings
│           │   ├── Detail.tsx       # Property details
│           │   └── Submit.tsx       # Submit property form
│           ├── Profile/
│           │   └── Show.tsx         # User profile
│           └── Admin/
│               ├── Dashboard.tsx    # Admin dashboard
│               ├── UsersList.tsx    # Manage users
│               ├── AgentsList.tsx   # Manage agents
│               ├── PropertiesList.tsx # Manage properties
│               └── PropertyAdd.tsx  # Add property (admin)
├── routes/
│   └── web.php                      # All application routes
└── database/
    └── migrations/                  # Database schema
```

## 🔑 Key Features

### Public Features
- **Homepage**: Hero section, featured properties, statistics, services
- **Property Listings**: Browse all properties with filters
- **Property Details**: Full property information with image carousel
- **About Us**: Company information and services
- **Contact**: Contact form with validation

### User Features (Authenticated)
- **User Registration/Login**: Custom authentication system
- **Submit Property**: Add properties with up to 5 images
- **My Properties**: View and manage submitted properties
- **Profile Management**: Update profile information and image

### Admin Features (Admin Panel)
- **Dashboard**: Statistics overview (users, properties, agents)
- **User Management**: View all users, agents, delete users
- **Property Management**: View all properties, delete properties
- **Add Property**: Submit properties on behalf of users

## 🗄️ Database Schema

### Custom Primary Keys
All tables use custom primary keys matching the original PHP application:

- **users**: `u_id` (Primary Key)
- **property**: `pid` (Primary Key)
- **admin**: `a_id` (Primary Key)
- **contact**: `c_id` (Primary Key)
- **state**: `sid` (Primary Key)
- **about**: `id` (Primary Key)

### Important Tables

**users**
- Stores all users (both regular users and agents)
- `u_type` field: 'user' or 'agent'
- Custom columns: u_fname, u_lname, u_email, u_phone, u_pass, u_image

**property**
- All property listings
- Links to users via `uid` foreign key
- 5 image fields: image, image2, image3, image4, image5
- Custom columns: title, type, bedroom, bathroom, kitchen, balcony, hall, floor, totalfloor, area, price, location, city, state, description, status

**admin**
- Admin users separate from regular users
- Custom columns: a_fname, a_lname, a_email, a_pass

## 🎨 Styling

### Color Scheme
- Primary: `rgb(32,32,100)` - Deep blue
- Secondary: `rgb(20,20,63)` - Darker blue
- All components use Tailwind CSS 4 with custom color classes

### Responsive Design
- Mobile-first approach
- Responsive navigation with hamburger menu
- Grid layouts adapt to screen sizes
- Touch-friendly interface

## 🔐 Authentication

### User Authentication
- Route: `/login`, `/register`
- Session-based authentication
- Custom middleware: `auth` (checks session)
- Password stored as plain text (matching original system)

### Admin Authentication
- Route: `/admin/login`
- Separate admin session
- Custom middleware: `admin` (checks admin session)
- Admin logout: `/admin/logout`

## 📝 Routes Overview

### Public Routes
- `GET /` - Homepage
- `GET /about` - About page
- `GET /contact` - Contact page
- `POST /contact` - Submit contact form
- `GET /properties` - Property listings
- `GET /properties/{pid}` - Property details

### Authentication Routes
- `GET /login` - Login page
- `POST /login` - Process login
- `GET /register` - Registration page
- `POST /register` - Process registration
- `POST /logout` - User logout

### Protected User Routes (requires auth)
- `GET /submit-property` - Submit property form
- `POST /submit-property` - Process property submission
- `GET /my-properties` - User's properties
- `GET /profile` - View own profile
- `GET /profile/{id}` - View any user profile
- `POST /profile/update` - Update profile

### Admin Routes (requires admin)
- `GET /admin/dashboard` - Admin dashboard
- `GET /admin/users` - All users list
- `DELETE /admin/users/{id}` - Delete user
- `GET /admin/agents` - Agents list
- `GET /admin/properties` - All properties
- `GET /admin/properties/add` - Add property form
- `POST /admin/properties/add` - Process property addition
- `DELETE /admin/properties/{id}` - Delete property

## 🖼️ Image Upload

### Property Images
- Up to 5 images per property
- Stored in: `storage/app/public/properties/`
- Accessed via: `/storage/properties/{filename}`

### User Images
- Profile pictures
- Stored in: `storage/app/public/users/`
- Accessed via: `/storage/users/{filename}`

## 🔧 Development Commands

```bash
# Watch for file changes (hot reload)
npm run dev

# Build for production
npm run build

# Run migrations
php artisan migrate

# Rollback migrations
php artisan migrate:rollback

# Clear cache
php artisan cache:clear
php artisan config:clear
php artisan route:clear
php artisan view:clear

# Generate IDE helper (if installed)
php artisan ide-helper:generate
```

## 🐛 Troubleshooting

### Storage Link Not Working
```bash
# Delete existing symlink
rm public/storage

# Recreate symlink
php artisan storage:link
```

### Images Not Displaying
- Check that `storage/app/public` exists
- Verify symlink: `public/storage` → `storage/app/public`
- Check file permissions (755 for directories, 644 for files)
- Ensure images are in correct directories

### Vite Not Running
```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Database Connection Issues
- Verify database credentials in `.env`
- Ensure MySQL/MariaDB is running
- Check database name matches `.env`

## 📊 Admin Credentials

After running migrations, create admin manually:

```sql
INSERT INTO admin (a_fname, a_lname, a_email, a_pass) 
VALUES ('Admin', 'User', 'degestates@yahool.com', 'admin123');
```

## 🎯 Next Steps

1. **Seed Database**: Add initial states/locations
2. **Test All Features**: Registration, login, property submission
3. **Copy Old Data**: Migrate existing users/properties from old database
4. **Configure Email**: Set up mail credentials for contact form
5. **Deploy**: Set up production server (Apache/Nginx + PHP-FPM)

## 📄 License

Proprietary - DEGMAK ESTATES

## 👨‍💻 Support

For issues or questions, contact the development team.

---

**Built with ❤️ using Laravel + React + Tailwind CSS**
