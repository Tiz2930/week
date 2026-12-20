import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { PORT } from './config.js';
import paymentRoutes from './routes/payment.routes.js';

const app = express();

app.use(morgan('dev'));
app.use(cors());
app.use(express.json());
app.use(paymentRoutes);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});