# Academic Project Marketplace - Backend API

Robust Express.js backend for the Academic Project Marketplace platform, featuring secure authentication, project management, and lead tracking.

## 🚀 Features

- **Secure Authentication:** JWT-based admin authentication.
- **Project Management:** Full CRUD operations for project listings with Cloudinary image integration.
- **Lead Tracking:** Managed workflow for student inquiries and project bookings.
- **Master Data:** Centralized management of Universities and Colleges.
- **Settings & SEO:** Dynamic control over social links, contact info, and footer metadata.
- **Analytics:** Real-time tracking of views, leads, and conversion rates.
- **Security:** Helmet, CORS, and Rate Limiting implemented.

## 🛠 Tech Stack

- **Server:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Security:** JWT, bcryptjs, Helmet, Express-Rate-Limit
- **Storage:** Cloudinary (via Multer)
- **Validation:** Express-Validator
- **Linting:** ESLint (v9 Flat Config)

## 📦 Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB Atlas account or local MongoDB instance
- Cloudinary account for image uploads

### Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root of the backend folder and add:
   ```env
   PORT=5050
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ADMIN_PASSWORD=your_admin_password
   NODE_ENV=development

   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

### Running the Server

- **Development:**
  ```bash
  npm run dev
  ```
- **Production:**
  ```bash
  npm start
  ```
- **Linting:**
  ```bash
  npm run lint
  ```

## 🗄 Seeding Data

Populate the database with initial academic data and sample projects:

```bash
# Seed Universities and Colleges
node seedAcademicData.js

# Seed Sample Projects
node seedProjects.js
```

## 📂 API Routes

| Endpoint | Description |
| :--- | :--- |
| `/api/projects` | Project listing and details |
| `/api/leads` | Booking submissions and management |
| `/api/master` | University and College data |
| `/api/admin` | Authentication and secure portal access |
| `/api/upload` | Cloudinary image upload handling |
| `/api/analytics` | Dashboard statistical data |
| `/api/settings` | Site-wide metadata and contact settings |

## 🛡 Security

The API is protected with:
- **Helmet.js** for secure HTTP headers.
- **Rate Limiting** to prevent brute-force attacks on the `/api` namespace.
- **CORS** configured for authorized frontend access.
- **JWT Middleware** for protected administrative routes.
