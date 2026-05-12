# Lost & Found Campus Portal

A web application designed to help students report and recover lost items within a campus environment

## Features

- **User Authentication** — Register and login with email/password (passwords hashed with bcryptjs)
- **Report Lost Items** — Post details about items you've lost on campus
- **Report Found Items** — Post details about items you've found on campus
- **Browse Items** — View all active lost & found posts from the campus community
- **Search** — Search items by name in real-time
- **Filter** — Filter by type (lost/found) and category
- **Contact Info** — View poster's contact details to reconnect
- **My Posts** — Manage your own listings (resolve or delete)
- **Responsive Design** — Works on desktop and mobile

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB (via Mongoose) |
| Auth | express-session + connect-mongo |
| Security | bcryptjs password hashing |

---

## Project Structure

```
lost-found-portal/
├── server.js              # Main Express server
├── package.json
├── .env.example           # Environment variables template
├── models/
│   ├── User.js            # User schema (name, email, password)
│   └── Item.js            # Item schema (name, desc, location, date, type...)
├── routes/
│   ├── auth.js            # /api/auth — register, login, logout, me
│   └── items.js           # /api/items — CRUD for items
├── middleware/
│   └── auth.js            # Session-based auth middleware
└── public/
    ├── index.html         # Single-page frontend
    ├── css/style.css      # Styles
    └── js/app.js          # Frontend JavaScript
```

---

## Database Schema

### Users Collection
```json
{
  "name": "string",
  "email": "string (unique)",
  "password": "string (bcrypt hashed)",
  "createdAt": "date"
}
```

### Items Collection
```json
{
  "name": "string",
  "description": "string",
  "location": "string",
  "date": "date",
  "type": "lost | found",
  "category": "electronics | clothing | accessories | books | keys | wallet | id-card | other",
  "status": "active | resolved",
  "postedBy": "ObjectId → User",
  "createdAt": "date"
}
```

---

## Getting Started

### Prerequisites
- **Node.js** v16+
- **MongoDB** running locally (or MongoDB Atlas URI)

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/your-username/lost-found-portal.git
cd lost-found-portal

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env with your values

# 4. Start the server
npm start
# or for development with auto-restart:
npm run dev
```

Visit **http://localhost:3000** in your browser.

---

## API Endpoints

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| POST | /api/auth/logout | Logout |
| GET | /api/auth/me | Get current user |

### Items
| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/items | Get all items (supports ?search, ?type, ?category) |
| POST | /api/items | Create new item (auth required) |
| GET | /api/items/my | Get current user's items (auth required) |
| PATCH | /api/items/:id/resolve | Mark item as resolved (auth required, owner only) |
| DELETE | /api/items/:id | Delete item (auth required, owner only) |

---

## Security

- Passwords are hashed using **bcryptjs** (salt rounds: 12) before storage
- Sessions are stored in MongoDB via **connect-mongo**
- All item creation/modification routes require authentication
- Users can only resolve or delete their own items

---

## Usage

1. **Register** with your name, campus email, and password
2. **Browse** existing lost & found posts on the dashboard
3. **Search** for a specific item by name
4. **Filter** by Lost/Found and by category
5. **Click any item** to see full details and contact info
6. **Report** a lost or found item via the Report tab
7. **Manage** your posts in My Posts (mark resolved or delete)

---

## Future Improvements

- Image upload for item photos
- Email notifications when potential matches are found
- Admin dashboard for campus staff
- Push notifications
- QR code generation for found items
- Map view for item locations

---

## License

MIT — Free to use and modify for campus projects.
