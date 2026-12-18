import express from 'express';
import handler from './api/tasks.js';

const app = express();
app.use(express.json());
app.all('/api/tasks', handler);
app.use(express.static('public'));
app.listen(process.env.PORT || 3000, () => console.log('Tareas por voz en marcha'));
