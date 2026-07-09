const BASE_URL = 'https://api.github.com';

export async function fetchGithubUser(userName) {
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

export async function fetchGithubRepos(userName) {
  try {
    const response = await fetch(`${BASE_URL}/users/${encodeURIComponent(userName)}/repos?per_page=10&sort=updated`);
    if (!response.ok) throw new Error('Falha ao buscar repositórios.');
    return await response.json();
  } catch (err) {
    throw err;
  }
}
