import { API_ENDPOINTS } from '../config/app';
import { Token, TokenPrice, NFTCollection, Proposal } from '../types';

/**
 * API Service for backend interactions
 */
class ApiService {
  private baseUrl: string;
  private defaultHeaders: HeadersInit;

  constructor() {
    this.baseUrl = import.meta.env.VITE_API_URL || '';
    this.defaultHeaders = {
      'Content-Type': 'application/json',
    };
  }

  /**
   * Set authorization token for authenticated requests
   */
  setAuthToken(token: string) {
    this.defaultHeaders = {
      ...this.defaultHeaders,
      Authorization: `Bearer ${token}`,
    };
  }

  /**
   * Clear authorization token
   */
  clearAuthToken() {
    const { Authorization, ...headers } = this.defaultHeaders;
    this.defaultHeaders = headers;
  }

  /**
   * Generic fetch method with error handling
   */
  private async fetchWithErrorHandling<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers: {
          ...this.defaultHeaders,
          ...options.headers,
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || `API error: ${response.status} ${response.statusText}`
        );
      }

      return await response.json();
    } catch (error) {
      console.error(`API request failed: ${endpoint}`, error);
      throw error;
    }
  }

  /**
   * Get token prices
   */
  async getTokenPrices(symbols: string[]): Promise<Record<string, TokenPrice>> {
    return this.fetchWithErrorHandling<Record<string, TokenPrice>>(
      `${API_ENDPOINTS.prices}?symbols=${symbols.join(',')}`
    );
  }

  /**
   * Get halal tokens list
   */
  async getHalalTokens(): Promise<Token[]> {
    return this.fetchWithErrorHandling<Token[]>(
      `${API_ENDPOINTS.tokens}/halal`
    );
  }

  /**
   * Check if a token is halal compliant
   */
  async checkTokenCompliance(address: string): Promise<{ isHalal: boolean; reason?: string }> {
    return this.fetchWithErrorHandling<{ isHalal: boolean; reason?: string }>(
      `${API_ENDPOINTS.compliance}/check/${address}`
    );
  }

  /**
   * Get user profile
   */
  async getUserProfile(): Promise<any> {
    return this.fetchWithErrorHandling<any>(
      API_ENDPOINTS.user
    );
  }

  /**
   * Get user transactions
   */
  async getUserTransactions(address: string, page = 1, limit = 10): Promise<any> {
    return this.fetchWithErrorHandling<any>(
      `${API_ENDPOINTS.transactions}?address=${address}&page=${page}&limit=${limit}`
    );
  }

  /**
   * Get staking statistics
   */
  async getStakingStats(): Promise<any> {
    return this.fetchWithErrorHandling<any>(
      `${API_ENDPOINTS.staking}/stats`
    );
  }

  /**
   * Get NFT collections
   */
  async getNFTCollections(isHalalOnly = true): Promise<NFTCollection[]> {
    return this.fetchWithErrorHandling<NFTCollection[]>(
      `${API_ENDPOINTS.nft}/collections?halalOnly=${isHalalOnly}`
    );
  }

  /**
   * Get NFT collection by ID
   */
  async getNFTCollection(collectionId: string): Promise<NFTCollection> {
    return this.fetchWithErrorHandling<NFTCollection>(
      `${API_ENDPOINTS.nft}/collections/${collectionId}`
    );
  }

  /**
   * Get user's NFTs
   */
  async getUserNFTs(address: string): Promise<any> {
    return this.fetchWithErrorHandling<any>(
      `${API_ENDPOINTS.nft}/user/${address}`
    );
  }

  /**
   * Get governance proposals
   */
  async getProposals(status?: string, page = 1, limit = 10): Promise<Proposal[]> {
    const statusParam = status ? `&status=${status}` : '';
    return this.fetchWithErrorHandling<Proposal[]>(
      `${API_ENDPOINTS.governance}/proposals?page=${page}&limit=${limit}${statusParam}`
    );
  }

  /**
   * Get proposal by ID
   */
  async getProposal(proposalId: string): Promise<Proposal> {
    return this.fetchWithErrorHandling<Proposal>(
      `${API_ENDPOINTS.governance}/proposals/${proposalId}`
    );
  }

  /**
   * Get zakat calculation
   */
  async getZakatCalculation(address: string): Promise<any> {
    return this.fetchWithErrorHandling<any>(
      `${API_ENDPOINTS.zakat}/calculate/${address}`
    );
  }

  /**
   * Get nisab threshold
   */
  async getNisabThreshold(): Promise<any> {
    return this.fetchWithErrorHandling<any>(
      `${API_ENDPOINTS.zakat}/nisab`
    );
  }
}

// Create and export a singleton instance
const apiService = new ApiService();
export default apiService;