// Aguarda o DOM ser completamente carregado para executar o script
document.addEventListener('DOMContentLoaded', () => {

    // --- DADOS DOS DRINKS ---
    // MODIFICADO: A propriedade "imagem" foi removida de todos os drinks.
    const drinks = [
        {
            nome: "Caipirinha Clássica",
            ingredientes: [
                "60ml de Cachaça",
                "1 Limão Taiti",
                "2 colheres de chá de Açúcar",
                "Gelo a gosto"
            ],
            preparo: "Corte o limão em 8 pedaços, retire a parte branca do meio. Em um copo, macere levemente o limão com o açúcar. Adicione a cachaça e o gelo. Misture bem e sirva."
        },
        {
            nome: "Mojito Refrescante",
            ingredientes: [
                "60ml de Rum Branco",
                "Suco de 1 Limão",
                "1 ramo de Hortelã",
                "2 colheres de chá de Açúcar",
                "Água com gás para completar",
                "Gelo"
            ],
            preparo: "Em um copo alto, macere a hortelã com o açúcar e o suco de limão. Adicione o rum e o gelo. Complete com água com gás e decore com um ramo de hortelã."
        },
        {
            nome: "Dry Martini",
            ingredientes: [
                "75ml de Gin",
                "15ml de Vermute Seco",
                "1 Azeitona verde ou casca de limão siciliano",
                "Gelo"
            ],
            preparo: "Em um mixing glass com gelo, adicione o gin e o vermute. Mexa bem até gelar (não bata). Coe para uma taça de martini previamente gelada. Decore com a azeitona ou a casca de limão."
        }
    ];

    // --- FUNCIONALIDADE: RENDERIZAÇÃO DO CATÁLOGO DE DRINKS ---
    const drinkCatalog = document.getElementById('drink-catalog');

    function renderDrinks() {
        drinkCatalog.innerHTML = '';

        if (drinks.length === 0) {
            drinkCatalog.innerHTML = '<p>Nenhum drink cadastrado no momento. Volte em breve!</p>';
            return;
        }

        drinks.forEach(drink => {
            const card = document.createElement('div');
            card.className = 'drink-card';

            // MODIFICADO: A linha <img ...> foi removida daqui.
            card.innerHTML = `
                <div class="drink-card-content">
                    <h3>${drink.nome}</h3>

                    <h4>Ingredientes:</h4>
                    <ul>
                        ${drink.ingredientes.map(ingrediente => `<li>${ingrediente}</li>`).join('')}
                    </ul>

                    <h4>Modo de Preparo:</h4>
                    <p>${drink.preparo}</p>
                </div>
            `;
            drinkCatalog.appendChild(card);
        });
    }

    // --- FUNCIONALIDADE: ALTERNADOR DE TEMA CLARO/ESCURO ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.classList.add(savedTheme);
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-theme');

        if (body.classList.contains('dark-theme')) {
            localStorage.setItem('theme', 'dark-theme');
        } else {
            localStorage.removeItem('theme');
        }
    });

    // --- FUNCIONALIDADE: VALIDAÇÃO DO FORMULÁRIO ---
    const form = document.getElementById('interest-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');

    function showError(input, message) {
        const formGroup = input.parentElement;
        const errorDisplay = formGroup.querySelector('.error-message');

        input.classList.add('invalid');
        errorDisplay.textContent = message;
    }

    function clearError(input) {
        const formGroup = input.parentElement;
        const errorDisplay = formGroup.querySelector('.error-message');

        input.classList.remove('invalid');
        errorDisplay.textContent = '';
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    function validatePhone(phone) {
        const re = /^\d+$/;
        return re.test(phone);
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        let isValid = true;

        if (nameInput.value.trim() === '') {
            showError(nameInput, 'O campo nome é obrigatório.');
            isValid = false;
        } else {
            clearError(nameInput);
        }

        if (emailInput.value.trim() === '') {
            showError(emailInput, 'O campo e-mail é obrigatório.');
            isValid = false;
        } else if (!validateEmail(emailInput.value.trim())) {
            showError(emailInput, 'Por favor, insira um e-mail válido.');
            isValid = false;
        } else {
            clearError(emailInput);
        }

        const phoneValue = phoneInput.value.trim();
        if (phoneValue !== '' && !validatePhone(phoneValue)) {
            showError(phoneInput, 'O telefone deve conter apenas números.');
            isValid = false;
        } else {
            clearError(phoneInput);
        }

        if (isValid) {
            alert('Cadastro enviado com sucesso! Obrigado pelo interesse.');
            form.reset();
        }
    });

    // --- INICIALIZAÇÃO ---
    renderDrinks();
});