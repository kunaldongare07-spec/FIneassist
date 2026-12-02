# 💸 Dhansetu – Building Financial Trust, Together

**A Community-Driven Digital Finance Platform for India**

Dhansetu is a fintech platform designed to make financial services more accessible to villagers, students, working professionals, and individuals seeking loans.

It brings together digital chit funds, community savings, peer-to-peer lending, and trust-based financial interactions into one platform.

Our goal is simple: **Make financial inclusion easier through digital access, transparent transactions, and community-driven trust.**

---

## 🌟 Project Overview

In many communities, people depend on informal savings groups and personal connections to access financial support. However, these systems often lack transparency, accessibility, and proper financial records.

Dhansetu aims to bridge this gap by providing a digital platform where users can:

- Create and participate in digital chit fund groups.
- Save money together through community-based savings.
- Request and provide peer-to-peer loans.
- Build a digital financial trust profile.
- Access financial services through a simple and user-friendly interface.

## 🎯 Target Users

Dhansetu is designed for four major user categories:

| User Category | Purpose |
|---|---|
| Village Communities | Participate in group savings and chit funds. |
| Students | Develop saving habits and access financial assistance. |
| Working Professionals | Manage savings and explore lending opportunities. |
| Loan Seekers | Connect with potential lenders through a trust-based system. |

## ✨ Key Features

### 1. 🔐 User Authentication & Onboarding
- User registration and login.
- User onboarding and profile management.
- Mock KYC verification for demonstration.
- Trust profile creation.

### 2. 🤝 Digital Chit Funds
- Create digital chit fund groups.
- Join existing groups.
- View group details and member information.
- Track contribution and cycle progress.
- Demonstrate transparent group-based savings.

### 3. 💰 Community Savings
- Encourage regular savings.
- Track group savings progress.
- Monitor savings contributions.
- Provide a centralized view of savings activities.

### 4. 🏦 Peer-to-Peer (P2P) Lending
- Create loan requests.
- Explore available loan requests.
- Connect borrowers and potential lenders.
- Display borrower trust information.
- Track loan request status.

### 5. ⭐ Digital Trust Profile
A key feature of Dhansetu is its community-driven trust mechanism.

Users can build their trust profiles through financial participation and responsible behavior.

Potential trust indicators include:
- Completed savings cycles.
- Timely repayments.
- Group participation.
- Community endorsements.
- Default history.

### 6. 🏘️ Village Dashboard
A centralized dashboard designed to display community-level financial information.

Potential dashboard insights:
- Total community savings.
- Active chit fund groups.
- Number of registered members.
- Active loan requests.
- Community trust statistics.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| MongoDB | Database management |
| Express.js | Backend framework |
| React.js | Frontend development |
| Node.js | Server-side runtime |
| JavaScript | Application development |
| CSS | Styling and responsive UI |
| REST APIs | Frontend-backend communication |

**Architecture:** MERN Stack (MongoDB, Express.js, React.js, Node.js)

## 🎨 UI / Design Philosophy

Dhansetu follows a clean, modern fintech design inspired by platforms such as BankBazaar and Moneyview, while incorporating a community-focused identity.

### Brand Color Palette

| Color | Hex Code | Usage |
|---|---|---|
| Trust Blue | `#1F4FD8` | Primary branding and buttons |
| Growth Green | `#1FA463` | Savings and success indicators |
| Saffron Orange | `#F59E0B` | Highlights and important actions |
| Off White | `#F8FAFC` | Background |
| Dark Navy | `#0F172A` | Primary text |
| Slate Grey | `#475569` | Secondary text |

**Design Principles:**
- Simple and intuitive navigation.
- Clean financial dashboards.
- Consistent color palette.
- Responsive user interface.
- Easy-to-understand financial information.

## 🏗️ Project Architecture

Dhansetu follows a modular full-stack architecture.

```text
Dhansetu/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── modules/
│       ├── services/
│       ├── assets/
│       └── App.jsx
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── modules/
│   └── server.js
│
├── README.md
└── .gitignore
```

*Note: This represents the intended modular architecture. Adjust the structure according to the actual repository.*

## ⚙️ Installation & Setup

Follow these steps to run Dhansetu locally.

### Prerequisites

- Node.js
- npm
- MongoDB (local installation or MongoDB Atlas)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

```bash
cd Dhansetu
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Start the frontend:

```bash
npm run dev
```

*Note: These commands assume the backend uses a `dev` script and the frontend uses a development server such as Vite. Update them if your package.json uses different scripts.*

## 🔄 How Dhansetu Works

1. **Register:** Users create an account and complete onboarding.
2. **Build Trust:** Users establish their digital financial profile.
3. **Explore:** Users discover available chit groups and financial opportunities.
4. **Participate:** Users join savings groups or create loan requests.
5. **Track:** Users monitor their financial activities and community progress.

## 🚀 Development Roadmap

| Module | Current Status |
|---|---|
| Project Setup & Architecture | Completed |
| Authentication Backend Base | Completed |
| Trust Profile Backend Base | Completed |
| Mock KYC Integration | Completed |
| Home Page | Completed |
| User Onboarding | Completed |
| Registration Page | Completed |
| Village Dashboard Base | Completed |
| Digital Chit Fund Module | Planned / In Development |
| Community Savings Module | Planned / In Development |
| P2P Lending Module | Planned / In Development |
| Trust Score Logic | Planned / In Development |
| Dashboard Analytics | Planned / In Development |

## 🔒 Security & Project Limitations

Dhansetu is currently a hackathon prototype developed to demonstrate the concept and core functionality.

- KYC verification is simulated for demonstration.
- Financial transactions are not processed through real banking infrastructure.
- Savings and lending activities are intended to use simulated records for the demo.
- The trust mechanism is a prototype, not a certified credit-scoring system.
- Production deployment would require additional security, regulatory, compliance, and financial infrastructure.

**Important:** Dhansetu does not currently provide regulated banking, investment, or lending services.

## 🏆 Hackathon Information

- **Project Name:** Dhansetu
- **Event:** 24-Hour Hackathon
- **Competition Size:** Approximately 200 teams
- **Team Size:** 4 Members
- **Development:** Single Developer
- **Project Category:** FinTech / Financial Inclusion

## 🔮 Future Enhancements

- AI-assisted financial trust assessment.
- Automated savings reminders.
- Advanced chit fund management.
- Secure digital identity verification.
- Improved borrower-lender matching.
- Financial literacy resources.
- Multilingual support for rural communities.
- Real payment gateway integration, subject to applicable regulations and compliance.

## 💡 Our Vision

We believe financial opportunities should not depend only on where someone lives or how much money they already have.

Dhansetu aims to connect communities through accessible digital financial services, transparent savings, and trust-based financial relationships.

**"Connecting People. Building Trust. Empowering Finance."**

---

## 👨‍💻 Contributors

Developed by a team of four during a 24-hour hackathon, with one dedicated developer responsible for implementation.

## 📄 License

This project is currently developed as a hackathon prototype. Add an appropriate open-source license before distributing it publicly.
