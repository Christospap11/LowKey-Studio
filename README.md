# Low Key Studio

A cyberpunk-themed music production studio website with a React frontend and a Node.js/Express/MongoDB backend.

## Tech Stack

| Layer    | Tech |
|----------|------|
| Frontend | React 18, Vite, Framer Motion, tsparticles |
| Backend  | Node.js, Express 5, Mongoose |
| Database | MongoDB Atlas |
| Fonts    | Orbitron, Space Mono, Rajdhani (Google Fonts) |

## Features

- Cyberpunk UI with neon glow effects, glitch animations, and CRT scanlines
- Custom animated mouse cursor with neon trail
- Smooth scroll-reveal animations on all sections
- Animated preloader with terminal boot sequence
- Interactive tsparticles background
- Session booking form → saved to MongoDB
- Portfolio notify-me email subscription
- Contact form in footer
- Full REST API backend with validation and error handling

## Project Structure

```
LowKey/
├── src/                    # React frontend
│   ├── components/         # All UI components
│   └── index.css           # Global design system
├── models/                 # Mongoose models
│   ├── Booking.js
│   ├── Contact.js
│   └── Subscriber.js
├── routes/                 # Express route handlers
│   ├── bookings.js
│   ├── contact.js
│   └── subscribers.js
├── middleware/             # Custom middleware
│   ├── errorHandler.js
│   └── validate.js
├── server.js               # Express app entry point
├── index.html              # Vite HTML entry
├── vite.config.js
└── .env.example            # Environment variable template
```

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/<your-username>/lowkey-studio.git
cd lowkey-studio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env
```

Edit `.env` and fill in your MongoDB Atlas connection string.

### 4. Run the backend

```bash
node server.js
```

Backend runs at `http://localhost:4000`

### 5. Run the frontend

```bash
npm run dev
```

Frontend runs at `http://localhost:5173`

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/health` | Server & DB status |
| POST | `/api/bookings` | Create a booking |
| GET | `/api/bookings` | List bookings |
| GET | `/api/bookings/:id` | Get single booking |
| PATCH | `/api/bookings/:id/status` | Update booking status |
| DELETE | `/api/bookings/:id` | Delete a booking |
| POST | `/api/contact` | Submit contact message |
| GET | `/api/contact` | List contact messages |
| PATCH | `/api/contact/:id/read` | Mark message as read |
| DELETE | `/api/contact/:id` | Delete a message |
| POST | `/api/subscribers` | Subscribe email |
| GET | `/api/subscribers` | List subscribers |
| DELETE | `/api/subscribers/:id` | Unsubscribe |

## Environment Variables

| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `PORT` | Express server port (default: 4000) |
| `CLIENT_ORIGIN` | Frontend URL allowed by CORS (default: http://localhost:5173) |

## Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder.
