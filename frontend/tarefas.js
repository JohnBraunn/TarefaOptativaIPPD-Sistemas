const API_URL = 'http://localhost:3000/tasks';

const lista = document.getElementById('lista-tarefas');
const formulario = document.getElementById('form-tarefa');
const atualizar = document.getElementById('atualizar');

async function carregarTarefas() {
    try {
        const resposta = await fetch(API_URL);

        if (!resposta.ok) {
            throw new Error('Erro ao carregar tarefas');
        }

        const tarefas = await resposta.json();

        lista.innerHTML = '';

        for (const tarefa of tarefas) {
            const item = document.createElement('li');

            const status = tarefa.concluido ? 'Concluída' : 'Pendente';

            item.textContent = tarefa.titulo + ' - ' +
                tarefa.disciplina + ' - ' + status;

            const botaoStatus = document.createElement('button');

            botaoStatus.textContent = tarefa.concluido ? 'Reabrir' : 'Concluir';

            botaoStatus.addEventListener('click', function () {
                alterarStatus(tarefa.id, tarefa.concluido);
            });

            item.appendChild(botaoStatus);

            const botaoExcluir = document.createElement('button');

            botaoExcluir.textContent = 'Excluir';

            botaoExcluir.addEventListener('click', function () {
                excluirTarefa(tarefa.id);
            });

            item.appendChild(botaoExcluir);

            const botaoEditar = document.createElement('button');

            botaoEditar.textContent = 'Editar';

            botaoEditar.addEventListener('click', function () {
                editarTarefa(tarefa.id);
            });

            item.appendChild(botaoEditar);

            lista.appendChild(item);
        }
    } catch (erro) {
        alert(erro.message);
    }
}

atualizar.addEventListener('click', carregarTarefas);

carregarTarefas();

formulario.addEventListener('submit', async function (evento) {
    evento.preventDefault();

    const tarefa = {
        titulo: document.getElementById('titulo').value,
        disciplina: document.getElementById('disciplina').value,
        concluido: false
    };

    try {
        const resposta = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(tarefa)
        });

        if (!resposta.ok) {
            throw new Error('Erro ao cadastrar tarefa');
        }

        formulario.reset();
        await carregarTarefas();

    } catch (erro) {
        alert(erro.message);
    }
});

async function alterarStatus(id, concluido) {
    try {
        const resposta = await fetch(API_URL + '/' + id, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                concluido: !concluido
            })
        });

        if (!resposta.ok) {
            throw new Error('Erro ao alterar status');
        }

        await carregarTarefas();

    } catch (erro) {
        alert(erro.message);
    }
}

async function excluirTarefa(id) {
    if (!confirm('Deseja excluir esta tarefa?')) {
        return;
    }

    try {
        const resposta = await fetch(API_URL + '/' + id, {
            method: 'DELETE'
        });

        if (!resposta.ok) {
            throw new Error('Erro ao excluir tarefa');
        }

        await carregarTarefas();

    } catch (erro) {
        alert(erro.message);
    }
}

async function editarTarefa(id) {
    try {
        const consulta = await fetch(API_URL + '/' + id);

        if (!consulta.ok) {
            throw new Error('Erro ao consultar tarefa');
        }

        const tarefa = await consulta.json();

        const titulo = prompt('Novo título:', tarefa.titulo);

        if (titulo === null || titulo.trim() === '') {
            return;
        }

        const disciplina = prompt('Nova disciplina:', tarefa.disciplina);

        if (disciplina === null || disciplina.trim() === '') {
            return;
        }

        const resposta = await fetch(API_URL + '/' + id, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                titulo: titulo,
                disciplina: disciplina,
                concluido: tarefa.concluido
            })
        });

        if (!resposta.ok) {
            throw new Error('Erro ao editar tarefa');
        }

        await carregarTarefas();

    } catch (erro) {
        alert(erro.message);
    }
}