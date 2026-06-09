# Broker App

Full-stack flat selling/listing app with a React frontend and Express backend.

## Features

- Home page with property listing cards
- Add Your Flat form in a popup modal
- Multiple image upload for each flat
- Image slider on every property card
- Fields for price, floor, configuration, facing, sqft and furnishing
- MongoDB storage for flat listing data
- Uploaded images stored in `backend/uploads`

## Run Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs on `http://localhost:4000`.

Make sure MongoDB is running. The backend uses this connection from `backend/.env`:

```text
MONGO_URI=mongodb://127.0.0.1:27017/broker_app
```

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on the Vite URL shown in the terminal, usually `http://localhost:5173`.
