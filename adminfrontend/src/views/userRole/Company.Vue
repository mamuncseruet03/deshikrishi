<template>
  <div class="app-container">
    <div class="filter-container">
<!--      :disabled="company !== null"-->
      <el-button class="wrapper-userRole-company"><el-button :disabled="company !== null" class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-plus" @click="handleCreate"> Company</el-button></el-button>
    </div>
    <el-table
    class="wrapper-userRole-company"
      v-loading="listLoading"
      :key="tableKey"
      :data="company"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('Name')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.company_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Email')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.company_email }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Address')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.company_address }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Phone')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.company_phone }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Description')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.company_description }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Logo')" min-width="150px">
        <template slot-scope="scope">
          <img :src="scope.row.company_logo" alt="company logo" height="70" width="200">
        </template>
      </el-table-column>
      <el-table-column :label="$t('table.actions')" align="center" min-width="70px">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" icon="el-icon-edit" @click="handleUpdate(scope.row)">Update</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog
      :title="textMap[dialogStatus]"
      :visible.sync="dialogFormVisible"
      width="40%"
    >
      <form>
        <div class="form-group">
          <label>Name</label>
          <input v-model="temp.company_name" type="text" name="name" class="form-control">
        </div>
        <div class="form-group">
          <label>Email</label>
          <input v-model="temp.company_email" type="email" name="emil" class="form-control">
        </div>
        <div class="form-group">
          <label>Description</label>
          <input v-model="temp.company_description" type="text" name="description" class="form-control">
        </div>
        <div class="form-group">
          <label>Address</label>
          <textarea v-model="temp.company_address" name="address" class="form-control">
          </textarea>
        </div>
        <div class="form-group">
          <label>Upload Photo</label>
          <input id="file" ref="file" type="file" class="form-control" @change="onChangeFileUpload">
        </div>
        <span slot="footer" class="dialog-footer">
          <el-button type="danger" @click="dialogFormVisible = false">Cancel</el-button>
          <el-button type="primary" @click="dialogStatus==='create'?createData():updateData()">Save</el-button>
        </span>
      </form>
    </el-dialog>
  </div>
</template>
<script>
import { getCompany, createCompany, updateCompany } from '@/api/userRole'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'

export default {
  name: 'UnitOfMeasure',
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
      company: null,
      listLoading: true,
      temp: {
      },
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit',
        create: 'Create'
      },
      rules: {
        name: [{ required: true, message: 'Name is required', trigger: 'change' }],
        email: [{ required: true, message: 'email is required', trigger: 'change' }]
      },
      downloadLoading: false
    }
  },
  created() {
    this.getCompany()
  },
  methods: {
    createData() {
      const formData = new FormData()
      formData.append('file', this.file)
      formData.append('name', this.temp.company_name)
      formData.append('email', this.temp.company_email)
      formData.append('address', this.temp.company_address)
      formData.append('phone', this.temp.company_phone)
      formData.append('description', this.temp.company_description)
      this.listLoading = true
      createCompany(formData).then(response => {
        this.getCompany()
        setTimeout(() => {
          this.dialogFormVisible = false
          this.$notify({
            title: 'Success',
            message: 'Successfully Added',
            type: 'success',
            duration: 2000
          })
          this.listLoading = false
          window.location.reload()
        }, 1.5 * 1000)
      })
    },
    onChangeFileUpload() {
      this.file = this.$refs.file.files[0]
      console.log('ssssssssssss',this.file)
    },
    getCompany() {
      this.loading = false
      getCompany().then(response => {
        this.company = response.data.data
        // console.log('sdfsdfsdfsdfd')
        // console.log(this.company)
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    resetTemp() {
      this.temp = {
      }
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
    handleCreate() {
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateData() {
      const formData = new FormData()
      formData.append('file', this.file)
      formData.append('id', this.temp.id)
      formData.append('name', this.temp.company_name)
      formData.append('email', this.temp.company_email)
      formData.append('address', this.temp.company_address)
      formData.append('phone', this.temp.company_phone)
      formData.append('description', this.temp.company_description)
      this.listLoading = true
      console.log('from data',formData)
      updateCompany(formData).then(response => {
        this.getCompany()
        setTimeout(() => {
          this.dialogFormVisible = false
          this.$notify({
            title: 'Success',
            message: 'Successfully Added',
            type: 'success',
            duration: 2000
          })
          this.listLoading = false
          window.location.reload()
        }, 1.5 * 1000)
      })
    },
    handleUpdate(row) {
      console.log('sssssssssss')
      console.log(row)
      this.temp = Object.assign({}, row) // copy obj
      console.log(this.temp)
      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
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

<style scoped>
.wrapper-userRole-company{
  padding: 15px 15px 5px 5px;
    background-color: #fff;
    border-radius: 15px;
    box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
    transition: all .3s cubic-bezier(0,0,.5,1);
}
.wrapper-userRole-company:hover{
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01,1.01,1.01);
}
</style>

