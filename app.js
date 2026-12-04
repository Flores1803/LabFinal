import express from 'express';

const app = express();

app.get('/', (req, res) => {
    res.send('<h1>Hola des mi app con supabase</h1>');
});

const PORTO = 3001;
app.listen(PORTO, () => {
    console.log(`Escuchar la aplicacion http://localhost:${PORTO}`);
});