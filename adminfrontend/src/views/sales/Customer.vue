<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input v-model="search" placeholder="Enter Customer Name" style="width: 200px;" class="filter-item"/>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-search" @click="getCustomers()">Search</el-button>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-search" @click="ClearSearch()">Clear Search</el-button>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-plus" @click="handleCreate">Add Customer</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list.data"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('table.id')" prop="id" sortable="custom" align="center" width="65">
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Customer Name')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Merchant Name')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.merchant.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Address') " min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.address }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Discount Amount')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.discountAmount }}%</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('City')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.city }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('State')" min-width="250px">
        <template slot-scope="scope">
          <span v-if="scope.row.state !=='undefined' && scope.row.state !=='null'">{{ scope.row.state }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('ZipCode')" min-width="200px">
        <template slot-scope="scope">
          <span v-if="scope.row.zipcode !=='undefined' && scope.row.zipcode !=='null'">{{ scope.row.zipcode }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Phone')" min-width="200px">
        <template slot-scope="scope">
          <span>{{ scope.row.phone }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Email')" min-width="200px">
        <template slot-scope="scope">
          <span v-if="scope.row.email !=='undefined' && scope.row.email !=='null'">{{ scope.row.email }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Contact Person')" min-width="250px">
        <template slot-scope="scope">
          <span v-if="scope.row.contact_person !=='undefined' && scope.row.contact_person !=='null'">{{ scope.row.contact_person }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
          <el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination :data="list" :limit="10" style="float:right;margin-top: 15px;" @pagination-change-page="getCustomers"/>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="160px" style="width: 400px; margin-left:50px;">
        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>
        <el-form-item :label="$t('Merchant')" prop="merchant_id">
          <el-select v-model="temp.merchant_id" placeholder="Select Merchant" style="width: 100%">
            <el-option
              v-for="item in merchants"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Customer Name')" prop="name">
          <el-input v-model="temp.name" placeholder="Customer Name"/>
        </el-form-item>
        <el-form-item :label="$t('Address')" prop="address">
          <el-input v-model="temp.address" placeholder="Address"/>
        </el-form-item>
        <el-form-item :label="$t('City')" prop="city">
          <el-input v-model="temp.city" placeholder="City"/>
        </el-form-item>
        <el-form-item :label="$t('State')" prop="State">
          <el-input v-model="temp.state" placeholder="State"/>
        </el-form-item>
        <el-form-item :label="$t('ZipCode')" prop="ZipCode">
          <el-input v-model="temp.zipcode" placeholder="ZipCode"/>
        </el-form-item>
        <el-form-item :label="$t('Phone')" prop="phone">
          <el-input v-model="temp.phone" placeholder="Phone"/>
        </el-form-item>
        <!--{{temp.email}}-->
        <el-form-item :label="$t('Email')" prop="email">
          <el-input v-model="temp.email" placeholder="Email"/>
        </el-form-item>
        <el-form-item :label="$t('Contact Person')" prop="ContactPerson">
          <el-input v-model="temp.contact_person" placeholder="Contact Person"/>
        </el-form-item>
        <el-form-item :label="$t('Discount Amount')" prop="discountAmount">
          <el-input v-model="temp.discountAmount" type="number" placeholder="Discount Amount"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>
import { getCustomers, getMerchants, fetchPv, createCustomer, updateCustomer, deleteCustomer } from '@/api/sales'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'

export default {
  name: 'Customer',
  components: { pagination },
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
      search: '',
      list: {},
      merchants: [],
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
        discountAmount: 0
      },
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit Customer',
        create: 'Create Customer'
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }],
        name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
        address: [{ required: true, message: 'Address is required', trigger: 'blur' }],
        merchant_id: [{ required: true, message: 'Type is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  computed: {
    // filterCustomers: function() {
    //   return this.list.data.filter((item) => {
    //     return item.name.toLowerCase().match(this.search.toLowerCase())
    //   })
    // }
  },
  created() {
    this.getCustomers()
    this.getMerchants()
  },
  methods: {
    getMerchants() {
      this.loading = true
      getMerchants().then(response => {
        this.merchants = response.data.data
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getCustomers(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.listLoading = true
      getCustomers(page, this.search).then(response => {
        console.log('customer=>',response.data.data)
        this.list = response.data.data.customer
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    ClearSearch() {
      this.search = ''
      this.getCustomers()
    },
    handleFilter(name) {
      var filter = []
      this.list.customer.map(function(customer) {
        if (customer.name.toLowerCase().includes(name.toLowerCase())) {
          filter.push(customer)
          return customer
        }
      })
      this.list.customer = filter
      console.log(filter)
      // console.log('this.list.customer[0].name.includes(\'Lazz Pharma ( Counter 1)\')',this.list.customer[0].name.includes('Laz'))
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
        discountAmount: 0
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
          createCustomer(this.temp).then(() => {
            this.getCustomers()
            this.dialogFormVisible = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Saved ',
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
          updateCustomer(this.temp, this.temp.id).then(() => {
            this.getCustomers()
            this.dialogFormVisible = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Saved ',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    handleDelete(row) {
      deleteCustomer(row.id).then(() => {
        this.getCustomers()
        this.$notify({
          title: 'Delete',
          message: 'Successfully Deleted',
          type: 'success',
          duration: 2000
        })
      })
      // const index = this.list.indexOf(row)
      // this.list.splice(index, 1)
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
