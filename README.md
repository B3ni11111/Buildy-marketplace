# 🏘️ Residential Services Marketplace - MVP

## ✅ Project Initialized & Running

Both **frontend** and **backend** are now running and fully functional!

### Current Status
- **Backend**: http://localhost:3000 (NestJS + Mock Data)
- **Frontend**: http://localhost:5174 (React + Vite)

---

## 🚀 Getting Started

### Start Backend
```bash
cd backend
npm run dev
# or
npm run start
```

### Start Frontend  
```bash
cd frontend
npm run dev
```

---

## 📁 Project Structure

```
marketplace/
├── backend/                    # NestJS REST API
│   ├── src/
│   │   ├── data/              # Mock data layer (easy swap for DB)
│   │   ├── features/          # Domain modules
│   │   │   ├── users/
│   │   │   ├── professionals/
│   │   │   ├── service-requests/
│   │   │   ├── reviews/
│   │   │   └── categories/
│   │   ├── main.ts
│   │   └── app.module.ts
│   ├── dist/                  # Compiled JavaScript
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                   # React + Vite
│   ├── src/
│   │   ├── api/               # API client
│   │   ├── pages/             # Route pages
│   │   │   ├── HomePage.jsx
│   │   │   ├── MarketplacePage.jsx
│   │   │   ├── ProfessionalProfilePage.jsx
│   │   │   └── LoginPage.jsx
│   │   ├── App.jsx            # Routing setup
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .claude/                   # Documentation
│   ├── GOAL.md               # Product vision
│   ├── MVP_SCOPE.md          # What to build
│   ├── LOOP.md               # Development rules
│   ├── LEARNING.md           # Lessons learned
│   ├── MOCK_DATA_APPROACH.md # Data strategy
│   └── PROGRESS.md           # Progress tracking
│
└── README.md (this file)
```

---

## 🎯 What Works Now

### Backend API Endpoints

**Users**
- `GET /users` - List all users
- `GET /users/:id` - Get user by ID
- `POST /users` - Create user
- `POST /users/login` - Login

**Professionals**
- `GET /professionals` - List professionals (with category/city filters)
- `GET /professionals/:id` - Get professional by ID
- `GET /professionals/user/:userId` - Get professional by user ID
- `POST /professionals` - Create professional profile

**Service Requests**
- `GET /service-requests` - List all requests
- `GET /service-requests/:id` - Get request by ID
- `GET /service-requests/customer/:customerId` - Get customer's requests
- `POST /service-requests` - Create request
- `PUT /service-requests/:id/send` - Send to professionals
- `PUT /service-requests/:id/accept` - Professional accepts
- `PUT /service-requests/:id/reject` - Professional rejects
- `PUT /service-requests/:id/confirm` - Customer confirms

**Reviews**
- `GET /reviews` - List all reviews
- `GET /reviews/professional/:professionalId` - Get professional's reviews
- `POST /reviews` - Create review

**Categories**
- `GET /categories` - List service categories
- `POST /categories` - Create category

### Frontend Pages

- **Home** (`/`) - Landing page with marketplace entry
- **Marketplace** (`/marketplace`) - Browse professionals with filters
- **Professional Profile** (`/professional/:id`) - View professional details & reviews
- **Login** (`/login`) - Demo login page

### Demo Credentials

**Customer Account:**
- Email: `john@example.com`
- Password: `hashed_password_123`

---

## 🔧 Mock Data

Mock data is stored in `backend/src/data/`:
- 3 demo customers
- 3 demo professionals  
- 3 service categories
- 3 sample service requests
- 2 sample reviews

**Important**: Mock data is in-memory only. Restarts reset the data.

For details on transitioning to a real database, see `.claude/MOCK_DATA_APPROACH.md`.

---

## 📋 Next Steps

1. **Test the Flow**
   - Visit http://localhost:5174
   - Browse professionals
   - View reviews
   - Try login

2. **Implement Customer Request Flow**
   - Create new service request form
   - Send request to professionals
   - Track status

3. **Implement Professional Dashboard**
   - View incoming requests
   - Accept/Reject requests
   - Send counter proposals

---

## 📚 Documentation

- **GOAL.md** — Long-term product vision
- **MVP_SCOPE.md** — Exactly what's in the MVP
- **LOOP.md** — Development workflow & rules
- **LEARNING.md** — Framework for documenting lessons
- **MOCK_DATA_APPROACH.md** — How to transition to a real database
- **PROGRESS.md** — What's completed and what's next

All docs are in `.claude/` folder.

---

## 🚨 Important Notes

### Frontend → Backend Only
The frontend **never** imports mock data directly. All data flows through the NestJS API.

### Services Are the Abstraction Layer
Services import mock data. When you add a real database, only services change—not controllers.

### Architecture is Production-Ready
Even though we use mock data now, the API design and architecture are exactly what a production system would need.

---

## 🎓 Development Guidelines

See `.claude/LOOP.md` for the complete development workflow. Key rules:

1. **Read first** — Always read project docs before coding
2. **Think before coding** — Never immediately write code
3. **Validate always** — After every change, verify it works
4. **Document decisions** — Record why decisions were made
5. **Keep it simple** — No over-engineering or premature optimization

---

## 🐛 Troubleshooting

**Backend won't start?**
- Check port 3000 is free: `netstat -ano | findstr :3000`
- Run `npm run build` first

**Frontend won't connect to backend?**
- Check backend is running on http://localhost:3000
- Verify API client in `frontend/src/api/client.js` has correct URL

**Port conflicts?**
- Backend uses 3000 (or next available if 3000 in use)
- Frontend uses 5173 (or next available)

---

## 📝 License

This is a private MVP project. All rights reserved.

---

**🎉 The marketplace is ready to develop! Check the docs and start building.**
