<template>
    <div class = "app-container">
        <div>
            <h4>{{ $t('profileNotify.title') }}</h4>
        </div>

        <div class="py15">
            <b class="mb5">{{ $t('profileNotify.header1') }}</b>
            <div class="mb5">
                <el-checkbox v-model="checked1"><span class="fontm">{{ $t('profileNotify.notify1') }}</span></el-checkbox>
                <div class="fontsr pl24 mt_6">{{ $t('profileNotify.summ1') }}</div>
            </div>
        </div>
        <div class="py15">
            <b class="mb5">{{ $t('profileNotify.header2') }}</b>
            <div class="mb5">
                <el-checkbox v-model="checked2"><span class="fontm">{{ $t('profileNotify.notify2') }}</span></el-checkbox>
                <div class="fontsr pl24 mt_6">{{ $t('profileNotify.summ2') }}</div>
            </div>
        </div>
        <div class="fontsr">{{ $t('profileNotify.info') }}</div>
        

        
      <div class="filter-container py15">
        <el-button type="success">{{ $t('table.save') }}</el-button>
      </div>
      
  
    </div>
  </template>
  
  <script>
  import { mapGetters } from 'vuex'
  
  import waves from '@/directive/waves' // Waves directive
  import { parseTime } from '@/utils'
  import pagination from 'laravel-vue-pagination'
  var moment = require('moment')

  export default {
    name: 'contractPlan',
    components: { pagination },
    
    data() {
      return {             
        checked1:true,
        checked2:true,

      }
    },
    computed: {
      ...mapGetters([
        'name',
        'userInfo'
      ])
    },
    created() {

    },
    methods: {
        
      
      
    }
  }
  </script>
<style scoped>
.fontsr{
    font-size: smaller;
}
.fontm{
    font-size: medium;
}
.pl24{
    padding-left: 24px;
}
.mt_6{
    margin-top: -6px;
}
.py15{
    padding-top: 15px;
    padding-bottom: 15px;
}
.mb5{
    margin-bottom: 5px;
}

</style>