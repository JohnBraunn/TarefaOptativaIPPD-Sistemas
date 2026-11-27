const API_URL = 'http://localhost:3000/users';

const lista = document.getElementById('lista-usuarios');
const formulario = document.getElementById('form-usuario');
const atualizar = document.getElementById('atualizar');

async function carregarUsuarios() {
    try {
        const resposta = await fetch(API_URL);

        if (!resposta.ok) {
            throw new Error('Erro ao carregar usuários');
        }

        const usuarios = await resposta.json();

        lista.innerHTML = '';

        for (const usuario of usuarios) {
            const item = document.createElement('li');

            item.textContent = usuario.nome + ' - ' + usuario.email;

            const botaoExcluir = document.createElement('button');

            botaoExcluir.textContent = 'Excluir';

            botaoExcluir.addEventListener('click', function () {
                excluirUsuario(usuario.id);
            });

            item.appendChild(botaoExcluir);

            const botaoEditar = document.createElement('button');

            botaoEditar.textContent = 'Editar';

            botaoEditar.addEventListener('click', function () {
                editarUsuario(usuario.id);
            });

            item.appendChild(botaoEditar);

            const botaoEmail = document.createElement('button');

            botaoEmail.textContent = 'Alterar e-mail';

            botaoEmail.addEventListener('click', function () {
                alterarEmail(usuario.id, usuario.email);
            });

            item.appendChild(botaoEmail);

            lista.appendChild(item);
        }

    } catch (erro) {
        alert(erro.message);
    }
}

atualizar.addEventListener('click', carregarUsuarios);

carregarUsuarios();

formulario.addEventListener('submit', async function (evento) {
    evento.preventDefault();

    const usuario = {
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value
    };

    try {
        const resposta = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(usuario)
        });

        if (!resposta.ok) {
            throw new Error('Erro ao cadastrar usuário');
        }

        formulario.reset();
        await carregarUsuarios();

    } catch (erro) {
        alert(erro.message);
    }
});

async function excluirUsuario(id) {
    if (!confirm('Deseja excluir este usuário?')) {
        return;
    }

    try {
        const resposta = await fetch(API_URL + '/' + id, {
            method: 'DELETE'
        });

        if (!resposta.ok) {
            throw new Error('Erro ao excluir usuário');
        }

        await carregarUsuarios();

    } catch (erro) {
        alert(erro.message);
    }
}

async function editarUsuario(id) {
    try {
        const consulta = await fetch(API_URL + '/' + id);

        if (!consulta.ok) {
            throw new Error('Erro ao consultar usuário');
        }

        const usuario = await consulta.json();

        const nome = prompt('Novo nome:', usuario.nome);

        if (nome === null || nome.trim() === '') {
            return;
        }

        const email = prompt('Novo e-mail:', usuario.email);

        if (email === null || email.trim() === '') {
            return;
        }

        const resposta = await fetch(API_URL + '/' + id, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nome: nome,
                email: email
            })
        });

        if (!resposta.ok) {
            throw new Error('Erro ao editar usuário');
        }

        await carregarUsuarios();

    } catch (erro) {
        alert(erro.message);
    }
}

async function alterarEmail(id, emailAtual) {
    const email = prompt('Novo e-mail:', emailAtual);

    if (email === null || email.trim() === '') {
        return;
    }

    try {
        const resposta = await fetch(API_URL + '/' + id, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: email
            })
        });

        if (!resposta.ok) {
            throw new Error('Erro ao alterar e-mail');
        }

        await carregarUsuarios();

    } catch (erro) {
        alert(erro.message);
    }
}