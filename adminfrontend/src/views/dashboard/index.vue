<template>
  <div class="dashboard-container">
    
    <!-- <component :is="currentRole"/> -->
    <!-- <dashboardIndex/> -->
    <dashboardIndex2 />
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import adminDashboard from './admin'
import editorDashboard from './editor'
import dashboardIndex from './dashboardIndex.vue'
import dashboardIndex2 from './dashboardIndex2.vue'

export default {
  name: 'Dashboard',
  components: { adminDashboard, editorDashboard, dashboardIndex, dashboardIndex2 },
  data() {
    return {
      currentRole: 'adminDashboard'
    }
  },
  computed: {
    ...mapGetters([
      'roles'
    ])
  },
  created() {
    if (!this.roles.includes('super_admin')) {
      this.currentRole = 'editorDashboard'
    }
  }
}
</script>
