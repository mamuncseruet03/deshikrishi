<template>
    <div class = "app-container">
        <div>
            <h3>{{ $t('profileHistory.title') }}</h3>
        </div>
        <el-tabs v-model="activeName" @tab-click="handleClickTab">
            <el-tab-pane :label="$t('profileHistory.plan')" name="first">
                {{ $t('profileHistory.noHistory') }}
            </el-tab-pane>
            <el-tab-pane :label="$t('profileHistory.agency')" name="second">
                {{ $t('profileHistory.noHistory') }}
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
        show_page:'main',
        activeName: 'first',
        present_status:{
            plan:'free',
            pay_hz: '',
            pay_date:'',
            pay_amount:''
        },
        tableData:[
            {payment_date:'-',next_payment_amount:0, credit_card:'-'}
        ],
        payment_schedule:'yearly',
        planTable:[
        {header:true},
        {title:'Unlimited Invoicing', free:'unlimited', standard:'unlimited'},
        {title:'Unlimited Invoice Auto-Create', free:'unlimited', standard:'unlimited'},
        {title:'Unlimited Other forms(Quotation / Order / Delivery / Receipt)', free:'unlimited', standard:'unlimited'},
        {title:'Account CSV registration', free:'circle', standard:'circle'},
        {title:'Automatic account linkage ', free:'cross', standard:'circle'},
        {title:'Cash flow table', free:'cross', standard:'circle'},
        {title:'Unlimited Receipt application', free:'unlimited', standard:'unlimited'},
        {title:'Unlimited number of members', free:'unlimited', standard:'unlimited'},
        {title:'Unlimited member invitation', free:'unlimited', standard:'unlimited'},
        {title:'Privilege management', free:'circle', standard:'circle'},
        ],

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