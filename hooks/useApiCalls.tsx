import { ErrorObject } from "@/store/productsSlice/productsInterface";

interface ApiCallParams {
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  signal?: AbortSignal
  payload?: unknown;
}

const apiCall = async (url: string, method: string, payload?: unknown, signal?: AbortSignal) => {
    const options: RequestInit = {
        method,
        headers: {
            "Content-Type": "application/json",
        },
        signal
    };
    if(method === 'POST' || method === 'PUT') {
        options.body = JSON.stringify(payload);
    }
    const response = await fetch(url, options);
    const data = await response.json();
    return data;
};

export const useApiCalls = async ({url, method, payload, signal}: ApiCallParams) => {
    try{
        switch(method) {
            case 'GET':
                return await apiCall(url, 'GET', signal);
            case 'POST':
                return await apiCall(url, 'POST', payload, signal);
            case 'PUT':
                return await apiCall(url, 'PUT', payload, signal);
            case 'DELETE':
                return await apiCall(url, 'DELETE', signal);
            default:
                throw new Error('Invalid HTTP method');
        }
    } catch (error) {
        console.error("API call failed:", error);
        const errorMessage = error instanceof Error ? error.message : 'Failed to fetch booking IDs';
        const errorCode = error instanceof Error && 'code' in error ? (error as ErrorObject).code : undefined;
        const errObj: ErrorObject = {
            message: errorMessage,
            code: errorCode,   
        };
        throw errObj;
    }
}