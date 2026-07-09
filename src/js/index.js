import { fetchGithubUser, fetchGithubRepos } from './githubApi.js';
import { renderProfile, renderRepos } from './profileView.js';

const inputSearch = document.getElementById('input-search');
const btnSearch = document.getElementById('btn-search');
const searchForm = document.getElementById('search-form');
const profileResults = document.querySelector('.profile-results');

async function handleSearch(event) {
    if (event) event.preventDefault();

    const userName = inputSearch.value.trim();
    if (!userName) {
        alert('Por favor, digite um nome de usuário do GitHub.');
        profileResults.innerHTML = '';
        return;
    }

    btnSearch.disabled = true;
    profileResults.innerHTML = `<p class="loading">Carregando...</p>`;

    try {
        const userData = await fetchGithubUser(userName);
        renderProfile(userData, profileResults);

        // buscar e renderizar repositórios (não bloqueia a exibição do perfil)
        try {
            const repos = await fetchGithubRepos(userName);
            renderRepos(repos, profileResults);
        } catch (repoErr) {
            console.warn('Erro ao buscar repositórios:', repoErr);
            const listContainer = profileResults.querySelector('.repos-list');
            if (listContainer) listContainer.innerHTML = '<p class="no-repos">Não foi possível carregar os repositórios.</p>';
        }
    } catch (error) {
        console.error('Erro ao buscar o perfil do usuário:', error);
        profileResults.innerHTML = `<p class="error">Erro: ${error.message}</p>`;
    } finally {
        btnSearch.disabled = false;
    }
}

searchForm.addEventListener('submit', handleSearch);
