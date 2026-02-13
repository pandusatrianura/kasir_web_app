const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
export const API_KEY = import.meta.env.VITE_API_KEY

export const api = async (endpoint, options = {}) => {
    const headers = {
        'Content-Type': 'application/json',
        'X-API-Key': API_KEY,
        ...options.headers,
    }

    const token = localStorage.getItem('token')
    if (token) {
        headers['Authorization'] = `Bearer ${token}`
    }

    const config = {
        ...options,
        headers,
    }

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, config)

        // Check if response is JSON
        const contentType = response.headers.get('content-type')
        let data
        if (contentType && contentType.includes('application/json')) {
            data = await response.json()
        } else {
            data = await response.text()
        }

        if (!response.ok) {
            // Handle 401 Unauthorized with specific message
            if (response.status === 401) {
                // We need to check the data to see if it matches "role not authorized"
                // data is already parsed json or text above
                if (!options.skipRedirect) {
                    // Rule: If 401 AND (Code 2000 or Message 'role not authorized'), redirect.
                    // Otherwise, we throw the error so the page can display it.
                    if (code === '2000' || code === 2000 || msg === 'role not authorized') {
                        window.location.href = '/unauthorized'
                        // We can still throw to stop execution of the current caller, 
                        // but the redirect will happen.
                    }
                }
            }

            // Handle 400+ errors
            const errorMessage = data?.message || data || `Error ${response.status}: ${response.statusText}`
            throw new Error(errorMessage)
        }

        if (options.includeStatus) {
            return { data, status: response.status }
        }

        if (options.returnFullResponse) {
            return data
        }

        // Unpack data if it follows the standard format { code, message, data }
        if (data && data.data !== undefined) {
            return data.data
        }

        return data
    } catch (error) {
        console.error('API Request Failed:', error)
        throw error
    }
}
