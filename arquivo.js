document.addEventListener('DOMContentLoaded', () => {
    
    const toggleTema = document.getElementById('toggle1-id');
    const corpoPagina = document.body;
    const iconeToggle = toggleTema.querySelector('i');

    function aplicarTema(tema) {
        const isDark = tema === 'dark';
        corpoPagina.classList.toggle('dark-mode', isDark);
        iconeToggle.classList.toggle('fa-sun', isDark);
        iconeToggle.classList.toggle('fa-moon', !isDark);
        localStorage.setItem('tema', tema); 
    }

    const temaSalvo = localStorage.getItem('tema');
    const prefereEscuro = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (temaSalvo) {
        aplicarTema(temaSalvo);
    } else if (prefereEscuro) {
        aplicarTema('dark');
    } else {
        aplicarTema('light');
    }

    toggleTema.addEventListener('click', () => {
        const temaAtual = corpoPagina.classList.contains('dark-mode') ? 'dark' : 'light';
        const novoTema = temaAtual === 'light' ? 'dark' : 'light';
        aplicarTema(novoTema);
    });

    const inputTelefone = document.getElementById('telefone'); 

    if(inputTelefone) {
        inputTelefone.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, ""); 
            let formattedValue = '';
            
            if (value.length > 11) { value = value.substring(0, 11); }

            if (value.length > 0) { formattedValue += '(' + value.substring(0, 2); }
            if (value.length > 2) { 
                if (value.length <= 10) {
                    formattedValue += ') ' + value.substring(2, 6);
                    if (value.length > 6) { formattedValue += '-' + value.substring(6, 10); }
                } else {
                    formattedValue += ') ' + value.substring(2, 7); 
                    if (value.length > 7) { formattedValue += '-' + value.substring(7, 11); }
                }
            }
            
            e.target.value = formattedValue;
        });
    }

    const elementoCargo = document.querySelector('.conteudo1 .cargo1');
    const textoAExibir = 'Estudante de Programação e Desenvolvimento Web';
    const velocidadeDigitacao = 70;

    if (elementoCargo) {
        elementoCargo.textContent = ''; 
        let i = 0;
        function maquinaEscrever() {
            if (i < textoAExibir.length) {
                elementoCargo.textContent += textoAExibir.charAt(i);
                i++;
                setTimeout(maquinaEscrever, velocidadeDigitacao);
            }
        }
        setTimeout(maquinaEscrever, 500);
    }
    
    const botaoMenu = document.getElementById('menu1-id');
    const linksNavegacao = document.getElementById('lista1-id');

    botaoMenu.addEventListener('click', () => {
        linksNavegacao.classList.toggle('active');
    });
    
    document.querySelectorAll('.lista1 a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                linksNavegacao.classList.remove('active');
            }
        });
    });

    const formContato = document.getElementById('form1-id');
    const modalFeedback = document.getElementById('modal1');
    const botaoFecharModal = modalFeedback.querySelector('.fechar');

    function exibirModal() {
        modalFeedback.style.display = 'block';
    }

    function esconderModal() {
        modalFeedback.style.display = 'none';
    }

    if (formContato) {
        formContato.addEventListener('submit', function(e) {
            e.preventDefault(); 
            
            console.log('Formulário enviado com sucesso! Exibindo Modal...');
            
            exibirModal();
            
            this.reset();
        });
    }

    if (modalFeedback) {
        
        botaoFecharModal.addEventListener('click', esconderModal);

        
        window.addEventListener('click', (event) => {
            if (event.target === modalFeedback) {
                esconderModal();
            }
        });
    }
});