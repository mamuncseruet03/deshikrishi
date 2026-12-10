<template>
  <div class="app-container">
    <div class="filter-container text-center">
      <!--      {{employee}}-->
      <el-button class="wrapper-salaryCalculate"><el-date-picker
        v-model="filterDate"
        type="date"
        value-format="yyyy-MM-dd"
        placeholder="Select Date"/>
      </el-button>
      <el-button class="wrapper-salaryCalculate"><el-select v-model="employee" filterable placeholder="Select Employee" @change="handleChangeEmployee">
        <el-option
          v-for="item in employeeList"
          :key="item.id"
          :label="item.display_name"
          :value="item.id"/>
      </el-select>
    </el-button>
      <el-button class="wrapper-salaryCalculate"><el-button v-waves type="primary" icon="el-icon-tickets" @click="getCalculatedSalary">Generate</el-button></el-button>
      <el-button class="wrapper-salaryCalculate"><el-button v-if="!config.edit" type="primary" icon="el-icon-edit" @click="config.edit = true">Edit</el-button></el-button>
      <el-button v-if="config.edit" type="primary" icon="el-icon-tickets" @click="config.edit = false">Done</el-button>
      <el-button v-print="'#printTable'" v-if="printBtn && !config.edit" type="primary" icon="el-icon-tickets">Print</el-button>
      <!--      <el-button v-if="printBtn && !config.edit" type="primary" icon="el-icon-tickets" @click="print">Print B</el-button>-->
      <el-button v-waves v-if="multipleSelection!=''" type="primary" icon="el-icon-tickets" @click="makeEmpty">Make Empty</el-button>
    </div>

    <!--    <div class="text-center" style="margin: 20px;">-->
    <!--      {{ new Date().toLocaleString("en-us",{ month: "long" }) }}-->
    <!--    </div>-->
    <templete id="printTable" ref="multipleTable">

      <div class="table-responsive" style="margin-top: 10px;">
        <table class="table">
          <tbody>
            <tr style="text-align: center">
              <td class="center" style="border-top: none;width: 25%;padding: 0 100px; font-size: 18px">
                <h3 style="margin-top: 32px;" class="mb-3">DERMA HEALTH CARE</h3>
                <P class="mb-0">Sector-6, Block-A, Road-4,House-2,Mirpur, Dhaka 1216</P>
                <P class="mb-0">Email:dermahealthcare2011@gmail.com</P>
                <P class="mb-0">Phone: 01939912301, 01939912305</P>
                <P class="mb-0">Month: {{ extra.month }}, Salary: {{ summary.subTotal }}</P>
                <P class="mb-0">Name: {{ selectedEmployee.display_name }}</P>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <!--{{multipleSelection}}-->
      <!--      {{ summary }}-->
      <div class="table-responsive">
        <table class="table table-bordered custom" style="font-size: 18px">
          <!--          <thead>-->
          <!--            <tr>-->
          <!--              <th class="center" style="width: 10%">Date</th>-->
          <!--              <th class="center" style="width: 12%">Title</th>-->
          <!--              <th class="center">Over time</th>-->
          <!--              <th class="center">Total Hour</th>-->
          <!--              <th class="center">Is Late</th>-->
          <!--              <th class="center">Late Time</th>-->
          <!--              <th class="center">Basic ({{ summary.totalBasic }})</th>-->
          <!--              <th class="center">House Rent ({{ summary.totalHouseRent }})</th>-->
          <!--              <th class="center">TADA ({{ summary.totalTada }})</th>-->
          <!--              <th class="center">Lunch ({{ summary.totalLunch }})</th>-->
          <!--              <th class="center">Mobile ({{ summary.totalMobile }})</th>-->
          <!--              <th class="center">Medical ({{ summary.totalMedical }})</th>-->
          <!--              <th class="center">Deduct ({{ summary.totalDeduct }})</th>-->
          <!--              <th class="center">Incentive/ Bonus ({{ summary.totalIncentive }})</th>-->
          <!--              <th class="right">Total</th>-->
          <!--            </tr>-->
          <!--          </thead>-->
          <!--          <tfoot>-->
          <!--            <tr>-->
          <!--              <th>Total</th>-->
          <!--              <th></th>-->
          <!--              <th></th>-->
          <!--              <th></th>-->
          <!--              <th></th>-->
          <!--              <th></th>-->
          <!--              <th>{{ summary.totalBasic }}</th>-->
          <!--              <th>{{ summary.totalHouseRent }}</th>-->
          <!--              <th>{{ summary.totalTada }}</th>-->
          <!--              <th>{{ summary.totalLunch }}</th>-->
          <!--              <th>{{ summary.totalMobile }}</th>-->
          <!--              <th>{{ summary.totalMedical }}</th>-->
          <!--              <th>{{ summary.totalDeduct }}</th>-->
          <!--              <th>{{ summary.totalIncentive }}</th>-->
          <!--              <th>{{ summary.subTotal }}</th>-->
          <!--            </tr>-->
          <!--          </tfoot>-->
          <tbody>

            <tr>
              <th class="center" style="min-width: 125px">Date</th>
              <th class="center" style="min-width: 90px">Title</th>
              <th class="center">Over time</th>
              <th class="center">Total Hour</th>
              <th class="center">Is Late</th>
              <th class="center">Late Time</th>
              <th class="center">Basic ({{ summary.totalBasic }})</th>
              <th class="center">House Rent ({{ summary.totalHouseRent }})</th>
              <th class="center">TADA ({{ summary.totalTada }})</th>
              <th class="center">Lunch ({{ summary.totalLunch }})</th>
              <th class="center">Mobile ({{ summary.totalMobile }})</th>
              <th class="center">Medical ({{ summary.totalMedical }})</th>
              <th class="center">Deduct ({{ summary.totalDeduct }})</th>
              <th class="center">Incentive/ Bonus ({{ summary.totalIncentive }})</th>
              <th class="right">Total</th>
            </tr>
            <tr v-for="(item) in list" :key="item.date">
              <td class="center">{{ item.date }}</td>
              <td class="center">{{ item.title }}</td>
              <td class="center">{{ item.overtime }}</td>
              <td class="center">{{ item.total_hour }}</td>
              <td class="center">{{ item.is_late }}</td>
              <td class="center">{{ item.late_time }}</td>
              <td class="center">
                <span v-if="!config.edit">{{ item.basic }}</span>
                <el-input v-else v-model="item.basic" :value="item.basic" class="edit-input" size="small" @input="calculateTotal(item,item.basic)"/>
              </td>
              <td class="center">
                <span v-if="!config.edit">{{ item.house_rent }}</span>
                <el-input v-else v-model="item.house_rent" :value="item.house_rent" class="edit-input" size="small" @input="calculateTotal(item,item.house_rent)"/>
              </td>
              <td class="center">
                <template v-if="!config.edit">
                  <span v-if="item.title != '...'" style="font-weight: bolder">{{ item.tada }}</span>
                  <span v-else>{{ item.tada }}</span>
                </template>
                <template v-else>
                  <el-input v-if="item.title != '...'" v-model="item.tada" :value="item.tada" class="edit-input bolder" size="small" @input="calculateTotal(item,item.tada)"/>
                  <el-input v-else v-model="item.tada" :value="item.tada" class="edit-input" size="small" @input="calculateTotal(item,item.tada)"/>
                </template>
              </td>
              <td class="center">
                <template v-if="!config.edit">
                  <span v-if="item.title != '...'" style="font-weight: bolder">{{ item.lunch }}</span>
                  <span v-else>{{ item.lunch }}</span>
                </template>
                <template v-else>
                  <el-input v-if="item.title != '...'" v-model="item.lunch" :value="item.lunch" class="edit-input bolder" size="small" @input="calculateTotal(item,item.lunch)"/>
                  <el-input v-else v-model="item.lunch" :value="item.lunch" class="edit-input" size="small" @input="calculateTotal(item,item.lunch)"/>
                </template>
              </td>
              <td class="center">
                <span v-if="!config.edit">{{ item.mobile }}</span>
                <el-input v-else v-model="item.mobile" :value="item.mobile" class="edit-input" size="small" @input="calculateTotal(item,item.mobile)"/>
              </td>
              <td class="center">
                <span v-if="!config.edit">{{ item.medical }}</span>
                <el-input v-else v-model="item.medical" :value="item.medical" class="edit-input" size="small" @input="calculateTotal(item,item.medical)"/>
              </td>
              <td class="center">
                <span v-if="!config.edit">{{ item.deduct }}</span>
                <el-input v-else v-model="item.deduct" :value="item.deduct" class="edit-input" size="small" @input="calculateTotal(item,item.deduct)"/>
              </td>
              <td class="center">
                <span v-if="!config.edit">{{ item.incentive }}</span>
                <el-input v-else v-model="item.incentive" :value="item.incentive" class="edit-input" size="small" @input="calculateTotal(item,item.incentive)"/>
              </td>
              <td class="center">{{ item.total }}</td>
            </tr>

            <tr>
              <th>Total</th>
              <th/>
              <th/>
              <th/>
              <th/>
              <th/>
              <th>{{ summary.totalBasic }}</th>
              <th>{{ summary.totalHouseRent }}</th>
              <th>{{ summary.totalTada }}</th>
              <th>{{ summary.totalLunch }}</th>
              <th>{{ summary.totalMobile }}</th>
              <th>{{ summary.totalMedical }}</th>
              <th>{{ summary.totalDeduct }}</th>
              <th>{{ summary.totalIncentive }}</th>
              <th>{{ summary.subTotal }}</th>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="table-responsive" style="margin-top: 20px;">
        <table class="table">
          <tbody>
            <tr style="text-align: center">
              <td class="center" style="border-top: none;">
                <div>
                  Note:
                  <span v-if="!config.edit">{{ note }}</span>
                  <el-input v-else v-model="note" :value="note" class="edit-input" size="small" style="width: 30%" />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="table-responsive" style="margin-top: 90px;">
        <table class="table">
          <tbody>
            <tr style="text-align: center">
              <td class="center" style="border-top: none;width: 25%;padding: 0 100px"><div style="border-top: 1px solid #000">Received By</div></td>
              <td class="center" style="border-top: none;width: 25%;padding: 0 100px"><div style="border-top: 1px solid #000;">HRM</div></td>
              <td class="center" style="border-top: none;width: 25%;padding: 0 100px"><div style="border-top: 1px solid #000;">Accountant</div></td>
              <td class="center" style="border-top: none;width: 25%;padding: 0 100px"><div style="border-top: 1px solid #000;">Approved By</div></td>
            </tr>
          </tbody>
        </table>
      </div>
    </templete>

    <el-dialog :visible.sync="dialogPvVisible" title="Reading statistics">
      <el-table :data="pvData" border fit highlight-current-row style="width: 100%">
        <el-table-column prop="key" label="Channel"/>
        <el-table-column prop="pv" label="Pv"/>
      </el-table>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogPvVisible = false">{{ $t('table.confirm') }}</el-button>
      </span>
    </el-dialog>
    <!--{{test}}-->
    <el-button type="danger" style="float:right;margin-top: 20px;margin-bottom: 20px;" @click="SubmitSalary">Submit</el-button>
  </div>
</template>

<script>
import { calculateSalary, allEmployees, updateBillType } from '@/api/hr'
import { transactionHeadLineSalary } from '@/api/accounting'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import CountTo from 'vue-count-to'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination

export default {
  name: 'Employee',
  components: { CountTo, Pagination },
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
      printBtn: false,
      config: {
        edit: false
      },
      extra: {},
      tableKey: 0,
      test: null,
      note: null,
      summary: {
        totalBasic: 0,
        totalHouseRent: 0,
        totalMedical: 0,
        totalTada: 0,
        totalLunch: 0,
        totalMobile: 0,
        totalDeduct: 0,
        totalIncentive: 0,
        subTotal: 0
      },
      filterDate: null,
      employee: null,
      selectedEmployee: {},
      employeeList: null,
      datepicker: [],
      multipleSelection: '',
      offDay: null,
      officeHours: null,
      leaveCategory: null,
      salarySetting: null,
      branch: null,
      employType: null,
      employeeRole: null,
      presentAddress: null,
      parmanentAddress: null,
      salarySettingField: false,
      list: null,
      total: 0,
      listLoading: false,
      listQuery: {
        page: 1,
        limit: 20,
        importance: undefined,
        title: undefined,
        type: undefined,
        sort: '+id'
      },
      importanceOptions: [1, 2, 3],
      sortOptions: [{ label: 'ID Ascending', key: '+id' }, { label: 'ID Descending', key: '-id' }],
      statusOptions: ['published', 'draft', 'deleted'],
      showReviewer: false,
      temp: {
        startDate: ''
      },
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        create: 'Create'
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        type: [{ required: true, message: 'type is required', trigger: 'change' }],
        timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }],
        title: [{ required: true, message: 'title is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  created() {
    this.getEmployees()
    // this.createItem()
  },
  methods: {

    print() {
      this.$htmlToPaper('printTable')
    },
    handleChangeEmployee() {
      this.selectedEmployee = this.employeeList.filter(em => em.id == this.employee)[0]
      console.log(this.selectedEmployee.display_name)
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    makeEmpty() {
      this.multipleSelection.forEach(function(value, key) {
        value.basic = value.medical = value.house_rent = value.tada = value.mobile = value.lunch = value.incentive = value.deduct = value.total = 0
        console.log('value ' + value.date)
        console.log(key)
      })
    },
    SubmitSalary() {
      if (confirm('Do you really want to submit the form?')) {
        console.log('this.calculateSum() ' + this.calculateSum())
        var data = '{' +
          '"TransactionType":"4",' +
          '"OurReference":"Salary-' + new Date().getTime() + '",' +
          '"YourReference":"null",' +
          '"Remarks":"Salary-' + this.selectedEmployee.display_name + '( ' + this.selectedEmployee.employee_id + ' )",' +
          '"Description":"' + this.temp.payment_method + '",' +
          '"employee_name":"' + this.selectedEmployee.display_name + '",' +
          '"amount":"' + this.summary.subTotal + '"}'
        transactionHeadLineSalary(data).then(response => {
          if (response.data.success === true) {
            this.$notify({
              title: 'Completed',
              message: 'Success',
              type: 'success',
              duration: 2000
            })

            this.$router.push({ path: this.redirect || '/accounting/SalaryList' })
            // console.log('resp' + response.data.success)
            // setTimeout(() => {
            //   this.listLoading = false
            //   // this.dialogPaymentFormVisible = true
            // }, 1.5 * 1000)
          }
        })
      }
    },
    calculateTotal(row, data) {
      if (row.house_rent === '' || row.house_rent === null || row.house_rent === undefined) {
        row.house_rent = parseFloat(0).toFixed(3)
      } else if (row.basic === '') {
        row.basic = parseFloat(0).toFixed(3)
      } else if (row.tada === '') {
        row.tada = parseFloat(0).toFixed(3)
      } else if (row.lunch === '') {
        row.lunch = parseFloat(0).toFixed(3)
      } else if (row.mobile === '') {
        row.mobile = parseFloat(0).toFixed(3)
      } else if (row.medical === '') {
        row.medical = parseFloat(0).toFixed(3)
      } else if (row.deduct === '') {
        row.deduct = parseFloat(0).toFixed(3)
      } else if (row.incentive === '') {
        row.incentive = parseFloat(0).toFixed(3)
      }
      var oldTotal = parseFloat(row.basic) +
        parseFloat(row.house_rent) +
        parseFloat(row.tada) +
        parseFloat(row.lunch) +
        parseFloat(row.mobile) +
        parseFloat(row.medical) -
        parseFloat(row.deduct) +
        parseFloat(row.incentive)
      var result = parseFloat(oldTotal).toFixed(2) + parseFloat(data).toFixed(2)
      row.total = parseFloat(result).toFixed(2)

      this.calculateSummary()
    },
    getEmployees() {
      this.listLoading = true
      allEmployees().then(response => {
        this.employeeList = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    calculateSum() {
      return this.list.reduce(function(sum, data) {
        // return data.total
        var lineTotal = parseFloat(data.total)
        if (!isNaN(lineTotal)) {
          return Math.round(sum + lineTotal)
        }
      }, 0)
    },
    calculateSummary() {
      this.summary = {
        totalBasic: 0,
        totalHouseRent: 0,
        totalMedical: 0,
        totalTada: 0,
        totalLunch: 0,
        totalMobile: 0,
        totalDeduct: 0,
        totalIncentive: 0,
        subTotal: 0
      }
      const that = this
      this.list.map(function(item) {
        that.summary.totalBasic += Number(item.basic)
        that.summary.totalHouseRent += Number(item.house_rent)
        that.summary.totalMedical += Number(item.medical)
        that.summary.totalTada += Number(item.tada)
        that.summary.totalLunch += Number(item.lunch)
        that.summary.totalMobile += Number(item.mobile)
        that.summary.totalDeduct += Number(item.deduct)
        that.summary.totalIncentive += Number(item.incentive)
        that.summary.subTotal += Number(item.total)
      })
      this.summary.totalBasic = Math.round(this.summary.totalBasic)
      this.summary.totalHouseRent = Math.round(this.summary.totalHouseRent)
      this.summary.totalMedical = Math.round(this.summary.totalMedical)
      this.summary.totalTada = Math.round(this.summary.totalTada)
      this.summary.totalLunch = Math.round(this.summary.totalLunch)
      this.summary.totalMobile = Math.round(this.summary.totalMobile)
      this.summary.totalDeduct = Math.round(this.summary.totalDeduct)
      this.summary.totalIncentive = Math.round(this.summary.totalIncentive)
      this.summary.subTotal = Math.round(this.summary.subTotal)
    },
    getCalculatedSalary() {
      // alert(this.employee_id);
      // alert(this.daterange[0])
      if (this.filterDate === null) {
        this.$notify({
          title: 'Warning',
          message: 'Please Select Date',
          type: 'warning',
          duration: 2000
        })
        return
      }
      if (this.selectedEmployee.id === undefined) {
        this.$notify({
          title: 'Warning',
          message: 'Please Select Employee',
          type: 'warning',
          duration: 2000
        })
        return
      }
      var data = '{"filterDate":"' + this.filterDate + '","employee_id":"' + this.selectedEmployee.id + '"}'
      // alert(data)
      this.listLoading = true
      calculateSalary(data).then(response => {
        this.list = response.data.data
        this.extra = response.data.extra
        this.calculateSummary()
        console.log('Receving Data from Salary ' + response.data.data)
        // alert(response.data.data)
        // this.dialogFormVisibleSalarySetting = false
        this.printBtn = true
        this.listLoading = false
        this.$notify({
          title: 'Generated',
          message: 'Successfully generated ',
          type: 'success',
          duration: 2000
        })
      })
    },
    handleFilter() {
      this.listQuery.page = 1
      this.getCustomerType()
    },
    sortChange(data) {
      const { prop, order } = data
      if (prop === 'id') {
        this.sortByID(order)
      }
    },
    sortByID(order) {
      if (order === 'ascending') {
        this.listQuery.sort = '+CustomerTypeId'
      } else {
        this.listQuery.sort = '-CustomerTypeId'
      }
      this.handleFilter()
    },
    resetTemp() {
      this.temp = {
        id: undefined,
        importance: 1,
        remark: '',
        timestamp: new Date(),
        title: '',
        status: 'published',
        type: ''
      }
    },
    handleCreate() {
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    createData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.temp.id = parseInt(Math.random() * 100) + 1024 // mock a id
          this.temp.author = 'vue-element-admin'
          createArticle(this.temp).then(() => {
            this.list.unshift(this.temp)
            this.dialogFormVisible = false
            this.$notify({
              title: '成功',
              message: '创建成功',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },

    handleUpdate(row) {
      this.temp = Object.assign({}, row) // copy obj
      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          const tempData = Object.assign({}, this.temp)
          var data1 = '{"value":{"WarehouseId":1,"WarehouseName":"Default","Description":"aaa","BranchId":1},"action":"update","keyColumn":"WarehouseId","key":1,"table":null,"antiForgery":"","params":{}}'
          var data = '{"value":{"BillTypeId":' + tempData.BillTypeId + ',"BillTypeName":"' + tempData.BillTypeName + '","Description":"' + tempData.Description + '"},"action":"update","keyColumn":"BillTypeId","key":' + tempData.BillTypeId + ',"table":null,"antiForgery":"","params":{}}'
          console.log(data1)
          console.log(data)
          updateBillType(data).then(() => {
            for (const v of this.list) {
              if (v.BillTypeId === this.temp.BillTypeId) {
                const index = this.list.indexOf(v)
                this.list.splice(index, 1, this.temp)
                break
              }
            }
            this.dialogFormVisible = false
            this.$notify({
              title: '成功',
              message: '更新成功',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    handleDelete(row) {
      this.$notify({
        title: '成功',
        message: '删除成功',
        type: 'success',
        duration: 2000
      })
      const index = this.list.indexOf(row)
      this.list.splice(index, 1)
    },
    handleFetchPv(pv) {
      fetchPv(pv).then(response => {
        this.pvData = response.data.pvData
        this.dialogPvVisible = true
      })
    },
    handleDownload() {
      this.downloadLoading = true
      import('@/vendor/Export2Excel').then(excel => {
        const tHeader = ['timestamp', 'title', 'type', 'importance', 'status']
        const filterVal = ['timestamp', 'title', 'type', 'importance', 'status']
        const data = this.formatJson(filterVal, this.list)
        excel.export_json_to_excel({
          header: tHeader,
          data,
          filename: 'table-list'
        })
        this.downloadLoading = false
      })
    },
    formatJson(filterVal, jsonData) {
      return jsonData.map(v => filterVal.map(j => {
        if (j === 'timestamp') {
          return parseTime(v[j])
        } else {
          return v[j]
        }
      }))
    }
  }
}
</script>
<style>
  .el-table thead {
    color: #909399;
    font-weight: 200;
    font-size: 11px;
  }
  .table.custom th, .table td {
    padding: 0 5px;
  }
</style>
<style type="text/css">
  @media print{
    .table-bordered th, .table-bordered td {
      border: 1px solid #060606 !important;
    }
  }
  .edit-input.bolder.el-input.el-input--small {
    border: 2px solid #ef4949;
    border-radius: 5px;
  }
  .table-bordered th, .table-bordered td {
    border: 1px solid #060606 !important;
  }
</style>

<style rel="stylesheet/scss" lang="scss" scoped>
  .panel-group {
    margin-top: 18px;
    .card-panel-col{
      margin-bottom: 32px;
    }
    .card-panel {
      height: 108px;
      cursor: pointer;
      font-size: 12px;
      position: relative;
      overflow: hidden;
      color: #666;
      background: #fff;
      box-shadow: 4px 4px 40px rgba(100, 139, 212, 0.27);
      border-color: rgba(41, 41, 41, 0.97);
      &:hover {
        .card-panel-icon-wrapper {
          color: #fff;
        }
        .icon-people {
          background: #40c9c6;
        }
        .icon-message {
          background: #36a3f7;
        }
        .icon-money {
          background: #f4516c;
        }
        .icon-shopping {
          background: #34bfa3
        }
      }
      .icon-people {
        color: #40c9c6;
      }
      .icon-message {
        color: #36a3f7;
      }
      .icon-money {
        color: #f4516c;
      }
      .icon-shopping {
        color: #34bfa3
      }
      .card-panel-icon-wrapper {
        float: left;
        margin: 14px 0 0 14px;
        padding: 16px;
        transition: all 0.38s ease-out;
        border-radius: 6px;
      }
      .card-panel-icon {
        float: left;
        font-size: 48px;
      }
      .card-panel-description {
        float: right;
        font-weight: bold;
        margin: 26px;
        margin-left: 0px;
        .card-panel-text {
          line-height: 18px;
          color: rgba(0, 0, 0, 0.45);
          font-size: 16px;
          margin-bottom: 12px;
        }
        .card-panel-num {
          font-size: 20px;
        }
      }
    }
  }
</style>
<style scoped>
.wrapper-salaryCalculate{
  padding: 15px 15px 15px 15px;
    background-color: #fff;
    border-radius: 15px;
    box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
    transition: all .3s cubic-bezier(0,0,.5,1);
}
.wrapper-salaryCalculate:hover{
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01,1.01,1.01);
}
</style>
