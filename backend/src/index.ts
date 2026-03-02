import express from 'express';

// Importing routes
import healthCheckRoutes from './routes/health-check.routes';

const app = express();

app.use(express.json());

// Using routes
app.use('/api/v1', healthCheckRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`⚙️  Server is running on port ${PORT}`);
});