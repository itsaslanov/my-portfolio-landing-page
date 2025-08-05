import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './configs/db.js';
import userRoutes from './routes/user.routes.js';
import experienceRoutes from './routes/experience.routes.js';
import workRoutes from './routes/work.routes.js';

const app = express();

await connectDB();

app.use(express.json());
app.use(cors());


app.use('/api/user', userRoutes);
app.use('/api/experience', experienceRoutes);
app.use('/api/work', workRoutes);


app.get('/', (req, res) => res.send('Server is running!'))

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => console.log(`Server is runnning on port ${PORT}`))