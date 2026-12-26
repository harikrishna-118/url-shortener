# ShortLink - MERN URL Shortener

ShortLink is a full-stack URL shortening application
that allows users to create short and shareable URLs
without registration.

## Features

### Public Users

- Shorten long URLs without creating an account
- Copy generated short URLs
- Redirect to original websites
- Responsive desktop and mobile interface

### Admin

- Secure admin authentication
- Unique browser visitor tracking
- Total URL and click statistics
- Daily activity charts
- Recently generated URLs
- URL deletion
- Admin logout

## Tech Stack

### Frontend

- HTML
- CSS
- JavaScript
- React.js
- React Router
- Axios
- Lucide React
- Recharts

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Nanoid

### Security

- HTTP-only authentication cookies
- Rate limiting
- Helmet
- CORS
- URL validation
- Environment variables

## Project Structure

URL-Shortener/
  backend/
    config/
    controllers/
    middleware/
    models/
    routes/
    server.js
    package.json

  frontend/
    src/
      components/
      pages/
      App.jsx
      main.jsx
      api.js
      index.css
    package.json

  .gitignore
  README.md

## Local Installation

### Backend

```bash
cd backend
npm install
npm run dev
```

Create a backend .env file with the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
BASE_URL=http://localhost:5000
ADMIN_USERNAME=your_admin_username
ADMIN_PASSWORD=your_admin_password
JWT_SECRET=your_random_secret
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/urls/shorten | Create short URL |
| GET | /:shortCode | Redirect to original URL |
| POST | /api/visitors/track | Track browser visit |
| POST | /api/admin/login | Admin login |
| POST | /api/admin/logout | Admin logout |
| GET | /api/admin/check | Verify admin authentication |
| GET | /api/admin/dashboard | Dashboard statistics |
| DELETE | /api/admin/urls/:id | Delete URL |

## Privacy and Limitations

Visitor counts represent approximate unique browsers,
not verified individual users.

URL validation and rate limiting provide basic abuse
protection but do not guarantee that destination
websites are safe.

## Project Objective

This project demonstrates full-stack MERN development,
REST API design, database integration, authentication,
analytics, responsive design and basic web security.