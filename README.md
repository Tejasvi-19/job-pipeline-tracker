# JobPipeline Tracker — Job Application & Interview Pipeline Manager

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application built to help students and job seekers organize job applications, track interview stages, monitor upcoming assessment deadlines, and analyze response rates in one centralized dashboard.

---

## Features & Functionality
- **User Authentication:** Secure registration and login using `bcryptjs` password hashing and JSON Web Tokens (JWT), ensuring each user only accesses their own private application records.
- **Full CRUD Application Management:** Create, view, edit, and delete job applications with company name, role, pipeline stage (`Wishlist`, `Applied`, `Assessment`, `Interview`, `Offer`, `Rejected`), job type, location, deadline/interview date, job posting link, and notes.
- **Real-Time Pipeline Analytics:** Summary metrics bar powered by MongoDB's aggregation pipeline (`$match` and `$group`) displaying Total Applications, Active Assessments/Interviews, Offers, and Response Rate %.
- **Quick Stage Transitions & Urgency Alerts:** Update application stages directly from each card dropdown and receive visual deadline highlights when an assessment or interview is due within 3 days.
- **Multi-Criteria Filtering:** Filter applications by pipeline stage while searching by company name or role title simultaneously.

---

## Technologies Used
- **Frontend:** React.js (Vite), Axios, React Context API, Custom CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas, Mongoose ODM
- **Authentication & Security:** JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `dotenv`, `cors`
- **AI Development Assistant:** Code0 VS Code Extension (`frigga.code0`)

---

## Application Architecture

```text
job-pipeline-tracker/
├── backend/
│   ├── config/db.js                 # MongoDB Atlas connection & DNS configuration
│   ├── controllers/
│   │   ├── authController.js        # User registration & login handlers
│   │   └── jobController.js         # CRUD & MongoDB aggregation stats
│   ├── middleware/
│   │   ├── authMiddleware.js        # JWT Bearer token verification
│   │   └── errorMiddleware.js       # Centralized HTTP error formatting
│   ├── models/
│   │   ├── User.js                  # User schema
│   │   └── JobApplication.js        # Job application schema with enum validation & compound index
│   ├── routes/
│   │   ├── authRoutes.js            # /api/auth endpoints
│   │   └── jobRoutes.js             # /api/jobs endpoints
│   ├── .env.example                 # Environment variable template
│   └── server.js                    # Express server entry point
├── frontend/
│   └── src/
│       ├── api/axiosClient.js       # Axios instance with JWT request/response interceptors
│       ├── components/              # Navbar, StatsBar, JobModal
│       ├── context/AuthContext.jsx  # Authentication state management
│       ├── pages/                   # Login, Register, Dashboard
│       └── App.jsx                  # Root routing & layout
├── screenshots/                     # Application & Code0 usage screenshots
├── .gitignore
└── README.md