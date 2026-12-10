<template>
  <div class="app-container">
    <h1 class="contents-header__title">Config</h1>
        <p class="contents-header__text" style=" margin-bottom: 15px;">Config is a config tool that helps you assess, audit, and evaluate the configurations and relationships of your resources.</p>
    <el-tabs type="border-card">
      <el-tab-pane :label="$t('salesConfig.title')">
        <div class="filter-container">
          <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search">{{ $t('table.search') }}</el-button>
          <!--          <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreateGeneral">{{ $t('table.add') }}</el-button>-->
        </div>
<!--                {{ updateTemp }}-->
<!--                {{nominalAccountInfo}}-->
        <!--        {{ purchaseConfigList }}-->
        <el-table
          v-loading="listLoading"
          :key="tableKey"
          :data="salesInvoiceConfigList"
          border
          fit
          highlight-current-row
          style="width: 100%;">
          <el-table-column :label="$t('salesConfig.itemName')" min-width="180px">
            <template slot-scope="scope">
              <span>{{ scope.row.item_name }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('salesConfig.itemType')" min-width="180px">
            <template slot-scope="scope">
              <span>{{ scope.row.item_type }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('salesConfig.defaultValue')" min-width="180px">
            <template slot-scope="scope">
              <span v-if="scope.row.item_name_value =='discount'">{{ `${scope.row.default_value}%` }}</span>
              <span v-else-if="scope.row.item_name_value =='vatAndTax'">{{ `${scope.row.default_value}%` }}</span>
              <span v-else-if="scope.row.item_name_value =='linkTo'">{{ scope.row.item_type }}</span>
              <span v-else>{{ scope.row.default_value }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('salesConfig.isActive')" min-width="150px">
            <template slot-scope="scope">
              <span v-show="scope.row.item_name_value =='vatAndTax'">{{ scope.row.is_active==1 ? 'YES':'NO' }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
            <template slot-scope="scope">
              <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
              <!--<el-button type="danger" size="mini" @click="handleDelete(scope.row)">Default</el-button>-->
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
    </el-tabs>
    <el-dialog :visible.sync="dialogFormVisibleUpdate" title="Update">
      <el-form ref="dataForm" :rules="rules" :model="updateTemp" label-position="left" label-width="150px" style="width: 400px; margin-left:50px;">
        <!--        {{updateTemp}}-->
        <el-form-item :label="$t('Item Name')" prop="item_name">
          <el-input v-model="updateTemp.item_name" placeholder="Item name"/>
        </el-form-item>
        <el-form-item
          :label="$t('Type')"
          v-show="updateTemp.item_name_value=='amount' || updateTemp.item_name_value=='unit' ||
           updateTemp.item_name_value=='discount' || updateTemp.item_name_value=='vatAndTax'">
          <el-select v-model="updateTemp.item_type" placeholder="Type" @change="getFilteredTypeValue">
            <template v-if="updateTemp.item_name_value =='amount'">
              <el-option
                v-for="item in amountsAre"
                :key="item.id"
                :label="item.label"
                :value="item.val"/>
            </template>
            <template v-else-if="updateTemp.item_name_value =='unit'">
              <el-option
                v-for="item in units"
                :key="item.id"
                :label="item.label"
                :value="item.val"/>
            </template>
            <template v-else-if="updateTemp.item_name_value =='discount'">
              <el-option
                v-for="item in discount"
                :key="item.id"
                :label="item.label"
                :value="item.val"/>
            </template>
            <template v-else-if="updateTemp.item_name_value =='vatAndTax'">
              <el-option
                v-for="item in taxAndVat"
                :key="item.id"
                :label="item.label"
                :value="item.val"/>
            </template>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Default value(%)')" prop="default_value" v-show="updateTemp.item_name_value =='discount'">
          <el-input
            v-model="updateTemp.default_value"
            :disabled="updateTemp.default_value ==0"
            placeholder="Default value"/>
        </el-form-item>
        <el-form-item :label="$t('Default value(%)')" prop="default_value" v-show="updateTemp.item_name_value =='vatAndTax'">
          <el-input
            v-model="updateTemp.default_value"
            disabled
            placeholder="Default value"/>
        </el-form-item>
        <el-form-item :label="$t('Is active')" prop="is_active" v-show="updateTemp.item_name_value =='vatAndTax'">
          <el-select v-model="updateTemp.is_active" placeholder="VAT/TAX is active">
            <template>
              <el-option
                v-for="item in isActive"
                :key="item.id"
                :label="item.label"
                :value="item.val"/>
            </template>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleUpdate = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getSalesInvoiceConfig, updateSalesInvoiceConfig, GetTaxCode } from '@/api/sales'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination

export default {
  name: 'UnitOfMeasure',
  components: { Pagination },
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
      units: [
        {
          label: 'QTY',
          val: 'qty'
        },
        {
          label: 'HRS',
          val: 'hrs'
        }
      ],
      isActive: [
        {
          label: 'YES',
          val: 1
        },
        {
          label: 'NO',
          val: 0
        }
      ],
      discount: [
        {
          label: 'YES',
          val: null
        },
        {
          label: 'NO',
          val: 0
        }
      ],
      amountsAre: [{
        val: 'inclusive',
        label: 'TAX/VAT Type Inclusive'
      }, {
        val: 'exclusive',
        label: 'TAX/VAT Type Exclusive'
      }],
      tableKey: 0,
      taxAndVat: [],
      salesInvoiceConfigList: null,
      listQuery: {
        page: 1,
        limit: 20,
        importance: undefined,
        title: undefined,
        type: undefined,
        sort: '+id'
      },
      showReviewer: false,
      temp: {
        id: undefined
      },
      updateTemp: {
        id: null
      },
      dialogFormVisibleGeneral: false,
      dialogFormVisibleOffDay: false,
      dialogFormVisibleOfficeHour: false,
      dialogFormVisibleLeave: false,
      dialogFormVisibleSalarySetting: false,
      dialogFormVisibleHoliday: false,
      dialogFormVisibleDepartment: false,
      dialogFormVisibleEmploymentStatus: false,
      dialogFormVisibleUpdate: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        create: 'Create'
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        // type: [{ required: true, message: 'type is required', trigger: 'change' }],
        // timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }],
        // TransactionType: [{ required: true, message: 'TransactionType is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  created() {
    this.getInvoiceConfigList()
    this.getTaxCode()
  },
  methods: {
    getTaxCode() {
      GetTaxCode().then(response => {
        if (response.status === 200) {
          if (response.data.code === 200) {

            this.taxAndVat = response.data.data['tax-code'].map( o => {
              let obj = {}
              obj.label = o.Code
              obj.val = o.Amount
              return obj
            })
          }
        }
      })
    },
    getFilteredTypeValue(item){
      // console.log('sssssssssssss',item)
      this.updateTemp.default_value = item
    },
    getInvoiceConfigList() {
      this.listLoading = true
      getSalesInvoiceConfig().then(response => {
        // console.log('sales config list', response.data.data)
        this.salesInvoiceConfigList = response.data.data
        this.listLoading = false
      })
    },
    resetTemp() {
      this.temp = {
      }
    },
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          const data = `{ "item_name":"${this.updateTemp.item_name}",
      "item_type":"${this.updateTemp.item_type}",
      "item_name_value":"${this.updateTemp.item_name_value}",
      "nominal_account_name":"${this.updateTemp.nominal_account_name}",
      "nominal_account_value":"${this.updateTemp.nominal_account_value}",
      "item_name_value":"${this.updateTemp.item_name_value}",
      "is_active":"${this.updateTemp.is_active}",
      "default_value":"${this.updateTemp.default_value}" }`
          console.log('data', data)
          // console.log('data',this.updateTemp.id)
          updateSalesInvoiceConfig(data, this.updateTemp.id).then(() => {
            this.getInvoiceConfigList()
            this.dialogFormVisibleUpdate = false
            this.$notify({
              title: 'Saved',
              message: 'Successfully Saved',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },

    handleUpdate(row) {
      console.log('dssssssssss row', row)
      this.updateTemp = Object.assign({}, row) // copy obj
      this.dialogStatus = 'update'
      this.dialogFormVisibleUpdate = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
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
