export const ALLOWED_ROUTES = {
    'Cashier': ['/dashboard', '/checkout', '/reports'],
    'Manager': ['/dashboard', '/products', '/categories', '/reports']
}

export const getUserRole = (user) => {
    const rawRole = user?.roles || ''
    return rawRole.charAt(0).toUpperCase() + rawRole.slice(1).toLowerCase()
}
