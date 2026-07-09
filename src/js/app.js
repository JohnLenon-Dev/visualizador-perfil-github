(function () {
  const BASE_URL = 'https://api.github.com';

  async function fetchGithubUser(userName) {
    try {
      const response = await fetch(`${BASE_URL}/users/${encodeURIComponent(userName)}`);
      if (!response.ok) {
        if (response.status === 404) throw new Error('Usuário não encontrado.');
        const text = await response.text();
        throw new Error(`Erro ${response.status}: ${text}`);
      }
      return await response.json();
    } catch (err) {
      throw err;
    }
  }

  async function fetchGithubRepos(userName) {
    try {
      const response = await fetch(`${BASE_URL}/users/${encodeURIComponent(userName)}/repos?per_page=10&sort=updated`);
      if (!response.ok) throw new Error('Falha ao buscar repositórios.');
      return await response.json();
    } catch (err) {
      throw err;
    }
  }

  function renderProfile(userData, container) {
    const name = userData.name || userData.login;
    const bio = userData.bio || 'Não possui bio cadastrada 😢.';

    container.innerHTML = `
      <div class="profile-card">
        <img src="${userData.avatar_url}" alt="Avatar de ${name}" class="profile-avatar">
        <div class="profile-info">
          <h2>${name}</h2>
          <p class="username"><a href="${userData.html_url}" target="_blank" rel="noopener noreferrer">@${userData.login}</a></p>
          <p>${bio}</p>
        </div>
      </div>

      <div class="profile-counters">
          <div class="followers">
              <h4>👥 Seguidores</h4>
              <span>${userData.followers}</span>
          </div>
          <div class="following">
              <h4>👥 Seguindo</h4>
              <span>${userData.following}</span>
          </div>
      </div>
      <section class="repos-section">
        <h3>Repositórios</h3>
        <div class="repos-list"></div>
      </section>
    `;
  }

  function renderRepos(repos, container) {
    const listContainer = container.querySelector('.repos-list');
    if (!listContainer) return;

    if (!repos || repos.length === 0) {
      listContainer.innerHTML = '<p class="no-repos">Nenhum repositório encontrado.</p>';
      return;
    }

    listContainer.innerHTML = repos
      .map(repo => `
        <article class="repo-card">
          <h4><a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">${repo.name}</a></h4>
          <p class="repo-desc">${repo.description || ''}</p>
          <div class="repo-stats">⭐ ${repo.stargazers_count} • ⚙️ ${repo.language || '—'}</div>
        </article>
      `).join('');
  }

  // DOM bindings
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

  if (searchForm) searchForm.addEventListener('submit', handleSearch);
  if (btnSearch) btnSearch.addEventListener('click', handleSearch);
  if (inputSearch) inputSearch.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleSearch();
    }
  });

})();
