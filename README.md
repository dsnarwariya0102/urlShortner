# urlShortner

A Node.js URL shortener API with signup, signin, and authenticated short URL creation.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/urlShortner
JWT_SECRET=your_jwt_secret
```

3. Start MongoDB, then start the server:

```bash
npm start
```

## API

- `POST /signup` — name, email, password
- `POST /signin` — email, password
- `POST /api/url` — create a short URL (`Authorization: Bearer <token>`)
- `GET /:shortCode` — redirect to the original URL
