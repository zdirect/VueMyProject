import { createApp } from 'vue'
import App from './App.vue'
import components from '@/components/UI';
import router from './router/router';
import directives from '@/directives';
import store from './store/index.js';

const app = createApp(App);

components.forEach(component => {
    app.component(component.name, component);
});

Object.keys(directives).forEach(key => {
    app.directive(key.toLowerCase().replace('v', ''), directives[key]);
});

app
    .use(router)
    .use(store)
    .mount('#app');
