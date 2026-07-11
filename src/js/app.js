// 🚀 Módulo Principal - GitHub Profile Viewer
// Orquestra os módulos de API e Renderização

const App = (function () {
  // DOM bindings
  const inputSearch = document.getElementById('input-search');
  const btnSearch = document.getElementById('btn-search');
  const searchForm = document.getElementById('search-form');
  const profileResults = document.querySelector('.profile-results');

  /**
   * Manipula o evento de busca
   * @param {Event} event - Evento do formulário ou botão
   */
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
      // Busca dados do usuário via API
      const userData = await API.fetchGithubUser(userName);
      
      // Renderiza o perfil
      Renderer.renderProfile(userData, profileResults);

      try {
        // Busca repositórios do usuário
        const repos = await API.fetchGithubRepos(userName);
        
        // Renderiza os repositórios
        Renderer.renderRepos(repos, profileResults);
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

  /**
   * Inicializa a aplicação - configurando event listeners
   */
  function init() {
    if (searchForm) searchForm.addEventListener('submit', handleSearch);
    if (btnSearch) btnSearch.addEventListener('click', handleSearch);
    if (inputSearch) {
      inputSearch.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          handleSearch();
        }
      });
    }
  }

  // Inicializa quando o DOM estiver pronto
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
