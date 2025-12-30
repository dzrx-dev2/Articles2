import axios from 'axios';

window.axios = axios;
window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
window.axios.defaults.withCredentials = true;

if (!window.route) {
    window.route = function(name, params = {}, absolute = true) {
        const routeMap = {
            'home': '/',
            'articles.index': '/articles',
            'articles.create': '/articles/create',
            'articles.store': '/articles',
            'articles.show': '/articles/{article}',
            'articles.edit': '/articles/{article}/edit',
            'articles.update': '/articles/{article}',
            'articles.destroy': '/articles/{article}',

            'login': '/login',
            'logout': '/logout',
            'register': '/register',

            'comments.store': '/articles/{article}/comments',
            'comments.update': '/comments/{comment}',
            'comments.destroy': '/comments/{comment}',
            'comments.index': '/articles/{article}/comments',
        };

        let route = routeMap[name];
        
        if (!route) {
            console.error(`Route "${name}" not found. Available routes:`, Object.keys(routeMap));
            return '#';
        }

        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                const placeholder = `{${key}}`;
                if (route.includes(placeholder)) {
                    route = route.replace(placeholder, encodeURIComponent(value));
                }
            }
        });

        route = route.replace(/{[^}]+}/g, '');

        route = route.replace(/\/+/g, '/');

        if (absolute) {
            const base = window.location.protocol + '//' + window.location.host;
            return base + route;
        }

        return route;
    };
}

window.axios.interceptors.response.use(
    response => response,
    error => {
        if (error.response?.status === 419) {
            alert('Сессия истекла. Пожалуйста, обновите страницу.');
            window.location.reload();
        }
        return Promise.reject(error);
    }
);