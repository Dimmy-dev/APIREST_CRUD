const form = document.getElementById('livro-form');
const inputId = document.getElementById('livro-id');
const inputTitulo = document.getElementById('titulo');
const inputAutor = document.getElementById('autor');
const inputGenero = document.getElementById('genero');
const inputAno = document.getElementById('ano_publicacao');
const btnCancelar = document.getElementById('btn-cancelar');
const tbody = document.getElementById('livros-lista');

// Carregar livros ao iniciar
document.addEventListener('DOMContentLoaded', carregarLivros);

// Submissão do formulário (Criação ou Edição)
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const livro = {
        titulo: inputTitulo.value,
        autor: inputAutor.value,
        genero: inputGenero.value,
        ano_publicacao: parseInt(inputAno.value)
    };

    const id = inputId.value;

    try {
        if (id) {
            // Edição (PUT)
            await fetch(`/api/livros/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(livro)
            });
            alert('Livro atualizado com sucesso!');
        } else {
            // Criação (POST)
            await fetch('/api/livros', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(livro)
            });
            alert('Livro criado com sucesso!');
        }
        
        limparFormulario();
        carregarLivros();
    } catch (error) {
        alert('Erro ao salvar o livro.');
        console.error(error);
    }
});

// Cancelar Edição
btnCancelar.addEventListener('click', limparFormulario);

// Função para buscar e listar os livros (GET)
async function carregarLivros() {
    try {
        const response = await fetch('/api/livros');
        const livros = await response.json();
        
        tbody.innerHTML = '';
        
        livros.forEach(livro => {
            const tr = document.createElement('tr');
            
            tr.innerHTML = `
                <td>${livro.id}</td>
                <td>${livro.titulo}</td>
                <td>${livro.autor}</td>
                <td>${livro.genero}</td>
                <td>${livro.ano_publicacao}</td>
                <td>
                    <button onclick="editarLivro(${livro.id}, '${livro.titulo.replace(/'/g, "\\'")}', '${livro.autor.replace(/'/g, "\\'")}', '${livro.genero.replace(/'/g, "\\'")}', ${livro.ano_publicacao})">Editar</button>
                    <button onclick="excluirLivro(${livro.id})">Excluir</button>
                </td>
            `;
            
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error('Erro ao buscar livros:', error);
    }
}

// Preencher formulário para edição
function editarLivro(id, titulo, autor, genero, ano_publicacao) {
    inputId.value = id;
    inputTitulo.value = titulo;
    inputAutor.value = autor;
    inputGenero.value = genero;
    inputAno.value = ano_publicacao;
    
    btnCancelar.style.display = 'inline-block';
    inputTitulo.focus();
}

// Função para excluir um livro (DELETE)
async function excluirLivro(id) {
    if (confirm('Tem certeza que deseja excluir este livro?')) {
        try {
            await fetch(`/api/livros/${id}`, { method: 'DELETE' });
            alert('Livro excluído com sucesso!');
            carregarLivros();
        } catch (error) {
            alert('Erro ao excluir o livro.');
            console.error(error);
        }
    }
}

// Limpar formulário e resetar estado
function limparFormulario() {
    form.reset();
    inputId.value = '';
    btnCancelar.style.display = 'none';
}
