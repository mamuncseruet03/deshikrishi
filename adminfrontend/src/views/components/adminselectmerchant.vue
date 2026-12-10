<template>
  <!-- <el-select v-if = "showselect" :disabled = "disableselect"  filterable  v-model='selectedmerchant_id' @change="onhangemerchant" > -->
    <!-- <el-select v-if = "showselect"  filterable  v-model='selectedmerchant_id' @change="onhangemerchant" > -->
      <!-- <el-select v-if = "showselect"  filterable  v-model='selectedmerchant_id' @change="onhangemerchant" >
      <el-option
      v-for="item in merchantslist"
      :key="item.id"
      :label="item.name + ' - ' + item.shopping_mall.name + ' ' + getlevel(item.shopping_mall.levels, item.shopping_mall_level_id)"
      :value="item.id">
      <span>{{item.name}} - {{item.shopping_mall.name}}  {{getlevel(item.shopping_mall.levels, item.shopping_mall_level_id)}}</span>
    </el-option>
  </el-select> -->
<div>

  <el-select v-if = "showselect"  filterable  v-model='selectedmerchant_id' @change="onhangemerchant" >
      <el-option
      v-for="item in merchantslist"
      :key="item.id"
      :label="item.name"
      :value="item.id">
      <span>{{item.name}}</span>
    </el-option>
  </el-select>

</div>

 

  

  
</template>
<script>

import { getMerchants } from '@/api/sales'

export default {
  name: 'adminselectmerhant',
  components: { },
  props: {
    working:{
      type: Boolean,
      default: true
    },
    // getByChild:Function,
    
  },

  data() {
    return {
      selectedmerchant_id:null,
      disableselect:true,
      showselect:true,
      merchantslist:[],

      // merchantNameGet:'Merchant name',

    }
  },
   watch: {
    working(n, o) {
      this.disableselect = n
    }
  },
  created() {
    
  },
  mounted(){
    this.getMerchant()
    this.$emit('change', {})
    // this.getByChild(merchantNameGet)
  },
  methods: {

    getMerchant() {
      this.merchantslist=[]
      getMerchants("all=yes&type=shop").then(response => {
        this.showselect = false
        this.disableselect = false
        this.merchantslist = response.data.data
        // this.selectedmerchant_id = response.data.data
        console.log('this.merchantslist------>',this.merchantslist)
        this.showselect = true
      })
    },
    getlevel(levels, id){
      var level = null
      if(levels && id)
        for(var k in levels)
          if(levels[k].id==id)
             level='[Level: '+levels[k].name+']'
      return level       
    },

  

    



    onhangemerchant(id){
      var merchant = null
      for(var k in this.merchantslist){
          if(this.merchantslist[k].id == this.selectedmerchant_id){
            merchant = {...this.merchantslist[k]}
            break
          }
        }
      this.$emit('change', {...merchant})
    }    
  }
}
</script>
<style>


</style>

