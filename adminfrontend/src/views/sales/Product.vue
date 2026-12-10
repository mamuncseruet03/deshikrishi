<template>
  <div class="app-container">
<!--    <el-row :gutter="40" class="panel-group">-->
<!--      <el-col :xs="12" :sm="12" :lg="8" class="card-panel-col">-->
<!--        <div class="card-panel">-->
<!--          <div class="card-panel-icon-wrapper">-->
<!--            <img src="./../../assets/total_amount.png" alt="">-->
<!--          </div>-->
<!--          <div class="card-panel-description">-->
<!--            <div class="card-panel-text">Total Buying</div>-->
<!--            <count-to :start-val="0" :end-val="extra.total_buying_price" :duration="1600" class="card-panel-num"/>-->
<!--          </div>-->
<!--        </div>-->
<!--      </el-col>-->
<!--      <el-col :xs="12" :sm="12" :lg="8" class="card-panel-col">-->
<!--        <div class="card-panel">-->
<!--          <div class="card-panel-icon-wrapper ">-->
<!--            <img src="./../../assets/total_amount.png" alt="">-->
<!--          </div>-->
<!--          <div class="card-panel-description">-->
<!--            <div class="card-panel-text">Total Selling</div>-->
<!--            <count-to :start-val="0" :end-val="extra.total_selling_price" :duration="1200" class="card-panel-num"/>-->
<!--          </div>-->
<!--        </div>-->
<!--      </el-col>-->
<!--      <el-col :xs="12" :sm="12" :lg="8" class="card-panel-col">-->
<!--        <div class="card-panel">-->
<!--          <div class="card-panel-icon-wrapper">-->
<!--            <img src="./../../assets/total_amount.png" alt="">-->
<!--          </div>-->
<!--          <div class="card-panel-description">-->
<!--            <div class="card-panel-text"> MRP</div>-->
<!--            <count-to :start-val="0" :end-val="extra.total_mrp" :duration="3200" class="card-panel-num"/>-->
<!--          </div>-->
<!--        </div>-->
<!--      </el-col>-->
<!--    </el-row>-->
    <div class="filter-container" style="float: right;">
      <span class="filter-item">Select Marchant: </span>
      <el-select  v-model="searchmerchant" placeholder="Select Merchant" class="filter-item" @change="getProduct(1)">
            <el-option
              v-for="item in merchanttofilter"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
      <el-input :placeholder="$t('Search here')" v-model="search" style="width: 200px;" class="filter-item" />
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-search" @click="getProduct()">Search</el-button>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-search" @click="ClearSearch()">Clear Search</el-button>
      <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-plus" @click="handleCreate">Add Product</el-button>
<!--      <el-button v-waves :loading="downloadLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">{{ $t('table.export') }}</el-button>-->
    </div>
<!--    {{ fileList }}-->
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list.data"
      border
      fit
      show-summary
      highlight-current-row
      style="width: 100%;"
      @sort-change="sortChange">
      <el-table-column :label="$t('Product Name')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Product Category')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.category.name }}</span>
        </template>
      </el-table-column>
      <el-table-column v-if="!searchmerchant" :label="$t('Merchant')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.merchant.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Barcode')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.barcode }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Description')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.description }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Buying Price')" min-width="150px" prop="buying_price">
        <template slot-scope="scope">
          <span>{{ scope.row.buying_price }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Selling Price')" min-width="150px" prop="selling_price">
        <template slot-scope="scope">
          <span>{{ scope.row.selling_price }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('MRP')" min-width="150px" prop="mrp">
        <template slot-scope="scope">
          <span>{{ scope.row.mrp }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Expired date')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.expired_date }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Thumbnail')" min-width="250px">
        <template slot-scope="scope">
          <img :src="scope.row.thumbnail" alt="thumbnail" height="70" width="200">
        </template>
      </el-table-column>
      <el-table-column :label="$t('table.actions')" align="center" width="180px" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
          <el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination :data="list" style="float:right;margin-top: 15px;" @pagination-change-page="getProduct"/>

    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="180px" style="width: 400px; margin-left:50px;">
        <!--{{temp}}-->
        <!--{{temp.unit_of_measure_id}}-->
        <el-form-item :label="$t('table.id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>
        <el-form-item :label="$t('Merchant')" prop="merchant_id">
          <el-select v-model="temp.merchant_id" placeholder="Select Merchant" style="width: 100%" @change="filterCategory(temp.merchant_id)">
            <el-option
              v-for="item in shops"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Category')" prop="category_id">
          <el-select v-model="selectedcatagory" placeholder="Select Category" style="width: 100%" @change="temp.category_id=selectedcatagory">
            <el-option
              v-for="item in filteredCategories"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('Product Name')" prop="name">
          <el-input v-model="temp.name" placeholder="Product Name"/>
        </el-form-item>
        <el-form-item :label="$t('Barcode')" prop="barcode">
          <el-input v-model="temp.barcode" placeholder="Barcode"/>
        </el-form-item>
        <el-form-item :label="$t('Description')" prop="description">
          <el-input v-model="temp.description" placeholder="Description"/>
        </el-form-item>
        <el-form-item :label="$t('Buying Price')" prop="buying_price">
          <el-input v-model="temp.buying_price" type="number" placeholder="Buying Price"/>
        </el-form-item>
        <el-form-item :label="$t('Selling Price')" prop="selling_price">
          <el-input v-model="temp.selling_price" type="number" placeholder="Selling Price"/>
        </el-form-item>
        <el-form-item :label="$t('MRP')" prop="mrp">
          <el-input v-model="temp.mrp" type="number" placeholder="MRP"/>
        </el-form-item>
        <el-form-item :label="$t('Expired Date')" prop="expired_date" style="width: 100%">
          <el-date-picker
            v-model="temp.expired_date"
            class="remove-dot"
            type="date"
            aria-required="true"
            value-format="yyyy-MM-dd"
            placeholder="Expired Date"/>
        </el-form-item>
        <el-form-item :label="$t('Thumbnail')" prop="thumbnail">
          <el-upload
            :auto-upload="false"
            class="upload-demo"
            ref="upload"
            action="https://jsonplaceholder.typicode.com/posts/"
            :show-file-list="true"
            :on-change="handleCreateFile"
            :on-success="handleCreateFile"
          >
            <el-button type="primary" size="mini" style="width: 120px;">Click to Upload <i class="el-icon-upload el-icon-right"></i></el-button>
          </el-upload>
        </el-form-item>
        <el-form-item :label="$t('Product Image_1')" prop="thumbnail">
          <el-upload
            :auto-upload="false"
            class="upload-demo"
            ref="upload"
            action="https://jsonplaceholder.typicode.com/posts/"
            :show-file-list="true"
            :on-change="handleCreateFile_1"
            :on-success="handleCreateFile_1"
          >
            <el-button type="primary" size="mini" style="width: 120px;">Click to Upload <i class="el-icon-upload el-icon-right"></i></el-button>
          </el-upload>
        </el-form-item>
        <el-form-item :label="$t('Product Image_2')" prop="thumbnail">
          <el-upload
            :auto-upload="false"
            class="upload-demo"
            ref="upload"
            action="https://jsonplaceholder.typicode.com/posts/"
            :show-file-list="true"
            :on-change="handleCreateFile_2"
            :on-success="handleCreateFile_2"
          >
            <el-button type="primary" size="mini" style="width: 120px;">Click to Upload <i class="el-icon-upload el-icon-right"></i></el-button>
          </el-upload>
        </el-form-item>
        <el-form-item :label="$t('Product Image_3')" prop="thumbnail">
          <el-upload
            :auto-upload="false"
            class="upload-demo"
            ref="upload"
            action="https://jsonplaceholder.typicode.com/posts/"
            :show-file-list="true"
            :on-change="handleCreateFile_3"
            :on-success="handleCreateFile_3"
          >
            <el-button type="primary" size="mini" style="width: 120px;">Click to Upload <i class="el-icon-upload el-icon-right"></i></el-button>
          </el-upload>
        </el-form-item>
        <el-form-item :label="$t('Product Image_4')" prop="thumbnail">
          <el-upload
            :auto-upload="false"
            class="upload-demo"
            ref="upload"
            action="https://jsonplaceholder.typicode.com/posts/"
            :show-file-list="true"
            :on-change="handleCreateFile_4"
            :on-success="handleCreateFil_4"
          >
            <el-button type="primary" size="mini" style="width: 120px;">Click to Upload <i class="el-icon-upload el-icon-right"></i></el-button>
          </el-upload>
        </el-form-item>
        <el-form-item :label="$t('Product Image_5')" prop="thumbnail">
          <el-upload
            :auto-upload="false"
            class="upload-demo"
            ref="upload"
            action="https://jsonplaceholder.typicode.com/posts/"
            :show-file-list="true"
            :on-change="handleCreateFile_5"
            :on-success="handleCreateFile_5"
          >
            <el-button type="primary" size="mini" style="width: 120px;">Click to Upload <i class="el-icon-upload el-icon-right"></i></el-button>
          </el-upload>
        </el-form-item>
<!--        <el-form-item :label="$t('Product Image')" prop="product_image">-->
<!--          <el-upload-->
<!--            :auto-upload="false"-->
<!--            class="upload-demo"-->
<!--            ref="upload"-->
<!--            action="https://jsonplaceholder.typicode.com/posts/"-->
<!--            multiple-->
<!--            :limit="2"-->
<!--            :on-exceed="handleExceed"-->
<!--            :show-file-list="true"-->
<!--            :on-change="handleCreateMultipleFile"-->
<!--            :on-success="handleCreateMultipleFile"-->
<!--            :file-list="fileList">-->
<!--            <el-button type="primary" size="mini" style="width: 120px;">Click to Upload <i class="el-icon-upload el-icon-right"></i></el-button>-->
<!--          </el-upload>-->
<!--        </el-form-item>-->
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>
import { getProductCategories, getMerchants, getAllMerchant } from '@/api/sales'
import { getProduct, createProduct, updateProduct, deleteProduct } from '@/api/inventory'
import waves from '@/directive/waves' // Waves directive
import CountTo from 'vue-count-to'
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'

export default {
  name: 'Product',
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
      search: '',
      tableKey: 0,
      extra: {
        total_buying_price: 0,
        total_selling_price: 0,
        total_mrp: 0
      },
      salesInvoiceConfigList: null,
      purchaseConfigList: null,
      categories: [],
      filteredCategories: [],
      shops:[],
      merchants: [],
      searchmerchant:null,
      merchanttofilter:[],
      selectedcatagory:null,
      files: {
        file: null,
        file1: null,
        file2: null,
        file3: null,
        file4: null,
        file5: null,
        files: []
      },
      image: [],
      fileList: [],
      list: {},
      total: 0,
      listLoading: true,
      listQuery: {
        page: 1,
        limit: 10,
        importance: undefined,
        title: undefined,
        type: undefined,
        sort: '+ProductId'
      },
      importanceOptions: [1, 2, 3],
      sortOptions: [{ label: 'ID Ascending', key: '+ProductId' }, { label: 'ID Descending', key: '-ProductId' }],
      statusOptions: ['published', 'draft', 'deleted'],
      showReviewer: false,
      temp: {
        category_id: null,
        details: [{}]
      },
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit Product',
        create: 'Create Product'
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
        // barcode: [{ required: true, message: 'Barcode is required', trigger: 'blur' }],
        description: [{ required: true, message: 'Description is required', trigger: 'blur' }],
        buying_price: [{ required: true, message: 'Buying price is required', trigger: 'blur' }],
        selling_price: [{ required: true, message: 'Selling price is required', trigger: 'blur' }],
        category_id: [{ required: true, message: 'Category is required', trigger: 'blur' }],
        mrp: [{ required: true, message: 'MRP is required', trigger: 'blur' }],
        expired_date: [{ required: true, message: 'Expired Date is required', trigger: 'blur' }],
        merchant_id: [{ required: true, message: 'Warehouse is required', trigger: 'blur' }]
      },
      downloadLoading: false
    }
  },
  computed: {
    // filterProducts: function() {
    //   return this.list.product.filter((item) => {
    //     return item.name.toLowerCase().match(this.search.toLowerCase())
    //   })
    // }
  },
  created() {
    this.getProduct()
    this.getProductCategories()
    this.getMerchants()
  },
  mounted: function() {
  },
  methods: {
    handleCreateFile(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file = file.raw
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateFile_5(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file5 = file.raw
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateFile_1(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file1 = file.raw
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateFile_2(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file2 = file.raw
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateFile_3(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file3 = file.raw
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateFile_4(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file4 = file.raw
      // console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    // handleCreateMultipleFile(file, fileList) {
    //   // this.file = URL.createObjectURL(file.raw)
    //   // this.files.file = file.raw
    //   this.fileList = fileList
    //   let fileRaws = []
    //   for (let file of this.fileList){
    //     fileRaws.push(file.raw)
    //   }
    //   this.files.files = fileRaws
    //   // if (this.fileList.length > 0) {
    //   //   for (let file of this.fileList) {
    //   //     this.image.push(file.raw)
    //   //   }
    //   //   // fileName.join(", ")
    //   // }
    //   // console.log('fileeeeeeeeeeeeesList',this.fileList)
    //   console.log('file name',this.files.files)
    // },
    // handleExceed(files, fileList) {
    //   this.$message.warning(`The limit is 2, you selected ${files.length} files this time, add up to ${files.length + fileList.length} totally`)
    // },
    getProductCategories(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.listLoading = true
      getProductCategories(page, this.search).then(response => {
        console.log('product category=>',response.data.data)
        this.categories = response.data.data.productCategory.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getMerchants() {
      this.loading = true
      getAllMerchant().then(response => {
        this.merchants = response.data.data
        var helpingmerchantvar = {...this.merchants}
        var key = 0, key2=0;
        var a = {id:null, name:"ALL Merchant"}
        this.merchanttofilter[key]= a
        for(var k in helpingmerchantvar){
          if(helpingmerchantvar[k].type=="shop"){
            key++
            this.merchanttofilter[key] = helpingmerchantvar[k]
            this.shops[key2] = helpingmerchantvar[k]
            key2++
          }
        }
        console.log('marchant datas', this.merchants,this.merchanttofilter)
        /*setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000)*/
      })
    },
    handleCreateFil_4(){},
    filterCategory(id) {
      this.temp.category_id=null
      this.selectedcatagory=null
      console.log('merchant id',id)
      const result = this.categories.filter(element => element.merchant_id === id)
      console.log('result id',result)
      this.filteredCategories = result;

    },
    getProduct(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.listLoading = true
      var serchvar = this.search;
      if(this.searchmerchant){serchvar = '&merchant_id='+this.searchmerchant }
      getProduct(page, serchvar).then(response => {
        this.list = response.data.data.product
        console.log('product=>',this.list)
        // this.extra = response.data.extra
        this.listLoading = false
        setTimeout(() => {
        }, 12.5 * 1000)
      })
    },
    ClearSearch() {
      this.search = ''
      this.getProduct()
    },
    handleFilter() {
      this.listQuery.page = 1
      this.getProduct()
    },
    sortChange(data) {
      const { prop, order } = data
      if (prop === 'ProductId') {
        this.sortByID(order)
      }
    },
    sortByID(order) {
      if (order === 'ascending') {
        this.listQuery.sort = '+ProductId'
      } else {
        this.listQuery.sort = '-ProductId'
      }
      this.handleFilter()
    },
    resetTemp() {
      this.temp = {
      }
    },
    handleCreate() {
      this.resetTemp()
      // console.log('add product')
      this.dialogStatus = 'create'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    createData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          const formData = new FormData()
          formData.append('thumbnail', this.files.file)
          // for (let file of this.fileList) {
          //   this.files.files.push(file.raw)
          //   // formData.append('product_image', image)
          // }
          formData.append('product_image1', this.files.file1)
          formData.append('product_image2', this.files.file2)
          formData.append('product_image3', this.files.file3)
          formData.append('product_image4', this.files.file4)
          formData.append('product_image5', this.files.file5)
          formData.append('name', this.temp.name)
          formData.append('barcode', this.temp.barcode)
          formData.append('description', this.temp.description)
          formData.append('buying_price', this.temp.buying_price)
          formData.append('selling_price', this.temp.selling_price)
          formData.append('mrp', this.temp.mrp)
          formData.append('expired_date', this.temp.expired_date)
          formData.append('category_id', this.temp.category_id)
          formData.append('merchant_id', this.temp.merchant_id)
          createProduct(formData).then(() => {
            console.log('dataaaaaaa',formData)
            this.fileList = null
            this.getProduct()
            this.dialogFormVisible = false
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
      console.log('product lsdfdf',row)
      this.temp = Object.assign({}, row) // copy obj
      console.log('update data',this.temp)
      this.selectedcatagory = this.temp.category_id
      const result = this.categories.filter(element => element.merchant_id === this.temp.merchant_id)
      this.filteredCategories = result;
      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          const formData = new FormData()
          formData.append('thumbnail', this.files.file)
          // for (let i = 0; i < this.files.files.length; i++) {
          //   const file = this.files.files[i]
          //   console.log('multiple data', file)
          //   formData.append('product_image[' + i + ']', file)
          // }
          // formData.append('product_image', this.files.files)
          formData.append('name', this.temp.name)
          formData.append('barcode', this.temp.barcode)
          formData.append('description', this.temp.description)
          formData.append('buying_price', this.temp.buying_price)
          formData.append('selling_price', this.temp.selling_price)
          formData.append('mrp', this.temp.mrp)
          formData.append('expired_date', this.temp.expired_date)
          formData.append('category_id', this.temp.category_id)
          formData.append('merchant_id', this.temp.merchant_id)
          updateProduct(formData, this.temp.id).then(() => {
            this.getProduct()
            this.dialogFormVisible = false
            this.$notify({
              title: 'Saved',
              message: 'Successfully Updated',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    },
    handleDelete(row) {
      // console.log('delete',row)
      deleteProduct(row.id).then(() => {
        this.getProduct()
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
    // handleFetchPv(pv) {
    //   fetchPv(pv).then(response => {
    //     this.pvData = response.data.pvData
    //     this.dialogPvVisible = true
    //   })
    // },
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
