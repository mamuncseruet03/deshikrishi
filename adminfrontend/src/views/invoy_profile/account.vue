<template>
    <div class = "app-container">
        <div>
            <h3>{{ $t('profileAccount.title') }}</h3>
        </div>
        <el-tabs v-model="activeName" @tab-click="handleClickTab">
            <el-tab-pane :label="$t('profileAccount.basicInfo')" name="first">
                <el-form ref="ref_form_basic" :rules="rules_basic" :model="temp_basic" label-position="top" label-width="150px" style="width: 400px; margin-left:50px;">
                    <el-form-item :label="$t('profileAccount.user')" prop="user_name">
                        <el-input type='success' v-model="temp_basic.user_name" :placeholder="$t('profileAccount.ref')"/>
                    </el-form-item> 
                    <el-button type="success">{{ $t('table.save') }}</el-button>                   
                </el-form>
                
            </el-tab-pane>
            <el-tab-pane :label="$t('profileAccount.mail')" name="second">
                {{ $t('profileAccount.mail') }}
            </el-tab-pane>
            <el-tab-pane :label="$t('profileAccount.pass')" name="third">
                {{ $t('profileAccount.pass') }}
            </el-tab-pane>
            <el-tab-pane :label="$t('profileAccount.withdrawal')" name="fourth">
                <!-- {{ $t('profileAccount.withdrawal') }} -->
                <el-button @click="centerDialogVisible = true" style=" background-color: red; color: white;">{{ $t('profileAccount.withdrawal') }}</el-button>
                <el-dialog
  :title="$t('logoutSection.title')"
  :visible.sync="centerDialogVisible"
  width="30%"
  center>
  <span>{{ $t('logoutSection.message') }}</span>
  <span slot="footer" class="dialog-footer">
    <el-button @click="centerDialogVisible = false">{{ $t('logoutSection.Cancel') }}</el-button>
    <el-button style=" background-color: red; color: white;" @click="logout">{{ $t('logoutSection.Log_out') }}</el-button>
  </span>
</el-dialog>
            </el-tab-pane>
        </el-tabs>
      <div class="filter-container">
        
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
        centerDialogVisible: false,           
        activeName: 'first',
        rules_basic: {},
        temp_basic:{},
        rules_mail: {},
        temp_mail:{},
        rules_psd: {},
        temp_psd:{},
        rules_with: {},
        temp_with:{},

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
    mounted(){
        // this.logout()
        // this.centerDialogVisible = true;
    },
    methods: {
        logout() {
      this.$store.dispatch('LogOut').then(() => {
        location.reload()// In order to re-instantiate the vue-router object to avoid bugs
      })
    },

        handleClickTab(tab, event){
            console.log('present tab:',tab,' & Event =',event);
        },
        upgradeplan(){
            if(this.present_status.plan == 'free'){
                this.present_status.plan = 'standard'
                this.present_status.pay_hz=this.payment_schedule
                this.present_status.pay_date = moment().format('YYYY-MM-DD')
                this.present_status.pay_amount=this.getpriceschedule('price')
            }
            else if(this.present_status.pay_hz != this.payment_schedule){
                this.present_status.pay_hz=this.payment_schedule
                this.present_status.pay_date = moment().format('YYYY-MM-DD')
                this.present_status.pay_amount=this.getpriceschedule('price')
            }
            this.tableData[0].payment_date= this.present_status.pay_date
            this.tableData[0].next_payment_amount= this.present_status.pay_amount
            console.log(this.tableData, this.present_status)
        },
        getpriceschedule(type){
            var price = this.payment_schedule=='monthly'?800:8000
            var text = this.payment_schedule=='monthly'?'month':'year'
            if(type == 'schedule'){
                return text
            }
            if(type == 'price'){
                return price
            }
            return false
        }
      
      
    }
  }
  </script>
<style scoped>
.item_pay .el-badge__content{
    margin-bottom: 5px;
}
.red{color:red;}
.green{color:green;}
</style>