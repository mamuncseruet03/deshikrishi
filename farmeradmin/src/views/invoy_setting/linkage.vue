<template>
  <div class = "app-container">
    <div>
      <h4>External service linkage</h4>
    </div>

    <div class="cardbox" >
      <div class="cardheaderbox"><b class="mb5 mt8">Moneytree LINK</b></div>
      <div class="cardbodybox">
        <div class="cardleftbox">
          <span>Get account information from internet banking through Moneytree LINK.</span>
        </div>  
        <div class="cardrightbox">
          <el-button type="success" plain>work together</el-button>
        </div>
      </div>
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
      activeName:'first',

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
      
    handleClickTab(){},
    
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
.cardbox{
    border: 1px solid #e5e5e5;
    border-radius: 4px;
    padding-bottom: 40px;
    padding-top: 30px;
    padding-left: 4px;
    padding-right: 4px;
}
.cardleftbox{
float:left;
}
.cardrightbox{
float:right;

}
.cardheaderbox{
padding-top: 15px;
padding-bottom: 15px;
}
.cardbodybox{
padding-top:30px;
padding-bottom: 40px;
}
</style>