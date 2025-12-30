import '../css/app.css';
import './bootstrap';
import { createApp, h } from 'vue';
import { createInertiaApp } from '@inertiajs/vue3';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';

const globalMixin = {
  computed: {
    $page() {
      return this.$inertia?.page || {};
    },
    
    authUser() {
      return this.$page.props?.auth?.user;
    },
    
    isAuthenticated() {
      return !!this.authUser;
    },
    
    isAdmin() {
      return this.authUser?.is_admin || false;
    },
    
    flashSuccess() {
      return this.$page.props?.flash?.success;
    },
    
    flashError() {
      return this.$page.props?.flash?.error;
    }
  },
  
  methods: {
    route(name, params = {}) {
      if (window.route) {
        try {
          return window.route(name, params);
        } catch (error) {
          console.warn('Route error:', error);
          return '#';
        }
      }
      console.warn('Route function not found');
      return '#';
    }
  }
};

createInertiaApp({
  title: (title) => title ? `${title} - ${document.title}` : document.title,
  
  resolve: (name) => {
    const pages = import.meta.glob('./Pages/**/*.vue', { eager: true });

    const paths = name.split('.');
    let component = null;

    const possiblePaths = [
      `./Pages/${name}.vue`,
      `./Pages/${paths.join('/')}.vue`,
      `./Pages/${paths[paths.length - 1]}.vue`
    ];
    
    for (const path of possiblePaths) {
      if (pages[path]) {
        component = pages[path];
        break;
      }
    }
    
    if (!component) {
      console.error(`Page ${name} not found. Tried:`, possiblePaths);
      throw new Error(`Page ${name} not found`);
    }
    
    return component.default ? { default: component.default } : component;
  },
  
  setup({ el, App, props, plugin }) {
    const app = createApp({ 
      render: () => h(App, props) 
    }).use(plugin);

    app.mixin(globalMixin);

    app.config.globalProperties.$flash = {
      success: (message) => {
        if (props?.initialPage?.props?.flash) {
          props.initialPage.props.flash.success = message;
        }
      },
      error: (message) => {
        if (props?.initialPage?.props?.flash) {
          props.initialPage.props.flash.error = message;
        }
      }
    };
    
    return app.mount(el);
  },
  
  progress: {
    color: '#4f46e5',
    showSpinner: true,
  },
});