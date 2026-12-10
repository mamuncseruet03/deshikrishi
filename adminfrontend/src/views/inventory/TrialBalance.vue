<template>
  <div class="app-container">
    <h1 class="contents-header__title">{{ $t('inventoryTrialBalance.header_title') }}</h1>
    <p class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('inventoryTrialBalance.header_tag') }}</p>
    <div class="filter-container">
      <el-date-picker
        v-model="temp.fromDate"
        type="date"
        value-format="yyyy-MM-dd"
        placeholder="From Date">
      </el-date-picker>
    <el-date-picker
        v-model="temp.toDate"
        type="date"
        aria-required="true"
        value-format="yyyy-MM-dd"
        placeholder="To Date">
      </el-date-picker>
      <el-button v-waves style=" background-color: #00b12c; color: white;" icon="el-icon-search" @click="getOverviewReport">{{ $t('inventoryTrialBalance.generate') }}</el-button>
    </div>
    <el-row v-loading="listLoading" :gutter="20" element-loading-text="Loading..." element-loading-spinner="el-icon-loading">
      <el-col :span="16" :offset="4">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>{{ $t('inventoryTrialBalance.expenses') }}</span>
            <span style="float: right; padding: 3px 0" type="text">{{ $t('inventoryTrialBalance.total') }}</span>
          </div>
          <div v-for="(expense, index) in report.expense" :key="index" class="text item">
            <span style="">{{ expense.nominal_account.nominal_record.Caption }}</span>
            <span style="float:right;">{{ expense.sum ? expense.sum.toLocaleString():0 }}</span>
          </div>

          <div class="footer" style="border-top: 1px solid #dddddd;padding-top: 18px;">
            <span>{{ $t('inventoryTrialBalance.total_expenses') }}</span>
            <el-button style="float: right; padding: 3px 0" type="text">{{ Sum(report.expense).toLocaleString() }}</el-button>
          </div>
        </el-card>
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>{{ $t('inventoryTrialBalance.revenue') }}</span>
            <span style="float: right; padding: 3px 0" type="text">{{ $t('inventoryTrialBalance.total_revenue') }}</span>
          </div>
          <div v-for="(revenue, index) in report.revenue" :key="index" class="text item">
            <span style="">{{ revenue.nominal_account.nominal_record.Caption }}</span>
            <span style="float:right;">{{ revenue.sum ? revenue.sum.toLocaleString(): 0 }}</span>
          </div>

          <div class="footer" style="border-top: 1px solid #dddddd;padding-top: 18px;">
            <span>{{ $t('inventoryTrialBalance.total_revenue') }}</span>
            <el-button style="float: right; padding: 3px 0" type="text">{{ Sum(report.revenue).toLocaleString() }}</el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <el-row :gutter="20">
      <el-col :span="16" :offset="4">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>{{ $t('inventoryTrialBalance.profit') }}</span>
            <span style="float: right; padding: 3px 0" type="text">{{ $t('inventoryTrialBalance.total') }}</span>
          </div>
          <div class="text item">
            <span style="">{{ $t('inventoryTrialBalance.profit_total_revenue') }}</span>
            <span style="float:right;">{{ revenue.toLocaleString() }}</span>
          </div>
          <div class="text item">
            <span style="">{{ $t('inventoryTrialBalance.profit_total_expense') }}</span>
            <span style="float:right;">{{ expense.toLocaleString() }}</span>
          </div>
          <div class="text item">
            <span style="">{{ $t('inventoryTrialBalance.profit_total_purchase') }}</span>
            <span style="float:right;">{{ purchase.toLocaleString() }}</span>
          </div>
<!--          <div class="text item">-->
<!--            <span style="">Total Profit</span>-->
<!--            <span style="float:right;">{{ profit }}</span>-->
<!--          </div>-->

          <div class="footer" style="border-top: 1px solid #dddddd;padding-top: 18px;">
            <span>{{ $t('inventoryTrialBalance.total_profit') }}</span>
            <el-button style="float: right; padding: 3px 0" type="text">{{ profit }}</el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { overviewReport } from '@/api/accounting'
import waves from '@/directive/waves' // Waves directive
var moment = require('moment')
export default {
  name: 'Employee',
  directives: { waves },
  filters: {
    statusFilter(status) {
      const statusMap = {
        published: 'success',
        draft: 'info',
        deleted: 'danger'
      }
      return statusMap[status]
    }
  },
  data() {
    return {
      temp: {
        fromDate: moment().format('YYYY-MM-DD'),
        toDate: moment().format('YYYY-MM-DD')
      },
      lists: [],
      extra: {},
      listLoading: false,
      total_buying: 0,
      profit: 0,
      revenue: 0,
      expense: 0,
      purchase: 0,
      report: {
        expense: [
          {
            nominal_account: {
              nominal_record: {}
            }
          }
        ],
        revenue: [
          {
            nominal_account: {
              nominal_record: {}
            }
          }
        ]
      },
      rules: {
        type: [{ required: true, message: 'type is required', trigger: 'change' }],
        timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }],
        title: [{ required: true, message: 'title is required', trigger: 'blur' }]
      }
    }
  },
  created() {
  },
  methods: {
    getOverviewReport() {
      this.listLoading = true
      overviewReport(this.temp).then(response => {
        this.report.expense = response.data.data.report.expense
        this.report.revenue = response.data.data.report.revenue
        this.revenue = this.Sum(this.report.revenue)
        this.expense = this.Sum(this.report.expense)
        this.purchase = this.PurchaseSum(this.report.revenue)
        // const totalExpense = parseFloat(this.expense) + parseFloat(this.purchase)
        const totalExpense = parseFloat(this.expense)
        this.profit = parseFloat(this.revenue - totalExpense).toLocaleString()
        this.listLoading = false
      })
    },
    getOverviewReport2() {
      this.listLoading = true
      const vm = this
      vm.profit = 0
      vm.revenue = 0
      vm.expense = 0
      vm.total_buying = 0
      overviewReport(this.temp).then(response => {
        this.lists = response.data.data.map(function(list) {
          if (list.NominalAccount.id == '33') {
            // list.child.push(response.data.extra)
            list.total = parseFloat(list.total)
            vm.expense = list.total
          }

          vm.revenue = list.total
          if (isNaN(list.totalBuying)) {
            list.totalBuying = 0
          }
          const TotalExpense = parseFloat(vm.expense) + parseFloat(list.totalBuying)
          const profit = parseFloat(vm.revenue - TotalExpense).toFixed(2)
          vm.profit = parseFloat(profit).toLocaleString()
          vm.total_buying = parseFloat(list.totalBuying).toLocaleString()
          list.total = parseFloat(list.total).toLocaleString()
          return list
        })
        this.listLoading = false
      })
    },
    getOverviewReport1() {
      this.listLoading = true
      const vm = this
      vm.profit = 0
      overviewReport(this.temp).then(response => {
        let expense = null
        let revenue = null
        this.lists = response.data.data.map(function(list) {
          if (list.NominalAccount == '33') {
            // list.child.push(response.data.extra)
            list.total = parseFloat(list.total).toLocaleString()
            expense = list.total
          }

          revenue = list.total
          const profit = parseFloat(revenue - expense).toFixed(2)
          vm.profit = parseFloat(profit).toLocaleString()
          vm.total_buying = parseFloat(list.totalBuying).toLocaleString()
          list.total = parseFloat(list.total).toLocaleString()
          return list
        })
        this.listLoading = false
      })
    },
    /**
     * @return {number}
     */
    Sum(items) {
      let sum = 0
      items.map(function(item) {
        sum += item.sum
      })
      return isNaN(sum) ? 0 : parseFloat(sum)
    },
    /**
     * @return {number}
     */
    PurchaseSum(items) {
      let sum = 0
      items.map(function(item) {
        sum += item.buying_total_sum
      })
      return isNaN(sum) ? 0 : parseFloat(sum)
    }
  }
}
</script>
<style>
  .salesReport{
    background: #fcfdd6;
    padding: 15px 30px;
    border-radius: 5px;
    display: flex;
    height: 80px;
    justify-content: space-between;
  }
  .salesReport svg {
    width: 51px;
    height: 51px;
  }
  .salesReport .el-progress__text{
    font-size: 12px !important;
  }
  .salesReport .el-progress--circle .el-progress__text {
    top: 50%;
    left: -27%;
  }
  .text {
    font-size: 14px;
  }

  .item {
    margin-bottom: 18px;
  }
  .item2,.item3 {
    margin-bottom: 18px;
    margin-top: 10px;
  }

  .clearfix:before,
  .clearfix:after {
    display: table;
    content: "";
  }
  .clearfix:after {
    clear: both
  }

  .box-card {
    width: 100%;
    margin-bottom: 40px;
  }
  .contents-header__title {
    color: #000;
    font-size: 20px;
    font-weight: 700;
    line-height: 1;
}
.contents-header__text {
    color: #686868;
    font-size: 14px;
    
}
</style>
<!-- <style scoped>
.wrapper-TrialBalance{
    padding: 30px 30px 30px 30px;
    background-color: #fff;
    border-radius: 15px;
    box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
    transition: all .3s cubic-bezier(0,0,.5,1);

}
.wrapper-TrialBalance:hover{
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01,1.01,1.01);
}
</style> -->
