<template>
  <div class="app-container">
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
      <el-button v-waves type="primary" icon="el-icon-search" @click="getOverviewReport">Generate</el-button>
    </div>
    <el-row :gutter="20" v-loading="listLoading"
            element-loading-text="Loading..."
            element-loading-spinner="el-icon-loading">
      <el-col :span="16" :offset="4">
        <el-card v-for="list in lists" class="box-card">
          <div slot="header" class="clearfix">
            <span>{{ list.Caption }}</span>
            <span style="float: right; padding: 3px 0" type="text">Total</span>
          </div>
<!--          <div v-if="list.Caption == 'Expenses'" class="text item">-->
<!--            <span style="">{{ extra.Caption }}</span>-->
<!--            <span style="float:right;">{{ extra.Amount }}</span>-->
<!--          </div>-->
          <div v-for="child in list.child" :key="child.Caption" class="text item">
            <span style="">{{ child.Caption }}</span>
            <span style="float:right;">{{ child.Amount }}</span>
            <!-- Child -->
            <div v-for="child in child.child" :key="child.Caption" class="text item2" style="margin-left: 20px;">
              <span style="">{{ child.Caption }}</span>
              <span style="float:right;">{{ child.Amount }}</span>

              <!-- Child -->
              <div v-for="child in child.child" :key="child.Caption" class="text item3" style="margin-left: 20px;">
                <span style="">{{ child.Caption }}</span>
                <span style="float:right;">{{ child.Amount }}</span>
              </div>
            </div>
          </div>

          <div class="footer" style="border-top: 1px solid #dddddd;padding-top: 18px;">
            <span>Total {{ list.Caption }}</span>
            <el-button style="float: right; padding: 3px 0" type="text">{{ list.total }}</el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <el-row :gutter="20">
      <el-col :span="16" :offset="4">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>Profit</span>
            <span style="float: right; padding: 3px 0" type="text">Total</span>
          </div>
          <div class="text item">
            <span style="">Total Revenue</span>
            <span style="float:right;">{{ revenue }}</span>
          </div>
          <div class="text item">
            <span style="">Total Expense</span>
            <span style="float:right;">{{ expense }}</span>
          </div>
          <div class="text item">
            <span style="">Total Purchase</span>
            <span style="float:right;">{{ total_buying }}</span>
          </div>
<!--          <div class="text item">-->
<!--            <span style="">Total Profit</span>-->
<!--            <span style="float:right;">{{ profit }}</span>-->
<!--          </div>-->

          <div class="footer" style="border-top: 1px solid #dddddd;padding-top: 18px;">
            <span>Total Profit</span>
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
</style>
