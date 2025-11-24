const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());



app.get('/api/data', (req, res) =>{
    res.json({ message: 'Hello from the backend!' });
    res.json({ message2: 'code with prof!' });
    console.log('API request received at /api/data');
});

app.listen(8080, () => {
    console.log('Server running on port 8080');
});

