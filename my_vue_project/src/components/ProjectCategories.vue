<template>
  <div class="archive-project-categories">
    <div class="container">
      <div class="archive-project-categories-wrapper">
        <div v-if="isLoading" class="loading">Loading categories...</div>
        <div v-else-if="error" class="error">{{ error }}</div>
        <template v-else>
          <router-link
            v-for="category in categories"
            :key="category.slug || category.id"
            :to="{ name: 'Category', params: { slug: category.slug } }"
          >
            {{ category.name }}<span v-if="category.count !== undefined"> ({{ category.count }})</span>
          </router-link>
        </template>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { apiFetch } from '@/hooks/useGlobalLoading.js';

export default {
    name: 'ProjectCategories',

    setup() {
        const categories = ref([]);
        const error = ref('');
        const isLoading = ref(false);

        const normalize = (input) => {
            if (Array.isArray(input)) {
                return input.map(item => ({
                    id: item.id ?? item.term_id ?? null,
                    name: item.name ?? '',
                    slug: item.slug ?? '',
                    count: typeof item.count === 'number' ? item.count : undefined,
                }));
            }
            const list = input?.categories || input?.terms || input?.data;
            if (Array.isArray(list)) {
                return normalize(list);
            }
            return [];
        };

        const fetchCategories = async () => {
            isLoading.value = true;
            error.value = '';
            try {
                const res = await apiFetch('/wp-json/wp-sample/v1/project-categories');
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data = await res.json();
                const normalized = normalize(data);
                categories.value = normalized;
                if (!normalized.length) {
                    error.value = 'Categories endpoint returned empty list.';
                }
            } catch (e) {
                error.value = 'Categories endpoint is not available.';
            } finally {
                isLoading.value = false;
            }
        };

        onMounted(() => {
            fetchCategories();
        });

        return {
            categories,
            error,
            isLoading,
        }
    }
}


</script>

<style scoped>
.archive-project-categories {
  padding: 2rem;
}
.archive-project-categories-wrapper {
  display: flex;
  justify-content: center;
  gap: 24px;
}
.archive-project-categories-wrapper a {
  text-decoration: none;
  color: #495057;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 4px;
  transition: all 0.3s ease;
}
.archive-project-categories-wrapper a:hover {
  background-color: #e9ecef;
}
.loading, .error {
  text-align: center;
  padding: 8px 16px;
  font-weight: 600;
}
.error { color: #dc3545; }
</style>
