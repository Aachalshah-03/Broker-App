# Backend Notes

This backend uses MongoDB for flat listing data.

## Where is data stored?

Flat details are stored in MongoDB.

```text
Database: broker_app
Collection: flats
```

Uploaded images are stored in:

```text
backend/uploads
```

For a real production project, you can later move images to cloud storage.

## MongoDB setup

Install and start MongoDB on your computer, then keep this in `.env`:

```text
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/broker_app
```

## File structure

```text
backend/
  config/
    paths.js          # Folder and file paths
    upload.js         # Multer image upload setup
    db.js             # MongoDB connection
  controllers/
    flatController.js # Logic for getting and adding flats
  middleware/
    errorHandler.js   # Common error response
  models/
    Flat.js           # MongoDB flat schema
  routes/
    flatRoutes.js     # Flat API routes
    healthRoutes.js   # Health check route
  uploads/            # Uploaded images
  server.js           # Main backend start file
```

## API routes

```text
GET  /api/health
GET  /api/flats
POST /api/flats
```
