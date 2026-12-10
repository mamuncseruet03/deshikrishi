<template>
  <div class="app-container">
<!--    {{ this.$store.getters.roles.includes('super_admin') }}-->
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('Product')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
<!--      <el-table-column :label="$t('Available Quantity')" min-width="150px">-->
<!--        <template slot-scope="scope">-->
<!--          <span>{{ scope.row.available_qty }}</span>-->
<!--        </template>-->
<!--      </el-table-column>-->
      <el-table-column :label="$t('MRP')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.mrp }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Expire Dates')" min-width="150px">
        <template slot-scope="scope">
          <el-tag v-for="detail in scope.row.details" :key="detail.id" type="success">{{ detail.expire_date }}</el-tag>
<!--          <span>{{ scope.row.Details[0].expire_date }}</span>-->
        </template>
      </el-table-column>
      <el-table-column :label="$t('Detail')" min-width="150px">
        <template slot-scope="scope">
          <el-button type="primary" plain @click="handleDetails(scope.row.details)">View More</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog :visible.sync="dialogFormVisible" title="Detail" width="80%">
      <el-table
        v-loading="listLoading"
        :key="tableKey"
        :data="temp.details"
        border
        fit
        highlight-current-row
        style="width: 100%;"
        @sort-change="sortChange">
        <el-table-column :label="$t('Product')" min-width="150px">
          <template slot-scope="scope">
            <span>{{ scope.row.product.name }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Quantity')" min-width="150px">
          <template slot-scope="scope">
            <span>{{ scope.row.qty }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('MRP')" min-width="150px">
          <template slot-scope="scope">
            <span>{{ scope.row.mrp }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Lot')" min-width="150px">
          <template slot-scope="scope">
            <span>{{ scope.row.lot }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Branch')" min-width="150px">
          <template slot-scope="scope">
            <span>{{ scope.row.branch.name }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Warehouse')" min-width="150px">
          <template slot-scope="scope">
            <span>{{ scope.row.warehouse.name }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Expire Date')" min-width="150px">
          <template slot-scope="scope">
            <el-tag type="success">{{ scope.row.expire_date }}</el-tag>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">Close</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { getListsNByDate } from '@/api/purchase'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination

export default {
  name: 'UnitOfMeasure',
  components: { Pagination },
  directives: { waves },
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
        details: []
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
        title: [{ required: true, message: 'title is required', trigger: 'change' }],
        type: [{ required: true, message: 'type is required', trigger: 'change' }],
        timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }]
      },
      downloadLoading: false
    }
  },
  created() {
    this.getNotifications()
  },
  methods: {
    getNotifications() {
      this.listLoading = false
      getListsNByDate().then(response => {
        this.list = response.data.data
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
    handleDetails(details) {
      this.resetTemp()
      this.dialogFormVisible = true
      this.temp.details = details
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
          updateRole(this.temp, this.temp.id).then(() => {
            this.getRoles()
            this.dialogFormVisible = false
            this.$notify({
              title: 'Success',
              message: 'Successfully Updated',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    handleDelete(row) {
      this.$notify({
        title: 'Success',
        message: 'Successfully deleted',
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
