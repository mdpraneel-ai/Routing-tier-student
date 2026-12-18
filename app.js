<<<<<<< HEAD
const express = require('express');
const app = express();

const collegeRouter = express.Router();
const studentRouter = express.Router();
const markRouter = express.Router();
const profileRouter = express.Router();

const logger = (req,res,next) =>{
  console.log('Method : ',req.method);
  console.log('URL : ',req.url);
  next();s
}

collegeRouter.use('/student',studentRouter);
collegeRouter.use('/mark',markRouter);

studentRouter.get('/',(req,res)=>res.send('student Home Page'));
studentRouter.use(logger);
studentRouter.use('/profile',profileRouter);

markRouter.get('/view',(req,res)=>res.send('mark view page'));
markRouter.get('/:id',(req,res)=>res.send('mark view of ID : '+req.params.id));

profileRouter.get('/view',(req,res)=>res.send('profile view page'));
profileRouter.get('/:id',(req,res)=>res.send('profile view of ID : '+req.params.id));

app.use('/college',collegeRouter);
app.listen(3000,()=>{
  console.log('http://localhost:3000/college');
=======
const express = require('express');
const app = express();

const collegeRouter = express.Router();
const studentRouter = express.Router();
const markRouter = express.Router();
const profileRouter = express.Router();

const logger = (req,res,next) =>{
  console.log('Method : ',req.method);
  console.log('URL : ',req.url);
  next();s
}

collegeRouter.use('/student',studentRouter);
collegeRouter.use('/mark',markRouter);

studentRouter.get('/',(req,res)=>res.send('student Home Page'));
studentRouter.use(logger);
studentRouter.use('/profile',profileRouter);

markRouter.get('/view',(req,res)=>res.send('mark view page'));
markRouter.get('/:id',(req,res)=>res.send('mark view of ID : '+req.params.id));

profileRouter.get('/view',(req,res)=>res.send('profile view page'));
profileRouter.get('/:id',(req,res)=>res.send('profile view of ID : '+req.params.id));

app.use('/college',collegeRouter);
app.listen(3000,()=>{
  console.log('http://localhost:3000/college');
>>>>>>> 5c3926c6407ac2220a1fde94a48e0f55e9904d03
})