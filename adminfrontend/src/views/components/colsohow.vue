<template>
  <div class="colsohow">
    <el-row :gutter="10">
      <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12"> 
        {{left}}
      </el-col>
      <el-col :xs="24"  :sm="12" :md="12" :lg="12" :xl="12"> 
        {{right}}
      </el-col>
    </el-row>
  </div>
</template>
<script>

export default {
  name: 'colsohow',
  components: { },
  props: {
    left: {
      type: String,
      default: ">"
    },
    right: {
      type: String,
      default: "."
    },
    
  },
  
}
</script>
<style>

</style>
