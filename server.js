import express from 'express';

 import pg from 'pg';
  const { Pool } = pg;  

  const db = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'FRESH-MARTS',
    password: '0.12abcd',
    port: 5433,
  });

  const app = express();

//middleware to serve static files from the "public" directory.
app.use (express.static("public"));

//middleware to allow user data(when you expect a user sending a request to server.
app.use(express.urlencoded({ extended: true }));

//WE ARE GOING TO CREATE LOGIN LOGIC HERE
app.get('/', (req, res) => {
    res.render('login.ejs');
});




        

//SIGN UP LOGIC
 app.get('/signup', (req, res) => {
    res.render('signup.ejs');
});


//HANDLING SIGN UP FORM SUBMISSION LOGIC.just in one line of code.
app.post('/signup', async(req, res) => {
    const { username, password } = req.body;
    //SEND USER DATA TO DATABASE.
    await db.query('INSERT INTO users (username, password) VALUES ($1, $2)', [username, password]);
    res.redirect('/'); //REDIRECT TO LOGIN PAGE AFTER SIGN UP.
});













app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});