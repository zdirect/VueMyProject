<template>
    <div class="project-detail">
        <div class="container">
            <div class="project-detail-header">
                <h1 v-if="title">{{ title }}</h1>
            </div>
            <breadcrumb :title="title"></breadcrumb>
            <div class="project-detail-content">
                <p v-if="loading">Loading...</p>
                <p v-if="error">{{ error }}</p>
                <div v-if="content" class="content" v-html="content"></div>
            </div>
            <div class="project-detail-answer" v-if="loadAccordionItems.length">
                <Accordion
                    :items="loadAccordionItems"
                    :multiple="true"
                    :defaultOpenIndex="0"
                />
            </div>
            <related-project :project-id="projectId"></related-project> 
        </div>
    </div>
</template>

<script>
import { ref, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import RelatedProject from '@/components/RelatedProject.vue';
import Breadcrumb from '@/components/Breadcrumb.vue';
import { withGlobalLoading } from '@/hooks/useGlobalLoading.js';
import Accordion from '@/components/Accordion.vue';


export default {
    name: 'ProjectDetail',
    components: {
        RelatedProject,
        Breadcrumb,
        Accordion,
    },

    setup() {
        const route = useRoute();
        const slug = computed(() => route.params.slug);

        const project = ref(null);
        const loading = ref(false);
        const error = ref(null);

        const loadAccordionItems = ref([]);


        async function load() {
            if (!slug.value) return;
            loading.value = true;
            error.value = null;
            try {
                const res = await fetch(`/wp-json/wp/v2/projects?slug=${encodeURIComponent(slug.value)}`);
                const arr = await res.json();
                project.value = Array.isArray(arr) ? (arr[0] || null) : null;
            } catch (e) {
                error.value = 'Failed to load project details.';
            } finally {
                loading.value = false;
            }
        }

        async function loadAccordion() {
            if (!project.value) return;
            loadAccordionItems.value = [];
            try {
                let res;
                res = await fetch(`/wp-json/wp-sample/v1/projects/accordion-items/${project.value.id}`);
                
                if (!res || !res.ok) {
                    throw new Error(`HTTP ${res?.status || 'unknown'}`);
                };

                const data = await res.json();
                const source = data || [];

                loadAccordionItems.value = source || [];
                

            } catch (e) {
                console.error(e);
            }
        }
        
        watch(() => slug.value, async () => {
            await withGlobalLoading(async () => {
                await load();
                await loadAccordion();
            });
        }, { immediate: true });

        const title = computed(() =>
            project.value?.title?.rendered ?? (typeof project.value?.title === 'string' ? project.value.title : '')
        );

        const projectId = computed(() => project.value?.id);
        const content = computed(() => project.value?.content?.rendered ?? '');

        return {
            title,
            content,
            loading,
            error,
            slug,
            loadAccordionItems,
            projectId,
        };
    }
}
</script>

<style scoped>
.project-detail {
    padding: 2rem;
}
.project-detail-header {
    margin-bottom: 24px;
}
.project-detail-content {
    padding: 24px;
    background: rgba(255, 255, 255, 0.9);
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.2);
}

.project-detail-answer {
    margin-top: 24px;
    padding: 24px;
    background: rgba(255, 255, 255, 0.9);
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.2);
}
</style>