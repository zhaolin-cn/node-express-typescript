// app.ts
import express from 'express';

const app = express();

const port = 3000;

 import mainRouter from './routes'; 

 app.use('/api', mainRouter);
 
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});