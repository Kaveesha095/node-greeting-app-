const express = require('express');
const app = express();
const path = require('path');

// POST data 
app.use(express.urlencoded({ extended: true }));

// 1. Welcome Page
app.get('/', (req, res) => {
    res.send(`
        <body style="font-family: Arial; background-color: #1a1a2e; color: white; display: flex; justify-content: center; align-items: center; height: 100vh;">
            <div style="background-color: #16213e; padding: 40px; border-radius: 20px; text-align: center; width: 400px; box-shadow: 0 4px 15px rgba(0,0,0,0.3);">
                <h1 style="font-size: 40px; color: #a29bfe;">Welcome</h1>
                <p>Please enter your name to receive a greeting.</p>
                <form action="/greet" method="POST">
                    <input type="text" name="userName" placeholder="Enter your name" required 
                        style="width: 100%; padding: 12px; margin: 20px 0; border-radius: 8px; border: 1px solid #4e4bc1; background: #0f3460; color: white;">
                    <button type="submit" 
                        style="background-color: #4e4bc1; color: white; padding: 12px 30px; border: none; border-radius: 10px; cursor: pointer; font-size: 16px; width: 100%;">Get Greeting</button>
                </form>
            </div>
        </body>
    `);
});

// 2. POST Request
app.post('/greet', (req, res) => {
    const name = req.body.userName; 
    res.redirect(`/hello?name=${name}`); 
});

// 3. Greeting Page 
app.get('/hello', (req, res) => {
    const displayName = req.query.name;
    res.send(`
        <body style="font-family: Arial; background-color: #1a1a2e; color: white; display: flex; justify-content: center; align-items: center; height: 100vh;">
            <div style="background-color: #16213e; padding: 60px; border-radius: 20px; text-align: center; width: 450px; box-shadow: 0 4px 15px rgba(0,0,0,0.3);">
                <h1 style="font-size: 50px; color: #a29bfe;">Hello, ${displayName}!</h1>
                <br>
                <a href="/" style="color: #4e4bc1; text-decoration: none; font-weight: bold;">Go Back</a>
            </div>
        </body>
    `);
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});