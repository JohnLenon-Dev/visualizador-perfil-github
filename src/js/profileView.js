export function renderProfile(userData, container) {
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

export function renderRepos(repos, container) {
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
