import express from 'express';
import routes from './routes/index.js';

const app = express();
app.use(express.json());

app.use('/api', routes);

[cite_start]// Global Error Handler for Zod/Validation [cite: 39]
app.use((err: any, req: any, res: any, next: any) => {
  res.status(err.status || 500).json({
    status: 'error',
    message: err.message || 'Internal Server Error',
    errors: err.errors || []
  });
});

export default app;