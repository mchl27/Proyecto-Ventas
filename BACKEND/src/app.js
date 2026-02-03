import express from 'express';
import cors from 'cors';

import productoRoutes from './routes/producto.routes.js';
import vendedorRoutes from './routes/vendedor.routes.js';
import ventaRoutes from './routes/venta.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/productos', productoRoutes);
app.use('/api/vendedores', vendedorRoutes);
app.use('/api/ventas', ventaRoutes);

export default app;
