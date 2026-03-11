<template>
  <div class="project-item">
    <router-link :to="`/projects/${project?.slug ?? project?.id}`" class="project-link">
      <div class="thumbnail-container">
        <img :src="image" :alt="title">
      </div>
    </router-link>

    <div class="project-categories" v-if="categories.length">
        <span v-for="(cat, index) in categories" :key="cat.id">
            <router-link :to="{ name: 'Category', params: { slug: cat.slug } }" class="category-link">
                {{ cat.name }}
            </router-link>
            <span v-if="index < categories.length - 1">, </span>
        </span>
    </div>

    <router-link :to="`/projects/${project?.slug ?? project?.id}`" class="project-link">
        <h2 v-if="title">{{ title }}</h2>
    </router-link>

    <div class="excerpt" v-if="excerptText">{{ excerptText }}</div>
  </div>
</template>

<script>
import { toRefs, computed } from 'vue';

export default {
  name: 'ProjectItem',
  props: {
    project: {
      type: Object,
      required: true,
    }
  },
  setup(props) {
    const { project } = toRefs(props);
    const title = computed(() => project.value?.title?.rendered ?? (typeof project.value?.title === 'string' ? project.value.title : ''));
    const rawExcerpt = computed(() => project.value?.excerpt?.rendered ?? '');
    const image = computed(() => {
        const media = project.value?._embedded?.['wp:featuredmedia'];
        if (Array.isArray(media) && media.length > 0) {
            return media[0]?.media_details?.sizes?.medium_large?.source_url || media[0]?.source_url || '';
        }

        return 'https://placehold.co/600x400?text=No+Image'; 
    });

    const categories = computed(() => {
        const terms = project.value?._embedded?.['wp:term'];
        if (Array.isArray(terms) && terms.length > 0) {
             return terms[0];
        }
        return [];
    });

    const excerptText = computed(() => {
      const html = rawExcerpt.value || '';
      const div = document.createElement('div');
      div.innerHTML = html;
      const text = (div.textContent || div.innerText || '').trim();
      const words = text.split(/\s+/);
      const max = 20;
      if (words.length <= max) return text;
      return words.slice(0, max).join(' ') + '…';
    });

    return {
      project,
      title,
      excerptText,
      image,
      categories
    };
  }
}
</script>

<style scoped>
.project-link {
  color: inherit;
  text-decoration: none;
}
.project-categories {
    margin-bottom: 8px;
    font-size: 0.9rem;
    color: #666;
}
.category-link {
    color: #007bff;
    text-decoration: none;
    font-weight: 500;
}
.category-link:hover {
    text-decoration: underline;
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
</style>
