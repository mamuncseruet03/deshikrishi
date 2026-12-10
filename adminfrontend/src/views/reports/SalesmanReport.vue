<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-model="temp.employee_id" filterable placeholder="Select Employee" @change="employeeListChanged(temp)">
        <el-option
          v-for="item in employeeList"
          :key="item.id"
          :label="item.display_name"
          :value="item.id"/>
      </el-select>
      <el-date-picker
        v-model="temp.fromDate"
        type="date"
        value-format="yyyy-MM-dd"
        placeholder="From Date"/>
      <el-date-picker
        v-model="temp.toDate"
        type="date"
        aria-required="true"
        value-format="yyyy-MM-dd"
        placeholder="To Date"/>
      <el-button v-waves type="primary" icon="el-icon-search" @click="generateReport">Generate</el-button>
      <el-button v-waves v-print="'#printTable'" type="primary" icon="el-icon-tickets" style="float: right; margin-bottom: 10px;">Print</el-button>
    </div>

    <div id="printTable" class="container-fluid">
      <div v-if="list && employee_name" class="salesName">
        <h3>Name: {{ employee_name }}</h3>
      </div>
      <div v-for="(month, index) in list" :key="index" class="table-responsive-sm">
        <div class="salesReport">
          <h6 style="">{{ index }} - Target: {{ targets[index]? formatNumberWithComma(targets[index][0].target):'0' }}, Sale: {{ formatNumberWithComma(summary[index].total) }}</h6>

          <div style="display: flex;justify-content: space-around;">
            <el-progress :stroke-width="15" :percentage="completedPercentage[index]" :format="format" type="circle"/>
            <span style="display: flex;align-items: center">FullFilled</span>
          </div>
        </div>

        <table class="table table-striped custom">
          <thead>
            <tr>
              <th class="center">SL</th>
              <th>Date</th>
              <th>Customer</th>
              <th >Order Id</th>
              <th >Target Price</th>
              <th >Discount</th>
              <th >Total</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in month" :key="item.id">
              <td>{{ ++index }}</td>
              <td>{{ item.date }}</td>
              <td>{{ item.customer.name }}</td>
              <td>{{ item.OurReference }}</td>
              <td>{{ item.cart_total }}</td>
              <td>{{ item.discount_amount }}</td>
              <td>{{ item.grand_total }}</td>
            </tr>
            <tr>
              <th>Total</th>
              <th/>
              <th/>
              <th/>
              <th>{{ summary[index].cart_total }}</th>
              <th>{{ summary[index].discount }}</th>
              <th>{{ summary[index].total }}</th>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
// import { allEmployees, getEmployeeAllTarget, getAllSalesMan } from '@/api/hr'
import { generateReport } from '@/api/sales'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import CountTo from 'vue-count-to'
import jsPDF from 'jspdf'

export default {
  name: 'Employee',
  components: { Pagination, CountTo },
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
        fromDate: '',
        toDate: '',
        employee_id: null
      },
      summary: [{
        cart_total: 0,
        discount: 0,
        total: 0
      }],
      completedPercentage: [],
      targets: [{}],
      list: [],
      employeeList: null,
      dialogFormVisible: false,
      rules: {
        type: [{ required: true, message: 'type is required', trigger: 'change' }],
        timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }],
        title: [{ required: true, message: 'title is required', trigger: 'blur' }]
      },
      downloadLoading: false,
      employee_name: null
    }
  },
  created() {
    // this.getEmployees()
  },
  methods: {
    // getEmployees() {
    //   this.listLoading = true
    //   allEmployees().then(response => {
    //     this.employeeList = response.data.data
    //     setTimeout(() => {
    //       this.listLoading = false
    //     }, 1.5 * 1000)
    //   })
    // },
    formatNumberWithComma(number) {
      return number.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')
    },
    format(percentage) {
      console.log('text')
      if (percentage >= 0) {
        return 'FullFilled'
      }
    },
    getEmployeeTarget(employee_id) {
      this.listLoading = true
      getEmployeeAllTarget(employee_id).then(response => {
        this.targets = response.data.data.targets
        // console.log('get target', Object.entries(this.targets).length)
        const keys = Object.keys(this.summary)
        keys.forEach(key => {
          // console.log('get target', this.targets[key].length)
          this.salesPercentage(key)
        })
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    generateReport() {
      // this.completedPercentage = ''
      this.listLoading = true
      generateReport(this.temp).then(response => {
        this.list = response.data.data.reports
        this.summary = response.data.data.summary
        this.getEmployeeTarget(this.temp.employee_id)
        // this.completedPercentage = this.salesPercentage(this.targets[this.temp.employee_id][0].target, this.summary[this.temp.employee_id].total)
        // this.calculateSummary()
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    salesPercentage(id) {
      var totalValue
      console.log(id)
      var target = this.targets[id] ? this.targets[id][0].target : 0
      console.log('target', target)
      // var partialValue = this.targets[id][0].target
      // console.log(target)
      // console.log('target', this.target)
      // console.log('summary', this.summary)
      const summaryKey = Object.keys(this.summary)
      summaryKey.forEach(key => {
        if (key === id) {
          if (target === 0) {
            this.completedPercentage[key] = 0
          } else {
            totalValue = parseFloat(this.summary[id].total)
            this.completedPercentage[key] = Number(((100 * totalValue) / target).toFixed(2))
          }
        }
      })
    },
    // salesPercentage(partialValue, totalValue) {
    //   console.log(partialValue, totalValue)
    //   return Number(((100 * partialValue) / totalValue).toFixed(2))
    // },
    calculateSummary() {
      this.summary = {
        cart_total: 0,
        discount: 0,
        total: 0
      }
      const that = this
      this.list.map(function(item) {
        that.summary.cart_total += Number(item.cart_total)
        that.summary.discount += Number(item.discount_amount)
        that.summary.total += Number(item.grand_total)
      })
      // this.summary.cart_total = Math.round(this.summary.cart_total)
      // this.summary.discount = Math.round(this.summary.discount)
      // this.summary.total = Math.round(this.summary.total)
      this.summary.cart_total = this.summary.cart_total.toFixed(2)
      this.summary.discount = this.summary.discount.toFixed(2)
      this.summary.total = this.summary.total.toFixed(2)
    },
    print() {
      this.$htmlToPaper('printTable')
    },
    employeeListChanged(item) {
      var currentEmployee = this.employeeList.filter((employee) => {
        return employee.id == item.employee_id
      })
      if (currentEmployee.length > 0) {
        this.employee_name = currentEmployee[0].display_name
      }
      this.list = null
    }
  }
}
</script>
<style>
  .table.custom th, .table td {
    padding: 0 5px;
    font-size: 12px;
  }
  .salesReport{
    background: #fcfdd6;
    padding: 15px 30px;
    border-radius: 5px;
    display: flex;
    height: 56px;
    justify-content: space-between;
  }
  .salesName{
    background: #fcfdd6;
    padding: 15px 30px;
    border-bottom: 1px solid #c5c5c5;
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
