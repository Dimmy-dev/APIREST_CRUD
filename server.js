require('dotenv').config();
const express = require('express');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Configurar o express para interpretar JSON e servir arquivos estáticos
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// --- API REST CRUD ---

// C: Create (Inclusão)
app.post('/api/livros', async (req, res) => {
  try {
    const { titulo, autor, genero, ano_publicacao } = req.body;
    const [id] = await db('livros').insert({ titulo, autor, genero, ano_publicacao });
    res.status(201).json({ message: 'Livro inserido com sucesso', id });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao inserir livro' });
  }
});

// R: Read (Consulta)
app.get('/api/livros', async (req, res) => {
  try {
    const livros = await db('livros').select('*');
    res.json(livros);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao listar livros' });
  }
});

// U: Update (Alteração)
app.put('/api/livros/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, autor, genero, ano_publicacao } = req.body;
    const atualizado = await db('livros').where({ id }).update({ titulo, autor, genero, ano_publicacao });
    
    if (atualizado) {
      res.json({ message: 'Livro atualizado com sucesso' });
    } else {
      res.status(404).json({ error: 'Livro não encontrado' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar livro' });
  }
});

// D: Delete (Exclusão)
app.delete('/api/livros/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletado = await db('livros').where({ id }).del();
    
    if (deletado) {
      res.json({ message: 'Livro excluído com sucesso' });
    } else {
      res.status(404).json({ error: 'Livro não encontrado' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Erro ao excluir livro' });
  }
});

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
