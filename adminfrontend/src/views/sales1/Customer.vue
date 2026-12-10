<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input :placeholder="$t('table.title')" v-model="listQuery.title" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">{{ $t('table.search') }}</el-button>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit" @click="handleCreate">{{ $t('table.add') }}</el-button>
      <el-button v-waves :loading="downloadLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">{{ $t('table.export') }}</el-button>
    </div>

    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('table.id')" prop="CustomerTypeId" sortable="custom" align="center" width="65">
        <template slot-scope="scope">
          <span>{{ scope.row.CustomerId }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Customer Name')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.CustomerName }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Customer Type')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.CustomerType }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('City')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.City }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('ZipCode')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.ZipCode }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Phone')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.Phone }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Email')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.Email }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Address')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.Address }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Contact Person')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.ContactPerson }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
          <el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page" :limit.sync="listQuery.limit" @pagination="getCustomerType" />

    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="70px" style="width: 400px; margin-left:50px;">

        <el-form-item :label="$t('CustomerId')" prop="CustomerId" hidden>
          <el-input v-model="temp.CustomerId" placeholder="CustomerId"/>
        </el-form-item>

        <el-form-item :label="$t('CustomerName')" prop="CustomerName">
          <el-input v-model="temp.CustomerName" placeholder="CustomerName"/>
        </el-form-item>

        <el-form-item :label="$t('CustomerTypeId')" prop="CustomerTypeId">
          <el-input v-model="temp.CustomerTypeId" placeholder="CustomerTypeId"/>
        </el-form-item>

        <el-form-item :label="$t('Address')" prop="Address">
          <el-input v-model="temp.Address" placeholder="Address"/>
        </el-form-item>

        <el-form-item :label="$t('City')" prop="City">
          <el-input v-model="temp.City" placeholder="City"/>
        </el-form-item>

        <el-form-item :label="$t('State')" prop="State">
          <el-input v-model="temp.State" placeholder="State"/>
        </el-form-item>

        <el-form-item :label="$t('ZipCode')" prop="ZipCode">
          <el-input v-model="temp.ZipCode" placeholder="ZipCode"/>
        </el-form-item>

        <el-form-item :label="$t('Phone')" prop="Phone">
          <el-input v-model="temp.Phone" placeholder="Phone"/>
        </el-form-item>

        <el-form-item :label="$t('Email')" prop="Email">
          <el-input v-model="temp.Email" placeholder="Email"/>
        </el-form-item>

        <el-form-item :label="$t('ContactPerson')" prop="ContactPerson">
          <el-input v-model="temp.ContactPerson" placeholder="ContactPerson"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

    <el-dialog :visible.sync="dialogPvVisible" title="Reading statistics">
      <el-table :data="pvData" border fit highlight-current-row style="width: 100%">
        <el-table-column prop="key" label="Channel"/>
        <el-table-column prop="pv" label="Pv"/>
      </el-table>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogPvVisible = false">{{ $t('table.confirm') }}</el-button>
      </span>
    </el-dialog>

  </div>
</template>

<script>
import { getCustomers, fetchPv, createCustomer, updateCustomer } from '@/api/sales'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination

export default {
  name: 'Customer',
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
      tableKey: 0,
      list: null,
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
      importanceOptions: [1, 2, 3],
      sortOptions: [{ label: 'ID Ascending', key: '+id' }, { label: 'ID Descending', key: '-id' }],
      statusOptions: ['published', 'draft', 'deleted'],
      showReviewer: false,
      temp: {
        id: undefined,
        importance: 1,
        remark: '',
        timestamp: new Date(),
        title: '',
        type: '',
        status: 'published'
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
    this.getCustomer()
  },
  methods: {
    getCustomer() {
      this.loading = false
      getCustomers().then(response => {
        console.log(response.data.Items)
        this.list = response.data.Items
        this.total = response.data.Count
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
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
          // var data1='{"value":{"SalesOrderName":null,"BranchId":"1","CustomerId":"1","OrderDate":"2018-10-30T07:00:00.000Z","DeliveryDate":"2018-10-31T07:00:00.000Z","SalesTypeId":"1","CurrencyId":"0","CustomerRefNumber":"324","Freight":2},"table":null,"action":"insert","antiForgery":"","params":{}}'
          var data = '{ "value":{"CustomerName":"' + this.temp.CustomerName + '","CustomerTypeId":"' + this.temp.CustomerTypeId + '","Address":"' + this.temp.Address + '","City":"' + this.temp.City + '","State":"' + this.temp.State + '","ZipCode":"' + this.temp.ZipCode + '","Phone":"' + this.temp.Phone + '","Email":"' + this.temp.Email + '","ContactPerson":"' + this.temp.ContactPerson + '"},"table":null,"action":"insert","antiForgery":"","params":{}}'
          createCustomer(data).then(() => {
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
      this.temp.timestamp = new Date(this.temp.timestamp)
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
          // var data1 = '{"value":{"CustomerId":1,"CustomerName":"Hanari Carnes","CustomerTypeId":1,"Address":"Rua do Paço, 67","City":"aa","State":"aaa","ZipCode":"213","Phone":"3123","Email":"gddg@admin.com","ContactPerson":"43"},"action":"update","keyColumn":"CustomerId","key":1,"table":null,"antiForgery":"","params":{}}'
          var data = '{"value":{"CustomerId":' + tempData.CustomerId + ',"CustomerName":"' + tempData.CustomerName + '","CustomerTypeId":"' + tempData.CustomerTypeId + '","Address":"' + tempData.Address + '","City":"' + tempData.City + '","State":"' + tempData.State + '","ZipCode":"' + tempData.ZipCode + '","Phone":"' + tempData.Phone + '","Email":"' + tempData.Email + '","ContactPerson":"' + tempData.ContactPerson + '"},"action":"update","keyColumn":"CustomerId","key":' + tempData.CustomerId + ',"table":null,"antiForgery":"","params":{}}'
          updateCustomer(data).then(() => {
            for (const v of this.list) {
              if (v.CustomerId === this.temp.CustomerId) {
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
