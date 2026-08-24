import {
  mockCategories,
  mockProfessionals,
  mockReviews,
  mockServiceRequests,
  mockMessages,
  mockUsers,
} from './mockData';

const log = (message, data) => {
  console.log(`[API] ${message}`, data || '');
};

const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

// Load persisted data from localStorage or use mock data
const loadPersistedData = () => {
  const stored = localStorage.getItem('buildy_app_data');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error('Error parsing stored data:', e);
    }
  }
  return null;
};

const savePersistedData = (data) => {
  try {
    localStorage.setItem('buildy_app_data', JSON.stringify(data));
    log('Data persisted to localStorage');
  } catch (e) {
    console.error('Error saving data to localStorage:', e);
  }
};

// Initialize data from localStorage or use mock data
let persistedState = loadPersistedData();

// Getters for current state
const getCurrentData = () => persistedState || {
  categories: mockCategories,
  professionals: mockProfessionals,
  reviews: mockReviews,
  serviceRequests: mockServiceRequests,
  messages: mockMessages,
  users: mockUsers,
};

// Setters to update state and persist
const setCurrentData = (newData) => {
  persistedState = newData;
  savePersistedData(newData);
};

export const apiClient = {
  async get(endpoint) {
    log(`GET ${endpoint}`);
    await delay();

    try {
      const currentData = getCurrentData();

      if (endpoint === '/categories') {
        log(`GET ${endpoint} SUCCESS`, { count: currentData.categories.length });
        return currentData.categories;
      }

      if (endpoint === '/professionals') {
        log(`GET ${endpoint} SUCCESS`, { count: currentData.professionals.length });
        return currentData.professionals;
      }

      const profMatch = endpoint.match(/^\/professionals\/(.+)$/);
      if (profMatch) {
        const id = profMatch[1];
        const prof = currentData.professionals.find(p => p.id === id);
        if (prof) {
          log(`GET ${endpoint} SUCCESS`);
          return prof;
        }
      }

      const reviewsMatch = endpoint.match(/^\/reviews\/professional\/(.+)$/);
      if (reviewsMatch) {
        const profId = reviewsMatch[1];
        const reviews = currentData.reviews[profId] || [];
        log(`GET ${endpoint} SUCCESS`, { count: reviews.length });
        return reviews;
      }

      const requestsMatch = endpoint.match(/^\/service-requests\/customer\/(.+)$/);
      if (requestsMatch) {
        const customerId = requestsMatch[1];
        const requests = currentData.serviceRequests.filter(r => r.customerId === customerId);
        log(`GET ${endpoint} SUCCESS`, { count: requests.length });
        return requests;
      }

      if (endpoint === '/service-requests') {
        log(`GET ${endpoint} SUCCESS`, { count: currentData.serviceRequests.length });
        return currentData.serviceRequests;
      }

      if (endpoint === '/messages') {
        log(`GET ${endpoint} SUCCESS`, { count: currentData.messages.length });
        return currentData.messages;
      }

      throw new Error(`Unknown endpoint: ${endpoint}`);
    } catch (error) {
      log(`GET ${endpoint} FAILED`, error.message);
      throw error;
    }
  },

  async post(endpoint, data) {
    log(`POST ${endpoint}`, data);
    await delay();

    try {
      const currentData = getCurrentData();

      if (endpoint === '/users/login') {
        log(`POST ${endpoint} SUCCESS`);
        return {
          success: true,
          user: currentData.users.customer,
        };
      }

      if (endpoint === '/service-requests') {
        const newRequest = {
          id: `req-${Date.now()}`,
          customerId: 'user-customer-1',
          customerName: 'John Customer',
          ...data,
          inquiries: [],
          createdAt: new Date(),
        };
        currentData.serviceRequests.push(newRequest);
        setCurrentData(currentData);
        log(`POST ${endpoint} SUCCESS`, { id: newRequest.id });
        return newRequest;
      }

      if (endpoint === '/personal-requests') {
        // Send personal request to specific professional
        const newRequest = {
          id: `preq-${Date.now()}`,
          customerId: 'user-customer-1',
          customerName: 'John Customer',
          professionalId: data.professionalId,
          professionalName: data.professionalName,
          ...data,
          isPublic: false,
          isPersonal: true,
          createdAt: new Date(),
        };
        currentData.serviceRequests.push(newRequest);

        // Auto-create message conversation
        const newConversation = {
          id: `conv-${Date.now()}`,
          conversationId: `conv-${Date.now()}`,
          customerId: 'user-customer-1',
          professionalId: data.professionalId,
          professionalName: data.professionalName,
          requestId: newRequest.id,
          requestTitle: data.title || data.description?.substring(0, 50),
          status: 'active',
          messages: [
            {
              id: `m-${Date.now()}`,
              senderId: 'user-customer-1',
              senderName: 'John Customer',
              senderType: 'customer',
              text: data.message || `Hi! I'm interested in your services for: ${data.description}`,
              timestamp: new Date(),
            }
          ],
        };
        currentData.messages.push(newConversation);
        setCurrentData(currentData);

        log(`POST ${endpoint} SUCCESS`, { id: newRequest.id });
        return { request: newRequest, conversation: newConversation };
      }

      throw new Error(`Unknown endpoint: ${endpoint}`);
    } catch (error) {
      log(`POST ${endpoint} FAILED`, error.message);
      throw error;
    }
  },

  async put(endpoint, data) {
    log(`PUT ${endpoint}`, data);
    await delay();

    try {
      const currentData = getCurrentData();

      const updateMatch = endpoint.match(/^\/service-requests\/(.+)$/);
      if (updateMatch) {
        const id = updateMatch[1];
        const index = currentData.serviceRequests.findIndex(r => r.id === id);
        if (index !== -1) {
          currentData.serviceRequests[index] = { ...currentData.serviceRequests[index], ...data };
          setCurrentData(currentData);
          log(`PUT ${endpoint} SUCCESS`);
          return currentData.serviceRequests[index];
        }
      }

      throw new Error(`Unknown endpoint: ${endpoint}`);
    } catch (error) {
      log(`PUT ${endpoint} FAILED`, error.message);
      throw error;
    }
  },

  // Method to update messages/cards with new proposal or message
  async updateCard(cardId, newMessage) {
    log(`UPDATE_CARD ${cardId}`, newMessage);

    try {
      const currentData = getCurrentData();
      const cardIndex = currentData.messages.findIndex(m => m.id === cardId);

      if (cardIndex !== -1) {
        currentData.messages[cardIndex].messages.push(newMessage);
        setCurrentData(currentData);
        log(`UPDATE_CARD SUCCESS`);
        return currentData.messages[cardIndex];
      }
    } catch (error) {
      log(`UPDATE_CARD FAILED`, error.message);
      throw error;
    }
  },
};
