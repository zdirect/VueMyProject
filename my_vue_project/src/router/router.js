import {createRouter, createWebHistory} from 'vue-router';

const routes = [
    {
        path: '/',
        name: 'Home',
        component: () => import('@/pages/Main.vue')
    },
    {
        path: '/posts',
        name: 'Posts',
        component: () => import('@/pages/PostsPage.vue')
    },
    {
        path: '/about',
        name: 'About',
        component: () => import('@/pages/About.vue')
    },
    {
        path: '/posts/:id',
        name: 'PostDetail',
        component: () => import('@/pages/PostDetail.vue')
    },
    {
        path: '/projects/:slug',
        name: 'ProjectDetail',
        component: () => import('@/pages/ProjectDetail.vue')
    },
    {
        path: '/posts-with-store',
        name: 'PostsWithStore',
        component: () => import('@/pages/PostsPageWithStore.vue')
    },
    {
        path: '/posts-composition-api',
        name: 'PostsCompositionApi',
        component: () => import('@/pages/PostsPageCompositionApi.vue')
    },
    {
        path: '/projects',
        name: 'Projects',
        component: () => import('@/pages/ArchiveProject.vue')
    },
    {
        path: '/category/:slug',
        name: 'Category',
        component: () => import('@/pages/Category.vue')
    },
];

const router = createRouter({
    routes,
    history: createWebHistory()
});

export default router;