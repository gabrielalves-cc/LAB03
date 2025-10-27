// Classe Aluno (Exercício 2)
class Aluno {
    constructor(nome, idade, curso, notaFinal) {
        this.nome = nome;
        this.idade = idade;
        this.curso = curso;
        this.notaFinal = notaFinal;
    }

    isAprovado() {
        return this.notaFinal >= 7;
    }

    toString() {
        return `Nome: ${this.nome}, Idade: ${this.idade}, Curso: ${this.curso}, Nota: ${this.notaFinal}, Situação: ${this.isAprovado() ? 'Aprovado' : 'Reprovado'}`;
    }
}

// Array para armazenar os alunos
let alunos = [];
let editandoIndex = null;

// Elementos do DOM
const form = document.getElementById('alunoForm');
const tabelaBody = document.getElementById('corpoTabela');
const resultadoRelatorios = document.getElementById('resultadoRelatorios');

// Funções CRUD (Exercício 1)
const adicionarAluno = (aluno) => {
    alunos.push(aluno);
    atualizarTabela();
    alert('Aluno cadastrado com sucesso!');
};

const editarAluno = (index) => {
    const aluno = alunos[index];
    
    // Preenche o formulário com os dados do aluno
    document.getElementById('nome').value = aluno.nome;
    document.getElementById('idade').value = aluno.idade;
    document.getElementById('curso').value = aluno.curso;
    document.getElementById('notaFinal').value = aluno.notaFinal;
    
    editandoIndex = index;
    document.getElementById('cadastrarBtn').textContent = 'Atualizar Aluno';
    document.getElementById('cancelarBtn').style.display = 'inline-block';
};

const atualizarAluno = (index, alunoAtualizado) => {
    alunos[index] = alunoAtualizado;
    atualizarTabela();
    alert('Aluno atualizado com sucesso!');
};

const excluirAluno = (index) => {
    if (confirm('Tem certeza que deseja excluir este aluno?')) {
        alunos.splice(index, 1);
        atualizarTabela();
        alert('Aluno excluído com sucesso!');
    }
};

// Função para atualizar a tabela
const atualizarTabela = () => {
    tabelaBody.innerHTML = '';
    
    alunos.forEach((aluno, index) => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${aluno.nome}</td>
            <td>${aluno.idade}</td>
            <td>${aluno.curso}</td>
            <td>${aluno.notaFinal}</td>
            <td>${aluno.isAprovado() ? 'Aprovado' : 'Reprovado'}</td>
            <td>
                <button class="editar-btn" data-index="${index}">Editar</button>
                <button class="excluir-btn" data-index="${index}">Excluir</button>
            </td>
        `;
        
        tabelaBody.appendChild(row);
    });
    
    // Adiciona eventos aos botões (Exercício 3)
    document.querySelectorAll('.editar-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.target.getAttribute('data-index'));
            editarAluno(index);
        });
    });
    
    document.querySelectorAll('.excluir-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.target.getAttribute('data-index'));
            excluirAluno(index);
        });
    });
};

// Funções de Relatórios (Exercício 4)
const listarAprovados = () => {
    const aprovados = alunos.filter(aluno => aluno.isAprovado());
    
    if (aprovados.length === 0) {
        resultadoRelatorios.innerHTML = '<p>Nenhum aluno aprovado.</p>';
        return;
    }
    
    resultadoRelatorios.innerHTML = `
        <h3>Alunos Aprovados:</h3>
        <ul>
            ${aprovados.map(aluno => `<li>${aluno.toString()}</li>`).join('')}
        </ul>
    `;
};

const calcularMediaNotas = () => {
    if (alunos.length === 0) {
        resultadoRelatorios.innerHTML = '<p>Nenhum aluno cadastrado.</p>';
        return;
    }
    
    const total = alunos.reduce((soma, aluno) => soma + aluno.notaFinal, 0);
    const media = total / alunos.length;
    
    resultadoRelatorios.innerHTML = `<p><strong>Média das Notas:</strong> ${media.toFixed(2)}</p>`;
};

const calcularMediaIdades = () => {
    if (alunos.length === 0) {
        resultadoRelatorios.innerHTML = '<p>Nenhum aluno cadastrado.</p>';
        return;
    }
    
    const total = alunos.reduce((soma, aluno) => soma + aluno.idade, 0);
    const media = total / alunos.length;
    
    resultadoRelatorios.innerHTML = `<p><strong>Média das Idades:</strong> ${media.toFixed(1)} anos</p>`;
};

const listarOrdemAlfabetica = () => {
    if (alunos.length === 0) {
        resultadoRelatorios.innerHTML = '<p>Nenhum aluno cadastrado.</p>';
        return;
    }
    
    const ordenados = [...alunos].sort((a, b) => a.nome.localeCompare(b.nome));
    
    resultadoRelatorios.innerHTML = `
        <h3>Alunos em Ordem Alfabética:</h3>
        <ul>
            ${ordenados.map(aluno => `<li>${aluno.nome} - ${aluno.curso} - Nota: ${aluno.notaFinal}</li>`).join('')}
        </ul>
    `;
};

const quantidadePorCurso = () => {
    if (alunos.length === 0) {
        resultadoRelatorios.innerHTML = '<p>Nenhum aluno cadastrado.</p>';
        return;
    }
    
    const porCurso = alunos.reduce((acc, aluno) => {
        acc[aluno.curso] = (acc[aluno.curso] || 0) + 1;
        return acc;
    }, {});
    
    resultadoRelatorios.innerHTML = `
        <h3>Quantidade de Alunos por Curso:</h3>
        <ul>
            ${Object.entries(porCurso).map(([curso, quantidade]) => 
                `<li><strong>${curso}:</strong> ${quantidade} aluno(s)</li>`
            ).join('')}
        </ul>
    `;
};

// Event Listeners (Exercício 3)
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const idade = parseInt(document.getElementById('idade').value);
    const curso = document.getElementById('curso').value;
    const notaFinal = parseFloat(document.getElementById('notaFinal').value);
    
    const novoAluno = new Aluno(nome, idade, curso, notaFinal);
    
    if (editandoIndex !== null) {
        atualizarAluno(editandoIndex, novoAluno);
        cancelarEdicao();
    } else {
        adicionarAluno(novoAluno);
    }
    
    form.reset();
});

document.getElementById('cancelarBtn').addEventListener('click', () => {
    cancelarEdicao();
});

// Botões de relatórios
document.getElementById('btnAprovados').addEventListener('click', listarAprovados);
document.getElementById('btnMediaNotas').addEventListener('click', calcularMediaNotas);
document.getElementById('btnMediaIdades').addEventListener('click', calcularMediaIdades);
document.getElementById('btnOrdemAlfabetica').addEventListener('click', listarOrdemAlfabetica);
document.getElementById('btnAlunosPorCurso').addEventListener('click', quantidadePorCurso);

// Função auxiliar para cancelar edição
const cancelarEdicao = () => {
    editandoIndex = null;
    document.getElementById('cadastrarBtn').textContent = 'Cadastrar Aluno';
    document.getElementById('cancelarBtn').style.display = 'none';
    form.reset();
};

// Inicialização
atualizarTabela();