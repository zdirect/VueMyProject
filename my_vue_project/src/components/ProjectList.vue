<template>
    <div class="archive-project-list">
    <div class="container">
      <div v-if="isLoading" class="loading">Loading...</div>
      <div v-else-if="errorMessage" class="error">{{ errorMessage }}</div>
      <div v-else class="project-row">
         <!-- Project Item -->
         <project-item v-for="project in projects" :key="project.id" :project="project" />
      </div>
      <div class="pagination-wrapper">
        <pagination-page :total-pages="totalPages" :page="page" @change-page="changePage" />
      </div>
    </div>
  </div>
</template>

<script>
import PaginationPage from '@/components/PaginationPage.vue';
import ProjectItem from '@/components/ProjectItem.vue';

import { ref, onMounted } from 'vue';
import { apiFetch } from '@/hooks/useGlobalLoading.js';

export default {
  name: 'ProjectList',
  components: {
    PaginationPage,
    ProjectItem,
  },
  setup() {
    const projects = ref([]);
    const isLoading = ref(false);
    const errorMessage = ref('');
    const totalPages = ref(0);
    const page = ref(1);

    const changePage = (pageNumber) => {
      page.value = pageNumber;
      fetchProjects(pageNumber);
    };

    const fetchProjects = async () => {
      isLoading.value = true;
      errorMessage.value = '';
      const url = `/wp-json/wp/v2/projects?per_page=6&page=${page.value}&_embed`;
      try {
        const response = await apiFetch(url);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const tp = response.headers.get('X-WP-TotalPages');
        totalPages.value = parseInt(tp || '0', 10);
        const data = await response.json();
        projects.value = Array.isArray(data) ? data : [];
      } catch (error) {
        errorMessage.value = 'Failed to retrieve projects via REST API.';
      } finally {
        isLoading.value = false;
      }
    };

    onMounted(() => {
      fetchProjects();
    });

    return {
      projects,
      isLoading,
      errorMessage,
      fetchProjects,
      totalPages,
      page,
      changePage,
    };
  }
};
</script>

<style scoped>
.archive-project {
    padding: 2rem;
    text-align: center;
}
.archive-project-list {
    padding: 2rem;
}
.project-row {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 24px;
}
.project-item {
    background: rgba(255, 255, 255, 0.9);
    border-radius: 16px;
    padding: 24px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.2);
}
.loading, .error {
    text-align: center;
    padding: 20px;
    font-weight: 600;
}
.error { color: #dc3545; }
.excerpt { margin-top: 12px; }
.pagination-info {
  margin-top: 16px;
  text-align: center;
  font-weight: 600;
  color: #495057;
}
.pagination-wrapper {
  margin-top: 24px;
  display: flex;
  justify-content: center;
}
.project-list-move, /* apply transition to moving elements */
.project-list-enter-active,
.project-list-leave-active {
  transition: all 0.5s ease;
}

.project-list-enter-from,
.project-list-leave-to {
  opacity: 0;
  transform: translateY(30px);
}

/* ensure leaving items are taken out of layout flow so that moving
animations can be calculated correctly. */
.project-list-leave-active {
  position: absolute;
}
.flip-project-list-move {
  transition: transform 0.5s ease;
}
.project-row a {
  color: inherit;
  text-decoration: none;
}

</style>
