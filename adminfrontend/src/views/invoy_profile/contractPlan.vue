<template>
    <div class = "app-container">
      <template v-if="show_page=='main'" >
        <div class="headder"><h2>{{$t('profilePlan.title')}}</h2></div>
        <div class="container" style="margin-top: 15px;">
            <span>{{$t('profilePlan.tag')}}</span>
            <el-card class="box-card">
                <div slot="header" class="clearfix">
                    <div style="width: 100%;padding-top: 10px;padding-bottom: 10px;background-color: background-color: #e7e7e75c;">{{$t('profilePlan.contractPlan')}}</div>
                    <div style="float:left;display: inline-flex;"><h3>{{present_status.plan=='free'?$t('profilePlan.freePlan'):$t('profilePlan.standardPlan')}} </h3> ({{present_status.plan=='free'?$t('profilePlan.free'):payment_schedule=='monthly'?$t('profilePlan.monthly'):$t('profilePlan.yearly')}})</div>
                    <el-button @click="show_page = 'plan'" style="float: right;" type="success" plain>{{$t('profilePlan.planChange')}}</el-button>
                </div>
                <div class="text item" style="width:100%;">
                   <span>{{$t('profilePlan.periodCovered')}}</span>
                   <el-table
                        :data="tableData"
                        style="width: 100%"
                        max-height="250">
                        <el-table-column
                            prop="payment_date"
                            :label="$t('profilePlan.nextDate')"
                            >
                        </el-table-column>
                        <el-table-column
                            prop="next_payment_amount"
                            :label="$t('profilePlan.nextScheduled')"
                            >
                        </el-table-column>
                        <el-table-column
                            prop="credit_card"
                            :label="$t('profilePlan.creditCard')"
                            >
                        </el-table-column>
                   </el-table>
                </div>
            </el-card>
        </div>
        
      </template>
      <template v-if="show_page=='plan'" >
        <div>
        <el-button @click="show_page='main'" type="text" icon="el-icon-arrow-left" style="margin-right: 5px;"></el-button>{{$t('profilePlan.ratePlan')}}
        <div style="margin-top: 15px;margin-bottom: 5px;width:100%;margin-left: 150px;">
            <el-button style="margin-left: -50px;display: block;margin-bottom: 2px;" type="success" :disabled="payment_schedule=='monthly'">{{$t('profilePlan.discount')}}</el-button>
            <el-radio-group v-model="payment_schedule">
                <el-radio-button label="yearly">{{$t('profilePlan.yearly')}}</el-radio-button>
                <el-radio-button label="monthly">{{$t('profilePlan.monthly')}}</el-radio-button>
            </el-radio-group>
        </div>
        
        <!-- <el-table
            :data="planTable"
            style="width: 100%">
            <el-table-column  prop="title" min-width="130px" Label="Description">
                <template slot="header" >
                    <h3>Membership perks</h3>
                </template>
            </el-table-column>
            <el-table-column  width="130px" Label="Standard">
                <template slot="header" >
                    <h3>Standard plan</h3>
                    <span>For those who want to streamline billing and deposit/withdrawal management</span>
                    <div style="display:inline-flex"><h2>{{ getpriceschedule('price') }}</h2>yen/{{ getpriceschedule('schedule') }} (tax included)</div>
                </template>
                <template slot-scope="scope">
                    <i  :class="scope.row.standard=='cross'?'el-icon-circle-close red':'el-icon-circle-check green'"></i>
                </template>
            </el-table-column>
            <el-table-column width="130px" Label="Free">
                <template slot="header" >
                    <h3>Free plan</h3>
                    <span>First of all, for those who start billing management alone</span>
                    <div style="display:inline-flex"><h2>0</h2>yen forever</div>
                </template>
                <template slot-scope="scope" >
                    <i  :class="scope.row.free=='cross'?'el-icon-circle-close red':'el-icon-circle-check green'"></i>
                </template>
            </el-table-column>
        </el-table> -->
        <el-table
            :data="planTable"
            style="width: 100%">
            <el-table-column  prop="title" min-width="130px" Label="Description">
                <template slot-scope="scope">
                    <div v-if = "scope.row.header">
                        <h3>{{$t('profilePlan.benifits')}}</h3>
                    </div>
                    <span v-else>{{scope.row.title}}</span>
                </template>
            </el-table-column>
            <el-table-column  width="210px" Label="Standard">
                <template slot-scope="scope">
                    <div v-if = "scope.row.header">
                        <h3>{{$t('profilePlan.standardPlan')}}</h3>
                        <span>{{$t('profilePlan.standardDetails')}}</span>
                        <div ><span style="font-size: large;font-weight: 600;">{{ getpriceschedule('price') }}</span> {{ payment_schedule=='monthly'?$t('profilePlan.ypMonth'):$t('profilePlan.ypYear') }} ({{$t('profilePlan.taxIncl')}})</div>
                        <el-button @click="upgradeplan()" v-if="present_status.plan == 'free'" type="success">{{$t('profilePlan.upgrade')}}</el-button>
                        <el-button @click="upgradeplan()" v-else-if="present_status.pay_hz != payment_schedule" type="success">{{$t('profilePlan.change')}}</el-button>                        
                    </div>
                    <i  v-else :class="scope.row.standard=='cross'?'el-icon-circle-close red':'el-icon-circle-check green'"></i>
                </template>
            </el-table-column>
            <el-table-column width="150px" Label="Free">
                <template slot-scope="scope" >
                    <div v-if = "scope.row.header">
                        <h3>{{$t('profilePlan.freePlan')}}</h3>
                        <span>{{$t('profilePlan.freeDetails')}}</span>
                        <div style="display:inline-flex"><h2>0</h2>{{$t('profilePlan.zeroCost')}}</div>
                    </div>
                    <i v-else :class="scope.row.free=='cross'?'el-icon-circle-close red':'el-icon-circle-check green'"></i>
                </template>
            </el-table-column>
        </el-table>
        </div>
      </template>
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