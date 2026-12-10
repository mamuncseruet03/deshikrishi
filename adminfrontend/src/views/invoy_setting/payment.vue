<template>
    <div class = "app-container">
        <div>
            <h4>{{$t('set_payment.head')}}</h4>
        </div>

        <el-tabs v-model="activeName" @tab-click="handleClickTab">
          <!-- <el-tab-pane :label="$t('set_payment.panel_info')" name="first">
            <span style="font-size: smaller;">{{$t('set_payment.helptext')}}</span>

            <div class="cardbox" >
              <div class="cardheaderbox"><b class="mb5 mt8">{{$t('set_payment.info_payment')}}</b></div>
              <div class="cardbodybox">
                <div class="cardleftbox">
                  <span>{{$t('set_payment.notreg')}}</span>
                </div>
                
              </div>
            </div>

            <div class="cardbox" >
              <div class="cardheaderbox"><b class="mb5 mt8">{{$t('set_payment.info_plan')}}</b></div>
              <div class="cardbodybox">
                <div class="cardleftbox">
                  <span>{{$t('set_payment.notreg')}}</span>
                </div>
                
              </div>
            </div>

          </el-tab-pane> -->
          
          <el-tab-pane :label="$t('set_payment.panel_info')" name="first">
            <span style="font-size: smaller;">{{$t('set_payment.helptext')}}</span>

            <div class="cardbox" >
              <div class="cardheaderbox"><b class="mb5 mt8">{{$t('set_payment.info_payment')}}</b></div>
              <div class="cardbodybox">
                <div class="cardleftbox">
                  <span>{{$t('set_payment.notreg')}}</span>
                </div>
                <div class="cardrightbox">
                  <el-button class="background_color_button">{{$t('set_payment.button_reg')}}</el-button>
                </div>
              </div>
            </div>

            <div class="cardbox" >
              <div class="cardheaderbox"><b class="mb5 mt8">{{$t('set_payment.info_plan')}}</b></div>
              <div class="cardbodybox">
                <div class="cardleftbox">
                  <span>{{$t('set_payment.notreg')}}</span>
                </div>
                <div class="cardrightbox">
                  <el-button class="background_color_button">{{$t('set_payment.button_plan')}}</el-button>
                </div>
              </div>
            </div>

          </el-tab-pane>
          
          <el-tab-pane :label="$t('set_payment.panel_name')" name="second">
          </el-tab-pane>
          <el-tab-pane :label="$t('set_payment.panel_source')" name="third">
          </el-tab-pane>
        </el-tabs>
      
  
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