<template>
    <div class = "app-container">
        
  
    </div>
  </template>
  
  <script>
  import { mapGetters } from 'vuex'
  
  export default {
    name: 'contractPlan',
    components: { pagination },
    
    data() {
      return {             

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