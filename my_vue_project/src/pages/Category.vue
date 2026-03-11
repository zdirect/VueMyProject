<template>
    <div class="category-page">
        <div class="container">
            <div class="category-header">
                <h1>Category: {{ categoryName }}</h1>
            </div>

            <div v-if="isLoading" class="loading">Loading...</div>
            <div v-else-if="errorMessage" class="error">{{ errorMessage }}</div>
            
            <div v-else class="project-list">
                 <div v-if="projects.length === 0" class="no-projects">
                    No projects found in this category.
                </div>
                <div class="project-row" v-else>
                    <project-item v-for="project in projects" :key="project.id" :project="project" />
                </div>
            </div>

             <div class="pagination-wrapper" v-if="totalPages > 1">
                <pagination-page :total-pages="totalPages" :page="page" @change-page="changePage" />
            </div>
        </div>
    </div>
</template>

<script>
import { ref, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import ProjectItem from '@/components/ProjectItem.vue';
import PaginationPage from '@/components/PaginationPage.vue';
import { apiFetch, withGlobalLoading } from '@/hooks/useGlobalLoading.js';

export default {
    name: 'Category',
    components: {
        ProjectItem,
        PaginationPage
    },
    setup() {
        const route = useRoute();
        const slug = computed(() => route.params.slug);
        
        const projects = ref([]);
        const categoryName = ref('');
        const isLoading = ref(false);
        const errorMessage = ref('');
        const totalPages = ref(0);
        const page = ref(1);
        const categoryId = ref(null);

        const changePage = (pageNumber) => {
            page.value = pageNumber;
            fetchProjectsByCategoryId(categoryId.value);
        };

        const fetchCategoryInfo = async () => {
            if (!slug.value) return;
            
            try {
                const url = `/wp-json/wp/v2/project_category?slug=${encodeURIComponent(slug.value)}`;
                const response = await apiFetch(url);
                if (!response.ok) throw new Error('Category fetch failed');
                
                const data = await response.json();
                
                if (data && data.length > 0) {
                    categoryId.value = data[0].id;
                    categoryName.value = data[0].name;

                    page.value = 1; 

                    await fetchProjectsByCategoryId(data[0].id);
                } else {
                    errorMessage.value = `Category "${slug.value}" not found.`;
                    projects.value = [];
                }
            } catch (e) {
                errorMessage.value = 'Failed to load category info.';
                console.error(e);
            }
        };

        const fetchProjectsByCategoryId = async (id) => {
            if (!id) return;
            isLoading.value = true;
            errorMessage.value = '';
            
            try {
                const url = `/wp-json/wp/v2/projects?project_category=${id}&per_page=6&page=${page.value}&_embed`;
                const response = await apiFetch(url);
                
                if (!response.ok) throw new Error('Projects fetch failed');

                const tp = response.headers.get('X-WP-TotalPages');
                totalPages.value = parseInt(tp || '0', 10);

                const data = await response.json();
                projects.value = Array.isArray(data) ? data : [];
            } catch (e) {
                errorMessage.value = 'Failed to load projects.';
                console.error(e);
            } finally {
                isLoading.value = false;
            }
        };

        watch(slug, async () => {
             await withGlobalLoading(async () => {
                await fetchCategoryInfo();
            });
        }, { immediate: true });

        return {
            slug,
            projects,
            categoryName,
            isLoading,
            errorMessage,
            totalPages,
            page,
            changePage
        };
    }
};
</script>

<style scoped>
.category-page {
    padding: 2rem 0;
}
.category-header {
    text-align: center;
    margin-bottom: 2rem;
}
.project-row {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 24px;
}
.loading, .error, .no-projects {
    text-align: center;
    padding: 2rem;
    font-size: 1.2rem;
}
.error {
    color: red;
}
</style>
