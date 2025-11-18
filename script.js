// ========================================
// PROJETO JAVASCRIPT - AULA 03
// Fundamentos e Prática de JavaScript
// ========================================

// ========================================
// VARIÁVEIS GLOBAIS
// ========================================

// Contador global
let contador = 0;

// Jogo de adivinhação
let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativas = 0;
let maxTentativas = 7;
let historicoJogo = [];

// Lista de tarefas
let tarefas = [];
let contadorTarefas = 0;

// Tema
let temaEscuro = false;

// ========================================
// COMANDOS BÁSICOS JAVASCRIPT
// ========================================

/**
 * Exemplo de console.log() - Exibe mensagens no console
 */
function exemploConsole() {
    console.log('=== EXEMPLO CONSOLE.LOG ===');
    console.log('Hello World!');
    console.log('Meu primeiro programa JavaScript');
    
    // Variáveis
    let nome = 'João';
    let idade = 25;
    console.log('Nome:', nome);
    console.log('Idade:', idade);
    
    // Múltiplos valores
    console.log('Nome:', nome, 'Idade:', idade);
    
    // Template literals
    console.log(`Olá, ${nome}! Você tem ${idade} anos.`);
    
    // Objetos e arrays
    let pessoa = { nome: 'Maria', idade: 30 };
    console.log('Objeto pessoa:', pessoa);
    
    let cores = ['vermelho', 'azul', 'verde'];
    console.log('Array cores:', cores);
    
    alert('Verifique o console (F12) para ver as mensagens!');
}

/**
 * Exemplo de alert() - Exibe alertas para o usuário
 */
function exemploAlert() {
    // Alert simples
    alert('Bem-vindo ao site!');
    
    // Alert com variável
    let nome = 'João';
    alert('Olá, ' + nome + '!');
    
    // Alert com template literal
    let idade = 25;
    alert(`Você tem ${idade} anos.`);
    
    // Alert com cálculo
    let ano = 2024;
    let nascimento = ano - idade;
    alert(`Você nasceu em ${nascimento}`);
    
    // Múltiplas linhas
    alert('Primeira linha\nSegunda linha\nTerceira linha');
}

/**
 * Exemplo de prompt() - Recebe dados do usuário
 */
function exemploPrompt() {
    // Prompt simples
    let nome = prompt('Qual é o seu nome?');
    console.log('Nome digitado:', nome);
    
    if (nome) {
        // Prompt com valor padrão
        let idade = prompt('Qual é a sua idade?', '18');
        console.log('Idade:', idade);
        
        // Convertendo para número
        let numero = prompt('Digite um número:');
        let numeroConvertido = Number(numero);
        console.log('Número:', numeroConvertido);
        
        // Validação simples
        let email = prompt('Digite seu email:');
        if (email) {
            console.log('Email válido:', email);
            alert(`Dados coletados:\nNome: ${nome}\nIdade: ${idade}\nEmail: ${email}`);
        } else {
            console.log('Email não informado');
            alert('Email não foi informado!');
        }
    } else {
        alert('Nome não foi informado!');
    }
}

/**
 * Exemplo de confirm() - Perguntas sim/não
 */
function exemploConfirm() {
    // Confirm simples
    let resposta = confirm('Você tem mais de 18 anos?');
    console.log('Resposta:', resposta); // true ou false
    
    // Usando confirm em condições
    if (confirm('Deseja continuar?')) {
        console.log('Usuário escolheu continuar');
        alert('Continuando...');
        
        // Confirm para ações importantes
        let deletar = confirm('Tem certeza que deseja deletar?');
        if (deletar) {
            console.log('Item deletado');
            alert('Item deletado com sucesso!');
        } else {
            console.log('Operação cancelada');
            alert('Operação cancelada pelo usuário');
        }
    } else {
        console.log('Usuário cancelou');
        alert('Operação cancelada');
    }
}

// ========================================
// CALCULADORA INTERATIVA
// ========================================

/**
 * Calculadora com interface HTML
 */
function calcular() {
    // Obtendo valores dos inputs
    let num1 = parseFloat(document.getElementById('num1').value);
    let num2 = parseFloat(document.getElementById('num2').value);
    let operacao = document.getElementById('operacao').value;
    
    // Validação
    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById('resultado-calc').innerHTML = 
            '<span class="erro">❌ Por favor, digite números válidos!</span>';
        return;
    }
    
    let resultado;
    let operacaoTexto;
    
    // Calculando baseado na operação
    switch (operacao) {
        case '+':
            resultado = num1 + num2;
            operacaoTexto = '+';
            break;
        case '-':
            resultado = num1 - num2;
            operacaoTexto = '-';
            break;
        case '*':
            resultado = num1 * num2;
            operacaoTexto = '×';
            break;
        case '/':
            if (num2 !== 0) {
                resultado = num1 / num2;
                operacaoTexto = '÷';
            } else {
                document.getElementById('resultado-calc').innerHTML = 
                    '<span class="erro">❌ Erro: Divisão por zero!</span>';
                return;
            }
            break;
        default:
            document.getElementById('resultado-calc').innerHTML = 
                '<span class="erro">❌ Operação inválida!</span>';
            return;
    }
    
    // Exibindo resultado
    document.getElementById('resultado-calc').innerHTML = 
        `<span class="sucesso">✅ ${num1} ${operacaoTexto} ${num2} = ${resultado}</span>`;
    
    console.log(`Cálculo realizado: ${num1} ${operacaoTexto} ${num2} = ${resultado}`);
}

/**
 * Calculadora usando prompt() como nos slides
 */
function calculadoraPrompt() {
    // Recebendo os números
    let num1 = parseFloat(prompt('Digite o primeiro número:'));
    let num2 = parseFloat(prompt('Digite o segundo número:'));
    let operacao = prompt('Digite a operação (+, -, *, /):');
    
    // Validação
    if (isNaN(num1) || isNaN(num2)) {
        alert('❌ Por favor, digite números válidos!');
        return;
    }
    
    let resultado;
    
    // Calculando
    if (operacao === '+') {
        resultado = num1 + num2;
    } else if (operacao === '-') {
        resultado = num1 - num2;
    } else if (operacao === '*') {
        resultado = num1 * num2;
    } else if (operacao === '/') {
        if (num2 !== 0) {
            resultado = num1 / num2;
        } else {
            alert('❌ Erro: Divisão por zero!');
            return;
        }
    } else {
        alert('❌ Operação inválida!');
        return;
    }
    
    // Exibindo resultado
    alert(`✅ Resultado: ${num1} ${operacao} ${num2} = ${resultado}`);
    console.log(`Calculadora Prompt: ${num1} ${operacao} ${num2} = ${resultado}`);
}

// ========================================
// MANIPULAÇÃO DO DOM
// ========================================

/**
 * Exemplo de seleção de elemento por ID
 */
function selecionarElemento() {
    // Selecionando por ID
    let titulo = document.getElementById('texto-exemplo');
    console.log('Elemento selecionado por ID:', titulo);
    console.log('Conteúdo atual:', titulo.textContent);
    
    // Destacando o elemento temporariamente
    titulo.style.backgroundColor = '#ffeb3b';
    titulo.style.padding = '10px';
    titulo.style.borderRadius = '5px';
    
    alert('Elemento selecionado! Verifique o console e o destaque amarelo.');
    
    // Removendo destaque após 3 segundos
    setTimeout(() => {
        titulo.style.backgroundColor = '';
        titulo.style.padding = '';
        titulo.style.borderRadius = '';
    }, 3000);
}

/**
 * Exemplo de seleção por classe
 */
function selecionarPorClasse() {
    // Selecionando por classe
    let elementos = document.getElementsByClassName('exemplo-classe');
    console.log('Elementos selecionados por classe:', elementos);
    console.log('Primeiro elemento:', elementos[0]);
    
    // Query selector (mais flexível)
    let elemento = document.querySelector('.exemplo-classe');
    console.log('Elemento com querySelector:', elemento);
    
    // Destacando
    elemento.style.backgroundColor = '#4caf50';
    elemento.style.color = 'white';
    elemento.style.padding = '10px';
    elemento.style.borderRadius = '5px';
    
    alert('Elemento selecionado por classe! Verifique o console e o destaque verde.');
    
    // Removendo destaque após 3 segundos
    setTimeout(() => {
        elemento.style.backgroundColor = '';
        elemento.style.color = '';
        elemento.style.padding = '';
        elemento.style.borderRadius = '';
    }, 3000);
}

/**
 * Modificação de texto com textContent
 */
function mudarTexto() {
    let elemento = document.getElementById('texto-modificavel');
    elemento.textContent = 'Texto alterado com textContent!';
    console.log('Texto alterado para:', elemento.textContent);
}

/**
 * Modificação de HTML com innerHTML
 */
function mudarHTML() {
    let elemento = document.getElementById('texto-modificavel');
    elemento.innerHTML = '<strong>HTML alterado</strong> com <em>innerHTML</em>! 🎉';
    console.log('HTML alterado para:', elemento.innerHTML);
}

/**
 * Restaurar texto original
 */
function restaurarTexto() {
    let elemento = document.getElementById('texto-modificavel');
    elemento.textContent = 'Texto original';
    console.log('Texto restaurado');
}

/**
 * Modificação de cor do elemento
 */
function mudarCor() {
    let elemento = document.getElementById('elemento-estilo');
    const cores = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4'];
    const corAleatoria = cores[Math.floor(Math.random() * cores.length)];
    
    elemento.style.color = corAleatoria;
    elemento.style.fontWeight = 'bold';
    console.log('Cor alterada para:', corAleatoria);
}

/**
 * Modificação de tamanho da fonte
 */
function mudarTamanho() {
    let elemento = document.getElementById('elemento-estilo');
    const tamanhos = ['12px', '16px', '20px', '24px', '28px', '32px'];
    const tamanhoAleatorio = tamanhos[Math.floor(Math.random() * tamanhos.length)];
    
    elemento.style.fontSize = tamanhoAleatorio;
    console.log('Tamanho alterado para:', tamanhoAleatorio);
}

/**
 * Adicionar classe CSS
 */
function adicionarClasse() {
    let elemento = document.getElementById('elemento-estilo');
    elemento.classList.add('destaque');
    console.log('Classe "destaque" adicionada');
    console.log('Classes atuais:', elemento.classList);
}

/**
 * Remover classe CSS
 */
function removerClasse() {
    let elemento = document.getElementById('elemento-estilo');
    elemento.classList.remove('destaque');
    console.log('Classe "destaque" removida');
    console.log('Classes atuais:', elemento.classList);
}

/**
 * Adicionar item à lista dinâmica
 */
function adicionarItem() {
    let novoItem = prompt('Digite o novo item:');
    if (novoItem) {
        let lista = document.getElementById('lista-dinamica');
        lista.innerHTML += `<li>${novoItem}</li>`;
        console.log('Item adicionado:', novoItem);
    }
}

/**
 * Remover último item da lista
 */
function removerUltimoItem() {
    let lista = document.getElementById('lista-dinamica');
    let itens = lista.getElementsByTagName('li');
    
    if (itens.length > 1) { // Manter pelo menos o item inicial
        lista.removeChild(itens[itens.length - 1]);
        console.log('Último item removido');
    } else {
        alert('Não é possível remover o último item!');
    }
}

// ========================================
// CONTADOR INTERATIVO
// ========================================

/**
 * Incrementar contador
 */
function incrementar() {
    contador++;
    atualizarContador();
    console.log('Contador incrementado para:', contador);
}

/**
 * Decrementar contador
 */
function decrementar() {
    contador--;
    atualizarContador();
    console.log('Contador decrementado para:', contador);
}

/**
 * Resetar contador
 */
function resetar() {
    contador = 0;
    atualizarContador();
    console.log('Contador resetado');
}

/**
 * Atualizar display do contador
 */
function atualizarContador() {
    let elemento = document.getElementById('numero-contador');
    let valorAtual = document.getElementById('valor-atual');
    let status = document.getElementById('status-contador');
    
    // Atualizando valores
    elemento.textContent = contador;
    valorAtual.textContent = contador;
    
    // Removendo classes anteriores
    elemento.classList.remove('positivo', 'negativo', 'zero');
    
    // Aplicando classes e status baseado no valor
    if (contador > 0) {
        elemento.classList.add('positivo');
        status.textContent = 'Positivo';
        status.style.color = '#4caf50';
    } else if (contador < 0) {
        elemento.classList.add('negativo');
        status.textContent = 'Negativo';
        status.style.color = '#f44336';
    } else {
        elemento.classList.add('zero');
        status.textContent = 'Neutro';
        status.style.color = '#757575';
    }
}

// ========================================
// JOGO DE ADIVINHAÇÃO
// ========================================

/**
 * Fazer um palpite no jogo
 */
function fazerPalpite() {
    let palpiteInput = document.getElementById('palpite');
    let palpite = parseInt(palpiteInput.value);
    
    // Validação
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        alert('Por favor, digite um número entre 1 e 100!');
        return;
    }
    
    tentativas++;
    historicoJogo.push(palpite);
    
    let ultimaDica = document.getElementById('ultima-dica');
    let tentativasRestantes = document.getElementById('tentativas-restantes');
    let historico = document.getElementById('historico-palpites');
    
    if (palpite === numeroSecreto) {
        ultimaDica.textContent = `🎉 Parabéns! Você acertou em ${tentativas} tentativas!`;
        ultimaDica.style.color = '#4caf50';
        alert(`🎉 Parabéns! Você acertou o número ${numeroSecreto} em ${tentativas} tentativas!`);
        desabilitarJogo();
    } else if (tentativas >= maxTentativas) {
        ultimaDica.textContent = `😞 Game Over! O número era ${numeroSecreto}`;
        ultimaDica.style.color = '#f44336';
        alert(`😞 Game Over! O número era ${numeroSecreto}`);
        desabilitarJogo();
    } else if (palpite < numeroSecreto) {
        ultimaDica.textContent = '📈 Muito baixo! Tente um número maior.';
        ultimaDica.style.color = '#ff9800';
    } else {
        ultimaDica.textContent = '📉 Muito alto! Tente um número menor.';
        ultimaDica.style.color = '#ff9800';
    }
    
    // Atualizando tentativas restantes
    tentativasRestantes.textContent = maxTentativas - tentativas;
    
    // Atualizando histórico
    historico.innerHTML = '<h4>Histórico de Palpites:</h4>' + 
        historicoJogo.map(p => `<span class="palpite">${p}</span>`).join(' ');
    
    // Limpando input
    palpiteInput.value = '';
    
    console.log(`Palpite: ${palpite}, Número secreto: ${numeroSecreto}, Tentativas: ${tentativas}`);
}

/**
 * Iniciar novo jogo
 */
function novoJogo() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativas = 0;
    historicoJogo = [];
    
    document.getElementById('ultima-dica').textContent = 'Faça seu primeiro palpite!';
    document.getElementById('ultima-dica').style.color = '#333';
    document.getElementById('tentativas-restantes').textContent = maxTentativas;
    document.getElementById('historico-palpites').innerHTML = '';
    document.getElementById('palpite').disabled = false;
    
    console.log('Novo jogo iniciado. Número secreto:', numeroSecreto);
}

/**
 * Desabilitar jogo quando terminar
 */
function desabilitarJogo() {
    document.getElementById('palpite').disabled = true;
}

// ========================================
// FUNCIONALIDADES EXTRAS
// ========================================

/**
 * Adicionar nova tarefa à lista
 */
function adicionarTarefa() {
    let input = document.getElementById('nova-tarefa');
    let tarefa = input.value.trim();
    
    if (tarefa === '') {
        alert('Por favor, digite uma tarefa!');
        return;
    }
    
    contadorTarefas++;
    let novaTarefa = {
        id: contadorTarefas,
        texto: tarefa,
        concluida: false
    };
    
    tarefas.push(novaTarefa);
    atualizarListaTarefas();
    
    input.value = '';
    console.log('Tarefa adicionada:', novaTarefa);
}

/**
 * Atualizar exibição da lista de tarefas
 */
function atualizarListaTarefas() {
    let lista = document.getElementById('lista-tarefas');
    lista.innerHTML = '';
    
    tarefas.forEach(tarefa => {
        let li = document.createElement('li');
        li.className = tarefa.concluida ? 'tarefa concluida' : 'tarefa';
        li.innerHTML = `
            <span onclick="alternarTarefa(${tarefa.id})">${tarefa.texto}</span>
            <button onclick="removerTarefa(${tarefa.id})" class="btn-remover">❌</button>
        `;
        lista.appendChild(li);
    });
}

/**
 * Alternar status de conclusão da tarefa
 */
function alternarTarefa(id) {
    let tarefa = tarefas.find(t => t.id === id);
    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
        atualizarListaTarefas();
        console.log('Tarefa alterada:', tarefa);
    }
}

/**
 * Remover tarefa da lista
 */
function removerTarefa(id) {
    tarefas = tarefas.filter(t => t.id !== id);
    atualizarListaTarefas();
    console.log('Tarefa removida, ID:', id);
}

/**
 * Alternar entre tema claro e escuro
 */
function alternarTema() {
    temaEscuro = !temaEscuro;
    let body = document.body;
    let btnTema = document.getElementById('btn-tema');
    
    if (temaEscuro) {
        body.classList.add('tema-escuro');
        btnTema.textContent = '☀️ Tema Claro';
    } else {
        body.classList.remove('tema-escuro');
        btnTema.textContent = '🌙 Tema Escuro';
    }
    
    console.log('Tema alterado para:', temaEscuro ? 'escuro' : 'claro');
}

/**
 * Gerar cor aleatória
 */
function gerarCorAleatoria() {
    // Gerando cor hexadecimal aleatória
    let cor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    
    let display = document.getElementById('cor-display');
    let codigo = document.getElementById('codigo-cor');
    
    display.style.backgroundColor = cor;
    codigo.textContent = cor;
    
    console.log('Cor gerada:', cor);
}

/**
 * Validar email simples
 */
function validarEmail() {
    let input = document.getElementById('email-validar');
    let email = input.value.trim();
    let resultado = document.getElementById('resultado-validacao');
    
    if (email === '') {
        resultado.innerHTML = '<span class="erro">❌ Por favor, digite um email!</span>';
        return;
    }
    
    // Validação simples de email
    let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (regexEmail.test(email)) {
        resultado.innerHTML = '<span class="sucesso">✅ Email válido!</span>';
        console.log('Email válido:', email);
    } else {
        resultado.innerHTML = '<span class="erro">❌ Email inválido!</span>';
        console.log('Email inválido:', email);
    }
}

// ========================================
// INICIALIZAÇÃO
// ========================================

/**
 * Função executada quando a página carrega
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Projeto JavaScript carregado!');
    console.log('Conceitos implementados: Variáveis, Tipos de Dados, Operadores, DOM, Eventos');
    
    // Inicializando contador
    atualizarContador();
    
    // Inicializando jogo
    novoJogo();
    
    // Inicializando gerador de cores
    gerarCorAleatoria();
    
    // Mensagem de boas-vindas
    console.log('Explore todas as funcionalidades e veja os logs no console!');
});

// ========================================
// EVENTOS DE TECLADO
// ========================================

// Enter para adicionar tarefa
document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        let activeElement = document.activeElement;
        
        if (activeElement.id === 'nova-tarefa') {
            adicionarTarefa();
        } else if (activeElement.id === 'palpite') {
            fazerPalpite();
        } else if (activeElement.id === 'email-validar') {
            validarEmail();
        }
    }
});

// ========================================
// DEMONSTRAÇÃO DE CONCEITOS DOS SLIDES
// ========================================

/**
 * Demonstração de tipos de dados
 */
function demonstrarTipos() {
    console.log('=== DEMONSTRAÇÃO DE TIPOS DE DADOS ===');
    
    // Number
    let idade = 25;
    let altura = 1.75;
    console.log('Number - idade:', typeof idade, idade);
    console.log('Number - altura:', typeof altura, altura);
    
    // String
    let nome = 'Maria';
    let sobrenome = "Silva";
    let frase = `Olá, ${nome}!`;
    console.log('String - nome:', typeof nome, nome);
    console.log('String - template literal:', typeof frase, frase);
    
    // Boolean
    let ativo = true;
    let inativo = false;
    console.log('Boolean - ativo:', typeof ativo, ativo);
    
    // Undefined e Null
    let indefinido;
    let vazio = null;
    console.log('Undefined:', typeof indefinido, indefinido);
    console.log('Null:', typeof vazio, vazio);
    
    // Object e Array
    let pessoa = { nome: 'João', idade: 30 };
    let cores = ['vermelho', 'azul', 'verde'];
    console.log('Object:', typeof pessoa, pessoa);
    console.log('Array:', typeof cores, cores);
    console.log('Array.isArray(cores):', Array.isArray(cores));
}

/**
 * Demonstração de operadores
 */
function demonstrarOperadores() {
    console.log('=== DEMONSTRAÇÃO DE OPERADORES ===');
    
    let a = 10;
    let b = 3;
    
    // Aritméticos
    console.log('Aritméticos:');
    console.log(`${a} + ${b} =`, a + b);
    console.log(`${a} - ${b} =`, a - b);
    console.log(`${a} * ${b} =`, a * b);
    console.log(`${a} / ${b} =`, a / b);
    console.log(`${a} % ${b} =`, a % b);
    console.log(`${a} ** ${b} =`, a ** b);
    
    // Comparação
    console.log('Comparação:');
    console.log(`${a} == '${a}':`, a == '10');
    console.log(`${a} === '${a}':`, a === '10');
    console.log(`${a} > ${b}:`, a > b);
    
    // Lógicos
    console.log('Lógicos:');
    console.log(`true && false:`, true && false);
    console.log(`true || false:`, true || false);
    console.log(`!true:`, !true);
    
    // Ternário
    let resultado = a > b ? 'maior' : 'menor';
    console.log(`${a} é ${resultado} que ${b}`);
}

// Executar demonstrações no console
setTimeout(() => {
    demonstrarTipos();
    demonstrarOperadores();
}, 1000);