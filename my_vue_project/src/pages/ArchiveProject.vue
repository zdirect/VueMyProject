<template>
  <div class="archive-project">
    <div class="archive-project-title" :style="{ backgroundImage: `url(${image_archive_project})` }">
      <div class="container">
        <div class="archive-project-title-wrapper">
          <h1 v-if="pageTitle" v-html="pageTitle"></h1>
          <div class="archive-project-desc">
            <p v-if="pageText" v-html="pageText"></p>
          </div>
          <div v-if="optionsError" class="error">{{ optionsError }}</div>
        </div>
      </div>
    </div>
    <project-categories />

    <project-list />
  </div>

</template>

<script>
import ProjectList from '@/components/ProjectList.vue';
import ProjectCategories from '@/components/ProjectCategories.vue';

import { ref, onMounted } from 'vue';


export default {
  components: {
    ProjectList,
    ProjectCategories,
  },
  name: 'ArchiveProject',
  setup() {
    const pageTitle = ref('');
    const pageText = ref('');
    const image_archive_project = ref('');
    const optionsError = ref('');

    const fetchOptions = async () => {
      optionsError.value = '';
      try {
        let res;
        res = await fetch('/wp-json/wp-sample/v1/archive-project/intro');
        
        if (!res || !res.ok) {
          throw new Error(`HTTP ${res?.status || 'unknown'}`);
        };

        const data = await res.json();
        const source = data?.acf ? data.acf : data;

        pageTitle.value = source?.title_project || '';
        pageText.value = source?.text_project || '';
		    image_archive_project.value = source?.image_archive_project || '';

      } catch (e) {
        optionsError.value = 'Options endpoint is not available.';
      }
    };

    onMounted(() => {
      fetchOptions();
      
    });

    return {
      pageTitle,
      pageText,
      optionsError,
	    image_archive_project
    };
  }
};
</script>


<style scoped>
.archive-project-title {
  padding: 100px;
  text-align: center;
  color: #fff;
  background-size: cover;
  background-position: center;
}
.archive-project-title h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}
.archive-project-title-wrapper{
  background: rgba(0, 0, 0, 0.5);
  padding: 2rem;
  border-radius: 16px;
}
.error { color: #dc3545; text-align: center; margin-top: 8px; }
</style>
