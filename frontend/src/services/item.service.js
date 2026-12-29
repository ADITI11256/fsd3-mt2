const getApiBaseUrl = () => {
  const configured = import.meta.env.VITE_API_BASE_URL;
  if (!configured || !configured.trim()) {
    return '/api';
  }
  const trimmed = configured.trim().replace(/\/+$/, '');
  return trimmed.endsWith('/api') ? trimmed : `${trimmed}/api`;
};

const API_BASE_URL = getApiBaseUrl();

const parseJsonResponse = async (response) => {
  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await response.json()
    : null;

  if (!response.ok) {
    const message =
      (data && (data.message || (data.errors && data.errors[0]))) ||
      `Request failed with status ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    error.details = data?.errors || [];
    throw error;
  }

  return data;
};

export const ITEM_CATEGORIES = [
  'Electronics',
  'ID Card',
  'Books',
  'Bags',
  'Accessories',
  'Other',
];

export const REPORT_TYPES = ['Lost', 'Found'];
export const ITEM_STATUSES = ['Open', 'Claimed', 'Returned'];

export const getItems = async (filters = {}) => {
  const params = new URLSearchParams();

  if (filters.search && filters.search.trim()) {
    params.set('search', filters.search.trim());
  }
  if (filters.reportType && filters.reportType !== 'All') {
    params.set('reportType', filters.reportType);
  }
  if (filters.category && filters.category !== 'All') {
    params.set('category', filters.category);
  }
  if (filters.status && filters.status !== 'All') {
    params.set('status', filters.status);
  }
  if (filters.sort) {
    params.set('sort', filters.sort);
  }

  const query = params.toString();
  const url = `${API_BASE_URL}/items${query ? `?${query}` : ''}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  return parseJsonResponse(response);
};

export const getItemById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  return parseJsonResponse(response);
};

export const createItem = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/items`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  return parseJsonResponse(response);
};

export const updateItem = async (id, payload) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  return parseJsonResponse(response);
};

export const deleteItem = async (id) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: 'DELETE',
    headers: { Accept: 'application/json' },
  });

  return parseJsonResponse(response);
};
