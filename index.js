
const BASE_URL = 'https://api.github.com/users';

document.addEventListener('DOMContentLoaded', () => {
    const btnSearch = document.getElementById('btn-search');
    const inputSearch = document.getElementById('input-search');
    const profileResults = document.querySelector('.profile-results');

    if (!btnSearch || !inputSearch || !profileResults) {
        console.error('Elemento(s) não encontrado(s):', { btnSearch, inputSearch, profileResults });
        return;
    }

    async function buscarUsuario() {
        const userName = inputSearch.value.trim();
        console.log('Buscar usuário:', userName);

        if (!userName) {
            alert('Por favor, digite um nome de usuário');
            return;
        }

        try {
            profileResults.innerHTML = '<p>Carregando...</p>';
            const response = await fetch(`${BASE_URL}/${userName}`);

            if (!response.ok) {
                profileResults.innerHTML = '';
                alert('Usuário não encontrado. Por favor, verifique o nome de usuário e tente novamente.');
                return;
            }

            const userData = await response.json();
            profileResults.innerHTML = `
        <div class="profile-card">
                <img src="${userData.avatar_url}" alt="Avatar de ${userData.name}" class="profile-avatar">
                <div class="profile-info">
                        <h2>${userData.name}</h2>
                        <p>${userData.bio || 'Sem biografia disponível 😢.'}</p>
                </div>
        </div>`;

        } catch (error) {
            console.error('Erro ao buscar usuário:', error);
            profileResults.innerHTML = '';
            alert('Ocorreu um erro ao buscar o usuário. Por favor, tente novamente mais tarde.');
        }
    }

    btnSearch.addEventListener('click', buscarUsuario);

    inputSearch.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') buscarUsuario();
    });
});