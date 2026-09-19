// Bridge between non-React code (the axios interceptors in services/api.js) and the NotificationProvider.
// The provider registers its handler on mount; messages may be translation keys or plain text.
let handler = null;

export const setNotifierHandler = (fn) => {
    handler = fn;
};

const notifier = {
    success: (message) => handler?.('success', message),
    error: (message, params) => handler?.('error', message, params),
};

export default notifier;
