<template>
  <div class = "app-container">
      <div>
          <h4>{{$t('settings_issue.head')}}</h4>
      </div>

      <el-tabs v-model="activeName" @tab-click="handleClickTab">
        <el-tab-pane :label="$t('settings_issue.report')" name="first">
          <div class="py15">
            <b class="mb5 mt8">{{$t('settings_issue.logo')}}</b>
            <div class="mb5">
              <el-upload
                class="upload-demo"
                drag
                action="https://jsonplaceholder.typicode.com/posts/"
                ref="upload_logo"
                :auto-upload="false"
                :on-preview="handlePreview_logo"
                :on-remove="handleRemove_logo"
                >
                <!-- <i class="el-icon-upload"></i> -->
                <div class="el-upload__text">{{$t('settings_issue.drag_drop')}} <br><em>{{$t('settings_issue.file')}}</em><br>{{$t('settings_issue.suport_image')}}</div>
                <div class="el-upload__tip" slot="tip">{{$t('settings_issue.recomend_file_size')}}</div>
              </el-upload>
            </div>
          </div>
          
          <div class="py15">
            <b class="mb5 mt8">{{$t('settings_issue.impression')}}</b>
            <div class="mb5">
              <el-upload
                class="upload-demo"
                drag
                action="https://jsonplaceholder.typicode.com/posts/"
                ref="upload_impression"
                :auto-upload="false"
                :on-preview="handlePreview_impression"
                :on-remove="handleRemove_impression"
                >
                <!-- <i class="el-icon-upload"></i> -->
                <div class="el-upload__text">{{$t('settings_issue.drag_drop')}} <br><em>{{$t('settings_issue.file')}}</em><br>{{$t('settings_issue.suport_image')}}</div>
                <div class="el-upload__tip" slot="tip">{{$t('settings_issue.recomend_file_size')}}</div>
                <div slot="file" slot-scope="{file}">
                  <img
                    class="el-upload-list__item-thumbnail"
                    :src="file.url" alt=""
                  >
                  <span class="el-upload-list__item-actions">
                    <span
                      class="el-upload-list__item-preview"
                      @click="handlePictureCardPreview(file)"
                    >
                      <i class="el-icon-zoom-in"></i>
                    </span>
                    <span
                      v-if="!disabled"
                      class="el-upload-list__item-delete"
                      @click="handleDownload(file)"
                    >
                      <i class="el-icon-download"></i>
                    </span>
                    <span
                      v-if="!disabled"
                      class="el-upload-list__item-delete"
                      @click="handleRemove(file)"
                    >
                      <i class="el-icon-delete"></i>
                    </span>
                  </span>
                </div>
              </el-upload>
            </div>
            
          </div>

          <div class="py15">
            <b class="mb5  mt8">{{$t('settings_issue.fromnumber')}}</b>
            <p class="mb5  mt8"><i class="el-icon-info"></i>{{$t('settings_issue.check_1')}} <a href="rtchubs.dev"><em>{{$t('settings_issue.check_2')}}</em></a> {{$t('settings_issue.check_3')}}</p>
            <div class="mb5">
              <el-input v-model="issue.ymds" :placeholder= "$t('settings_issue.ymdseries_place')" style="max-width: 560px;"></el-input>              
            </div>
            <div class="mb5">
              <el-input v-model="issue.code" :placeholder= "$t('settings_issue.fromid_place')" style="max-width: 560px;"></el-input>
            </div>            
          </div>

          <div class="py15">
            <b class="mb5  mt8">{{$t('settings_issue.payee')}}</b>
            <div class="mb5">
              <el-input v-model="issue.payee" type="textarea" :rows="4" placeholder= "" style="max-width: 560px;"></el-input>              
            </div>           
          </div>
          <div class="py15">
            <b class="mb5  mt8">{{$t('settings_issue.exam')}}</b>
            <div class="mb5">
              <el-input v-model="issue.requisition" type="textarea" :rows="4" placeholder= "" style="max-width: 560px;"></el-input>              
            </div>           
          </div>
          <div class="py15">
            <b class="mb5  mt8">{{$t('settings_issue.Qremark')}}</b>
            <div class="mb5">
              <el-input v-model="issue.quotation_remarks" type="textarea" :rows="4" placeholder= "" style="max-width: 560px;"></el-input>              
            </div>           
          </div>
          <div class="py15">
            <b class="mb5  mt8">{{$t('settings_issue.Premark')}}</b>
            <div class="mb5">
              <el-input v-model="issue.purchase_order" type="textarea" :rows="4" placeholder= "" style="max-width: 560px;"></el-input>              
            </div>           
          </div>
          <div class="py15">
            <b class="mb5  mt8">{{$t('settings_issue.Dremark')}}</b>
            <div class="mb5">
              <el-input v-model="issue.statement" type="textarea" :rows="4" placeholder= "" style="max-width: 560px;"></el-input>              
            </div>           
          </div>
          <div class="py15">
            <b class="mb5  mt8">{{$t('settings_issue.note')}}</b>
            <div class="mb5">
              <el-input v-model="issue.receipt" type="textarea" :rows="4" placeholder= "" style="max-width: 560px;"></el-input>              
            </div>           
          </div>
          
          <div class="py15">
              <b class="mb5 mt8">{{$t('settings_issue.logo_set')}}</b>
              <div class="mb5">
                <el-radio-group v-model="issue.logo_setting">
                  <el-radio label="express">{{$t('settings_issue.express')}}</el-radio>
                  <el-radio label="Non-representation">{{$t('settings_issue.noexpress')}}</el-radio>
                </el-radio-group>
              </div>
              <span style="font-size: smaller;">{{$t('settings_issue.logo_help')}}</span>
          </div>

          <div class="py15">
            <b class="mb5  mt8">{{$t('settings_issue.email_subject')}}</b>
            <p class="mb5  mt8"><i class="el-icon-info"></i>{{$t('settings_issue.check_1')}} <a href="rtchubs.dev"><em>{{$t('settings_issue.check_2')}}</em></a> {{$t('settings_issue.check_3')}}</p>
            <div class="mb5">
              <el-input v-model="issue.report_guide" :placeholder= "$t('settings_issue.reprot_guide')" style="max-width: 560px;"></el-input>              
            </div>
            <div class="mb5">
              <el-input type="textarea" rows="10" v-model="issue.code" :placeholder= "$t('settings_issue.reprot_guide_place')" style="max-width: 560px;"></el-input>
            </div>            
          </div>

        </el-tab-pane>
        <el-tab-pane :label="$t('settings_issue.item')" name="second">
          <setting-item/>
        </el-tab-pane>
        
        <el-tab-pane :label="$t('settings_issue.taxation')" name="third">
          <h1>taxation section</h1>
        </el-tab-pane>
        <el-tab-pane :label="$t('settings_issue.rec_amount')" name="forth">
          <h1>amount section</h1>
        </el-tab-pane>
      </el-tabs>

      


      

      
    <div class="filter-container py15">
      <el-button class="background_color_button" style=" color: white;" >{{ $t('table.save') }}</el-button>
    </div>
    

  </div>
</template>

<script>
import { mapGetters } from 'vuex'

import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'

import CreateReceipt from '../components/CreateReceipt.vue'
// import ReceiptNew from '../invoy_issue/receiptNew.vue'
import SettingItem from './settingItem.vue'

var moment = require('moment')

export default {
  name: 'contractPlan',
  components: { pagination, CreateReceipt, SettingItem },
  
  data() {
    return {    
      activeName:'first',
      issue:{logo_setting:'express'},
      radio_business_form:"1",//1 = corporation, 2= sole
      user:{
        representative:""
      },
      months:[
        {label:'January', value:1},
        {label:'February', value:2},
        {label:'March', value:3},
        {label:'April', value:4},
        {label:'May', value:5},
        {label:'June', value:6},
        {label:'July', value:7},
        {label:'August', value:8},
        {label:'September', value:9},
        {label:'October', value:10},
        {label:'November', value:11},
        {label:'December', value:12},
      ],
      checked1:true,
      checked2:true,
      showaddproductdialog:false,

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
    handlePreview_logo(){},
    handleRemove_logo(){},  
    handlePreview_impression(){},
    handleRemove_impression(){},

    

    
   
    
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
.mr40{
margin-right: 40px;
}
.floatleft{
float:left;
}
.mt8{
margin-top: 8px;
}

.el-upload-dragger{
  padding-top: 50px;
  padding-bottom: 50px;
}
</style>