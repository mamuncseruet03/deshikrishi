<template>
  <div class="app-container bank-conciliation">
    <el-card class="box-card">
      <el-row>
        <el-col class="mb-3" :span="24" style="padding-left: 84px"><h4>Bank Reconciliation</h4></el-col>
      </el-row>
      <div class="filter-container" style="display: grid;text-align: right">
        <div class="card-panel" style="float: right; margin-bottom: 20px;">
          <el-select v-model="bankAccountName" filterable placeholder="Select Bank" size="mini" class="statistic-select" @change="filterBy(page, 'customer_id',customer)">
            <el-option
              v-for="item in bankAccounts"
              :key="item.id"
              :label="item.BankName"
              :value="item.id"/>
          </el-select>
          <el-date-picker
            v-model="filterDate.start_date"
            type="date"
            size="mini"
            value-format="yyyy-MM-dd"
            placeholder="Start Date"/>
          <el-date-picker
            v-model="filterDate.end_date"
            type="date"
            size="mini"
            aria-required="true"
            value-format="yyyy-MM-dd"
            placeholder="End Date"/>
          <el-button size="mini" @click="searchSalesByDate(1)">Search</el-button>
          <el-button size="mini" @click="clearFilter">Clear</el-button>
        </div>
        <el-table
          v-loading="listLoading"
          :key="tableKey"
          :data="bankAccounts"
          border
          fit
          size="mini"
          highlight-current-row
          style="width: 100%;"
          @sort-change="">
          <el-table-column :label="$t('ID')" type="index" min-width="50px">
<!--            <template slot-scope="scope">-->
<!--              <span>{{ scope.row.id }}</span>-->
<!--            </template>-->
          </el-table-column>
          <el-table-column :label="$t('Date')" min-width="80px">
            <template slot-scope="scope">
              <span>{{ scope.row.date }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Reference')" min-width="120px">
            <template slot-scope="scope">
              <span>{{ scope.row.OurReference }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('Customer')" min-width="130px">
            <template slot-scope="scope">
              <span>{{ scope.row.customer.name }}</span>
            </template>
          </el-table-column>
<!--          <el-table-column :label="$t('Sub Total')" min-width="80px">-->
<!--            <template slot-scope="scope">-->
<!--              <span>{{ scope.row.cart_total }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->
<!--          <el-table-column :label="$t('Type')" min-width="80px">-->
<!--            <template slot-scope="scope">-->
<!--              <span>{{ scope.row.amount_are }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->
<!--          <el-table-column :label="$t('TAX/VAT')" min-width="90px">-->
<!--            <template slot-scope="scope">-->
<!--              <span>{{ scope.row.tax_type_total }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->
<!--          <el-table-column :label="$t('Discount')" min-width="90px">-->
<!--            <template slot-scope="scope">-->
<!--              <span>{{ scope.row.discount_total }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->
          <el-table-column :label="$t('Amount')" min-width="100px">
            <template slot-scope="scope">
              <span>{{ scope.row.grand_total }}</span>
            </template>
          </el-table-column>
          <!--<el-table-column :label="$t('MRP')" min-width="100px">-->
          <!--<template slot-scope="scope">-->
          <!--<span>{{ scope.row.branch.name }}</span>-->
          <!--</template>-->
          <!--</el-table-column>-->
          <el-table-column :label="$t('status')" min-width="80px">
            <template slot-scope="scope">
              <span>{{ scope.row.status }}</span>
            </template>
          </el-table-column>

          <el-table-column :label="$t('table.actions')" align="center" width="120px" class-name="small-padding fixed-width">
            <template slot-scope="scope">
              <el-button type="primary">Action<i class="el-icon-arrow-down el-icon--right"/>
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-card>
  </div>
</template>
<script>
import { getDataNominalRecord, transactionHeadLineForReceiveMoney } from '../../api/accounting'
import banking from '../../api/banking'
import { getCustomers, getCustomerType } from '../../api/sales'
import ReceiveMoneyAccountingTable from './components/ReceiveMoneyAccountingTable'
import checkTableValidation from './checkTableValidation'

export default {
  name: 'BankReconciliation',
  data() {
    return {
      filterDate: this.$store.getters.filterDate,
      bankAccountName: null,
      bankAccounts: [],
      rules: {
        id:  { required: true, message: 'Please input bank name', trigger: 'change' },
        receiveType:  { required: true, message: 'Please select Receive Type', trigger: 'change' },
        date:  { required: true, message: 'Please select date ', trigger: 'blur' },
        referenceNumber: '',
        notes:  { required: true, message: 'Please enter notes.', trigger: 'change' },
        amountsAre: { required: true, message: 'Please select amounts.', trigger: 'change' }
      }

    }
  },
  created() {
    this.initialApiCall()
  },
  methods: {
    initialApiCall() {
      this.getBankAccounts()
    },
    getBankAccounts() {
      banking.BankAccounts().then(response => {
        if (response.status === 200) {
          if (response.data.code === 200) {
            this.bankAccounts = response.data.data['bank-accounts']
          }
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
</style>
