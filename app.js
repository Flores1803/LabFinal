
import { createClient } from '@supabase/supabase-js';
import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3001;

// Middleware
app.use(express.json());

// Verificar variables de entorno
if (!process.env.SUPABASE_URL || !process.env.SUPABASE_KEY) {
    console.error('Faltan las credenciales de Supabase en .env');
    process.exit(1);
}

// Conectar con Supabase
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
);

// Ruta principal
app.get('/', (req, res) => {
    res.send('<h1>Hola desde mi app con Supabase</h1>');
});

// Probar conexión y consultar usuarios
app.get('/usuarios', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('usuarios')
            .select('*');

        if (error) {
            return res.status(500).json({
                mensaje: 'Error al consultar Supabase',
                error: error.message
            });
        }

        res.json(data);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// Registrar usuarios
app.post('/usuarios', async (req, res) => {
    try {
        const { nombre } = req.body;

        if (!nombre || typeof nombre !== 'string' || nombre.trim().length < 3) {
            return res.status(400).json({
                error: 'El nombre debe tener al menos 3 caracteres'
            });
        }

        const { data, error } = await supabase
            .from('usuarios')
            .insert([{ nombre: nombre.trim() }])
            .select()
            .single();

        if (error) {
            return res.status(500).json({
                mensaje: 'Error al registrar usuario',
                error: error.message
            });
        }

        res.status(201).json({data});

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// Obtener un usuario por ID
app.get('/usuarios/:id', async (req, res) => {
    try {
        const usuarioId = Number(req.params.id);

        if (!Number.isInteger(usuarioId) || usuarioId <= 0) {
            return res.status(400).json({
                error: 'ID de usuario inválido'
            });
        }

        const { data, error } = await supabase
            .from('usuarios')
            .select('*')
            .eq('id', usuarioId)
            .maybeSingle();

        if (error) {
            return res.status(500).json({
                error: error.message
            });
        }

        if (!data) {
            return res.status(404).json({
                error: `Usuario con ID ${usuarioId} no encontrado`
            });
        }

        res.json(data);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// Actualizar un usuario por ID
app.put('/usuarios/:id', async (req, res) => {
    try {
        const usuarioId = Number(req.params.id);
        const { nombre } = req.body;

        if (!Number.isInteger(usuarioId) || usuarioId <= 0) {
            return res.status(400).json({
                error: 'ID de usuario inválido'
            });
        }

        if (
            typeof nombre !== 'string' ||
            nombre.trim().length < 3
        ) {
            return res.status(400).json({
                error: 'El nombre debe tener al menos 3 caracteres'
            });
        }
        const { data, error } = await supabase
            .from('usuarios')
            .update({ nombre: nombre.trim() })
            .eq('id', usuarioId)
            .select()
            .maybeSingle();

        if (error) {
            return res.status(500).json({
                error: error.message
            });
        }

        if (!data) {
            return res.status(404).json({
                error: `Usuario con ID ${usuarioId} no encontrado`
            });
        }

        res.json({data});

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// Eliminar un usuario por ID
app.delete('/usuarios/:id', async (req, res) => {
    try {
        const usuarioId = Number(req.params.id);

        if (!Number.isInteger(usuarioId) || usuarioId <= 0) {
            return res.status(400).json({
                error: 'ID de usuario inválido'
            });
        }

        const { data, error } = await supabase
            .from('usuarios')
            .delete()
            .eq('id', usuarioId)
            .select()
            .maybeSingle();

        if (error) {
            return res.status(500).json({
                error: error.message
            });
        }

        if (!data) {
            return res.status(404).json({
                error: `Usuario con ID ${usuarioId} no encontrado`
            });
        }

        res.status(204).end();

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
