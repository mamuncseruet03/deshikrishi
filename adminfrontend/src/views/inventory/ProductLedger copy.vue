<template>
  <div class="app-container">
    <div class="filter-container" style="display: grid;text-align: right">
      <div class="card-panel" style="float: right; margin-bottom: 20px;">
        <el-date-picker
          v-model="filterDate.start_date"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="Start Date"/>
        <el-date-picker
          v-model="filterDate.end_date"
          type="date"
          aria-required="true"
          value-format="yyyy-MM-dd"
          placeholder="End Date"/>
        <el-button size="medium" @click="searchProductLedgerByDate()">Search</el-button>
        <el-button v-print="'#printThis'" size="medium" type="primary" icon="el-icon-tickets">

          Print
        </el-button>

      </div>
    </div>
    <!--{{list}}-->
    <div class="container-fluid">
      <table id="printThis" class="table table-striped custom">
        <thead>
          <tr>
            <th>{{ $t('Product Name') }}</th>
            <th>{{ $t('Quantity') }}</th>
          </tr>
          <tr v-for="(data,key) in list" :key="key">
            <td>{{ data.product.name }}</td>
            <td>{{ data.sum }}</td>
          </tr>
          <tr>
            <td colspan="2" class="pd-remove">
              <template v-if="temp.showTotal && listLength!==0">
                <div
                  v-loading="listLoading"
                  style="background-color:#F5F7FA;color: #606266;margin-top: 0.5em; display: flex;width: 100%;">
                  <span style="flex-grow: 1;">
                    <h4>Total Quantity</h4>
                  </span>
                  <span style="flex-grow: 2;">
                    <h4 style="margin-left:12%;text-align: center;">{{ grandTotal.total }}</h4>
                  </span>

                </div>
              </template>
            </td>

          </tr>
        </thead>
      </table>
    </div>
    <!--    <el-table-->
    <!--      v-loading="listLoading"-->

    <!--      :key="tableKey"-->
    <!--      :data="list.data"-->
    <!--      :summary-method="getSummaries"-->
    <!--      border-->
    <!--      fit-->
    <!--      show-summary-->
    <!--      highlight-current-row-->
    <!--      style="width: 100%;">-->
    <!--      <el-table-column :label="$t('Product Name')" min-width="150px">-->
    <!--        <template slot-scope="scope">-->
    <!--          <span>{{ scope.row.product.name }}</span>-->
    <!--        </template>-->
    <!--      </el-table-column>-->
    <!--      <el-table-column :label="$t('Quantity')" min-width="50px">-->
    <!--        <template slot-scope="scope">-->
    <!--          <span>{{ scope.row.sum }}</span>-->
    <!--        </template>-->
    <!--      </el-table-column>-->
    <!--      &lt;!&ndash;      <el-table-column :label="$t('Status')" min-width="100px">&ndash;&gt;-->
    <!--      &lt;!&ndash;        <template slot-scope="scope">&ndash;&gt;-->
    <!--      &lt;!&ndash;          <el-button type="primary" plain size="mini">{{ scope.row.sale.status }}</el-button>&ndash;&gt;-->
    <!--      &lt;!&ndash;        </template>&ndash;&gt;-->
    <!--      &lt;!&ndash;      </el-table-column>&ndash;&gt;-->
    <!--    </el-table>-->

    <!--    <pagination :data="list" :limit="10" style="float:right;margin-top: 15px;" @pagination-change-page="searchProductLedgerByDate"/>-->

  </div>
</template>

<style lang="scss">
  .table.custom th, .table td {
    padding: 0 5px;
    font-size: 12px;
  }
  .table.custom{
    .pd-remove{
      padding: 0 !important;
    }
    tr{
      &:first-child{
        background: none !important;
      }

      &:nth-child(odd){
        background:rgba(0, 0, 0, 0.05);
      }
    }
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
  .remove-dot{
    width: auto!important;
  }
  .el-input-number--medium {
    width: 100%;
    line-height: 34px;
  }
</style>
<script>
import { searchProductLedgerByDate } from '@/api/sales'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import CountTo from 'vue-count-to'
import pagination from 'laravel-vue-pagination'
import { getCustomers } from '../../api/sales'
import { mapGetters } from 'vuex'
var moment = require('moment')
export default {
  name: 'Shipment',
  components: { CountTo, pagination },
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
      showTotal: false,
      listLength: '',
      tableKey: 0,
      list: {},
      currentPage: null,
      statistic: {
        amount: 0,
        vat: 0,
        total: 0,
        discount: 0
      },
      superAdmin: this.$store.getters.roles.includes('super_admin'),
      showPaymentForm: false,
      meta: {},
      links: {},
      showDeliverBtn: false,
      myWarehouse: null,
      warehouses: null,
      branches: null,
      salesmanLists: null,
      customerLists: null,
      status: null,
      isDue: false,
      filterColumn: {
        status: null,
        OurReference: null,
        customer_id: null,
        salesman_id: null,
        branch_id: null
      },
      branch_id: '',
      statuses: [
        {
          id: 1,
          title: 'Paid',
          val: 'Paid'
        },
        {
          id: 1,
          title: 'Partial Paid',
          val: 'Partial Paid'
        },
        {
          id: 2,
          title: 'Pending',
          val: 'Pending'
        },
        {
          id: 3,
          title: 'Accepted',
          val: 'Accepted'
        },
        {
          id: 4,
          title: 'Rejected',
          val: 'Rejected'
        },
        {
          id: 5,
          title: 'Due',
          val: 'Due'
        }
      ],
      customer: null,
      salesman: null,
      orderNumbers: null,
      loading: false,
      orderNumber: null,
      results: null,
      selectedBranch: null,
      total: 0,
      listLoading: true,
      listQuery: {
        page: 1,
        limit: 20,
        importance: undefined,
        title: undefined,
        type: undefined,
        sort: '+id'
      },
      methods: [{
        name: 'Cash',
        id: '1'
      }, {
        name: 'Check',
        id: '2'
      }
      ],
      tableData: [{
        product: 'iphone 8',
        PQty: '3',
        RQty: '0',
        received: '0'
      }, {
        product: 'iphone 10',
        PQty: '5',
        RQty: '0',
        received: '0'
      }
      ],
      importanceOptions: [1, 2, 3],
      sortOptions: [{ label: 'ID Ascending', key: '+id' }, { label: 'ID Descending', key: '-id' }],
      statusOptions: ['published', 'draft', 'deleted'],
      showReviewer: false,
      SumTotalAmount: 0,
      temp: {
        id: undefined,
        importance: 1,
        remark: '',
        timestamp: new Date(),
        title: '',
        type: '',
        showTotal: false,
        accepted_date: null
      },
      filterDate: this.$store.getters.filterDate,
      dialogPaymentFormVisible: false,
      dialogFormVisible: false,
      dialogFormVisibleReturn: false,
      dialogFormVisibleDeliver: false,
      centerDialogVisible: false,
      dueDialogVisible: false,
      centerDialogVisibleReject: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        addPayment: 'Add Payment',
        create: 'Create'
      },
      dialogPvVisible: false,
      pvData: [],
      totalQuantity: '',
      grandTotal: '',
      rules: {
        type: [{ required: true, message: 'type is required', trigger: 'change' }],
        accepted_date: [{ required: true, message: 'Accepted date is required', trigger: 'blur' }],
        amount: [{ required: true, message: 'Amount is required', trigger: 'blur' }],
        Remarks: [{ required: true, message: 'Remarks is required', trigger: 'blur' }],
        payment_method: [{ required: true, message: 'Remarks is required', trigger: 'change' }],
        BankName: [{ required: true, message: 'Bank Name is required', trigger: 'blur' }],
        BankAccountNumber: [{ required: true, message: 'Bank Account Number is required', trigger: 'blur' }],
        CheckNumber: [{ required: true, message: 'Check Number is required', trigger: 'blur' }],
        title: [{ required: true, message: 'title is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  created() {
    this.searchProductLedgerByDate()
  },
  methods: {
    getSummaries(param) {
      const { columns, data } = param
      // console.log('data', data.length)
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = 'Page Quantity'
          return
        }
        if (index === 1) {
          sums[index] = this.totalQuantity
        }
      })
      return sums
    },
    searchProductLedgerByDate(page) {
      this.temp.showTotal = true
      console.log(this.temp.showTotal)
      if (typeof page === 'undefined') {
        page = 1
      }
      this.listLoading = true
      searchProductLedgerByDate(page, this.filterDate.start_date, this.filterDate.end_date).then(response => {
        this.list = response.data.data.saleDetails
        // this.clearOnlyFilter()
        this.listLength = response.data.data.summary.total
        this.totalQuantity = this.list.reduce((total, data) => {
          return total + data.qty
        }, 0)
        this.grandTotal = response.data.data.summary
        // console.log(this.totalQuantity)
        setTimeout(() => {
          this.listLoading = false
          this.grandTotal = response.data.data.summary
          console.log(this.list)
        }, 1.5 * 1000)
      })
    }
  }
}
</script>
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

