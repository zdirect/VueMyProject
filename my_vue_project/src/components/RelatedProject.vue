<template>
    <div class="project-related" v-if="project.relatedProjects.length > 0">
        <h3>Related Projects</h3>
        <div class="project-related-list">
            <router-link 
                v-for="item in project.relatedProjects" :key="item.id" :to="{ name: 'ProjectDetail', params: { slug: item.slug } }" class="project-item">
                <div class="thumbnail-container">
                    <img v-if="item.thumbnail" :src="item.thumbnail" alt="Project Image">
                </div>
                <h4 v-if="item.title">{{ item.title }}</h4>
                <p v-if="item.excerpt">{{ item.excerpt }}</p>
            </router-link>
        </div>
    </div>
</template>

<script>
import { ref, computed, onMounted, watch } from 'vue';
import { withGlobalLoading } from '@/hooks/useGlobalLoading.js';

export default {
    name: 'RelatedProject',
    props: {
        projectId: {
            type: String,
            required: true,
        },
    },
    setup(props) {
        const projectId = computed(() => props.projectId);
        const project = ref({
            relatedProjects: [],
        });
        const error = ref(null);

        async function projectRelated() {
            if (!projectId.value) return;
            try {
                const res = await fetch(`/wp-json/wp-sample/v1/projects/related-projects/${projectId.value}`);
                
                if (!res || !res.ok) {
                    throw new Error(`HTTP ${res?.status || 'unknown'}`);
                };

                const data = await res.json();
                project.value.relatedProjects = data || [];
                
            } catch (e) {
                console.error(e);
                error.value = 'Failed to load related projects.';
            }
            console.log(project.value.relatedProjects);
        }
        watch(projectId, (newId) => {
            if (newId) {
                project.value.relatedProjects = [];
                projectRelated();
            }
        }, { immediate: true });

        return {
            project,
            error,
        }
    }
}

</script>

<style scoped>
    .project-related {
        margin-top: 24px;
        padding: 24px;
        background: rgba(255, 255, 255, 0.9);
        border-radius: 16px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.2);
    }
    .project-related-list{
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 24px;
    }
    .project-related-list .project-item{
        background: rgba(255, 255, 255, 0.9);
        border-radius: 16px;
        padding: 24px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.2);
    }
    .project-related-list .project-item h4{
        font-size: 18px;
        font-weight: 600;
        margin-bottom: 12px;
    }
    .thumbnail-container{
        position: relative;
        width: 100%;
        padding-bottom: 56.25%; /* 16:9 aspect ratio */
        overflow: hidden;
        border-radius: 12px;
        margin-bottom: 20px;
    }
    .thumbnail-container img{
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
    .project-related-list a{
        color: inherit;
        text-decoration: none;
    }
</style>

