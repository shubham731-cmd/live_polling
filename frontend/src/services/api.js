const API_BASE_URL = process.env.REACT_APP_SERVER_URL || 'http://localhost:5000';

class ApiService {
  async request(endpoint, options = {}) {
    const url = \`\${API_BASE_URL}\${endpoint}\`;

    const config = {
      headers: {
        'Content-Type': 'application/json',
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        throw new Error(\`HTTP error! status: \${response.status}\`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Poll endpoints
  async getPolls() {
    return this.request('/api/polls');
  }

  async getPoll(pollId) {
    return this.request(\`/api/polls/\${pollId}\`);
  }

  async getPollHistory() {
    return this.request('/api/polls/history');
  }

  // User endpoints
  async getUsers() {
    return this.request('/api/users');
  }

  async checkUserName(name) {
    return this.request('/api/users/check', {
      method: 'POST',
      body: JSON.stringify({ name }),
    });
  }

  // Chat endpoints
  async getChatHistory() {
    return this.request('/api/chat/history');
  }

  // Health check
  async healthCheck() {
    return this.request('/api/health');
  }
}

export default new ApiService();