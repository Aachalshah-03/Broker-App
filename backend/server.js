const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { UPLOAD_DIR } = require('./config/paths');
const connectDB = require('./config/db');
const flatRoutes = require('./routes/flatRoutes');
const healthRoutes = require('./routes/healthRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 4000;

connectDB();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(UPLOAD_DIR));

app.use('/api/health', healthRoutes);
app.use('/api/flats', flatRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
