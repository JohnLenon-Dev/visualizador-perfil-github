// 🔌 Módulo de API - GitHub Profile Viewer
// Responsável por todas as requisições à API do GitHub

const API = (function () {
  const BASE_URL = 'https://api.github.com';

  /**
   * Busca dados do usuário no GitHub
   * @param {string} userName - Nome do usuário no GitHub
   * @returns {Promise<Object>} Dados do usuário
   */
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

  /**
   * Busca os últimos 10 repositórios do usuário
   * @param {string} userName - Nome do usuário no GitHub
   * @returns {Promise<Array>} Array com dados dos repositórios
   */
  async function fetchGithubRepos(userName) {
    try {
      const response = await fetch(`${BASE_URL}/users/${encodeURIComponent(userName)}/repos?per_page=10&sort=updated`);
      if (!response.ok) throw new Error('Falha ao buscar repositórios.');
      return await response.json();
    } catch (err) {
      throw err;
    }
  }

  // Interface pública do módulo
  return {
    fetchGithubUser,
    fetchGithubRepos
  };
})();
