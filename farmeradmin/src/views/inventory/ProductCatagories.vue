<template>
  <div class="app-container">
    <h1 class="contents-header__title">{{ $t('inventoryProductCatagories.header_title') }}</h1>
    <p class="contents-header__text" style=" margin-bottom: 15px;">{{ $t('inventoryProductCatagories.header_tag') }}</p>
    <!-- <div class="filter-container">
      <el-input v-model="search" :placeholder="$t('inventoryProductCatagories.placeholder_title')" style="width: 200px;" class="filter-item"/>
      <el-button class="filter-item" style="margin-left: 10px; backgrou;"  icon="el-icon-search" @click="getProductCategories()">{{ $t('inventoryProductCatagories.search') }}</el-button>
      <el-button class="filter-item" style="margin-left: 10px; background-color: #00b12c; color: white;"  icon="el-icon-search" @click="ClearSearch()">{{ $t('inventoryProductCatagories.clear_search') }}</el-button>
      <el-button v-if="is_cat_editable" class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-plus" @click="handleCreate">Add Category</el-button>
    </div> -->

    <div>
      <el-button v-if="is_cat_editable" class="background_color_button" style="color: white;" @click="addparentcategory()">
        {{ $t('inventoryProductCatagories.AddParentCategory') }}</el-button>
      <el-tree style="margin-top: 10px;" :data="categories" node-key="id" :expand-on-click-node="false"
        :render-content="renderContent">


        <!-- <span class="custom-tree-node" slot-scope="{ node, data }">
          <span>{{ node.label }}</span>
          <span style="padding-left:10px;"></span>
          <span>
            <el-button v-if="is_cat_editable" :disabled="working" type="text" size="mini" @click="() => append(data)">
              Add
            </el-button>
            <el-button v-if="is_cat_editable" :disabled="working" type="text" size="mini" @click="() => edit(data)">
              Edit
            </el-button>
            <el-button v-if="is_cat_editable" :disabled="working" type="text" size="mini"
              @click="() => remove(node, data)">
              Remove
            </el-button>
          </span>



        </span> -->
      </el-tree>
    </div>




    <!-- <el-table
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
      <el-table-column :label="$t('Name')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Description')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.description }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('table.actions')" align="center" width="230" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleUpdate(scope.row)">{{ $t('table.edit') }}</el-button>
          <el-button type="danger" size="mini" @click="handleDelete(scope.row)">{{ $t('table.delete') }}</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination :data="list" :limit="10" style="float:right;margin-top: 15px;" @pagination-change-page="getProductCategories"/> -->
    <!-- <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form ref="dataForm" :rules="rules" :model="temp" label-position="left" label-width="160px" style="width: 400px; margin-left:50px;">
        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="temp.id" placeholder="id"/>
        </el-form-item>
        <el-form-item :label="$t('Merchant')" prop="merchant_id" hidden>
          <el-input v-model="temp.merchant_id" placeholder="id"/>
        </el-form-item>  
        <el-form-item :label="$t('Name')" prop="name">
          <el-input v-model="temp.name" placeholder="Name"/>
        </el-form-item>
        <el-form-item :label="$t('Description')" prop="description">
          <el-input v-model="temp.description" placeholder="Description"/>
        </el-form-item>
        <el-button type="primary" size="mini" style="width: 120px;float: right;" @click='handleAddAttribute(temp.atributes)'>Add / Remove Atribute <i class="el-icon-document-add"></i></el-button>
          <el-table v-loading="listLoading2" :data="temp.attributes" height="250" style="width: 100%">
            <el-table-column label="Name" width="180"><template slot-scope="scope"><span>{{ scope.row.attribute_name}}</span></template></el-table-column>
            <el-table-column prop="attrribute_value" label="Value" width="180"></el-table-column>
            <el-table-column prop="id" label="ID"></el-table-column>
          </el-table>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="dialogStatus==='create'?createData():updateData()">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="dialogAAStatus" :visible.sync="dialogAddAttributeVisible">
      <el-form ref="dataForm2" :rules="rules2" :model="temp2" label-position="left" label-width="180px" style="width: 400px; margin-left:50px;">
        <el-form-item :label="$t('Attribute')" prop="selectattribute_id">
            <el-select v-model="selectedAttributes"  multiple placeholder="Select attribute" style="width: 100%">
              <el-option
                v-for="item in atributes"
                :key="item.id"
                :label="item.name + ' : '+item.value"
                :value="item.id"/>
            </el-select>
          </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogAddAttributeVisible = false">{{ $t('table.cancel') }}</el-button>
        <el-button type="primary" @click="changeAttributes">{{ $t('table.confirm') }}</el-button>
      </div>
    </el-dialog>  -->
    <!-- <el-dialog  v-if="device!== 'mobile'" width="40%" :title="dialogCatname.title" :visible.sync="dialogCatname.visible">
      <el-form ref='dialogCatname' status-icon :model="dialogCatname" :rules="rules" label-position="left" label-width="120px"
        style="min-width: 260px; margin-left:50px;"
        >
        <el-form-item :label="$t('inventoryProductCatagories.CattegoryName')" prop="label" 
        >
          <el-input v-model="dialogCatname.label" :placeholder="$t('inventoryProductCatagories.AddCategoryName')" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button :disabled="working" @click="dialogCatname.visible = false">{{ $t('table.cancel') }}</el-button>
        <el-button :disabled="working" class="background_color_button"
          @click="dialogCatname.type === 'add' ? createCategory() : updateCategory()">{{ $t('table.confirm')
          }}</el-button>
      </div>
    </el-dialog> -->

    <el-dialog  v-if="device!== 'mobile'" width="40%" :title="dialogCatname.title" :visible.sync="dialogCatname.visible">
      <el-form ref='dialogCatname' status-icon :model="dialogCatname" :rules="rules" label-position="left" label-width="120px"
        style="min-width: 260px; margin-left:50px;"
        >
        <el-form-item :label="$t('inventoryProductCatagories.CattegoryName')" prop="label" 
        >
          <el-input v-model="dialogCatname.label" :placeholder="$t('inventoryProductCatagories.AddCategoryName')" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button class="el-button-is-plain" :disabled="working" @click="dialogCatname.visible = false">{{ $t('table.cancel') }}</el-button>
        <el-button :disabled="working" class="background_color_button"
          @click="dialogCatname.type === 'add' ? createCategory() : updateCategory()">{{ $t('table.confirm')
          }}</el-button>
      </div>
    </el-dialog>

   
      <!-- <el-dialog v-if="device == 'mobile'" width="90%" :title="dialogCatname.title" :visible.sync="dialogCatname.visible">
      <el-form ref="dialogCatname" status-icon :rules="rules" :model="dialogCatname" label-position="left" label-width="120px"
        style="min-width: 260px; margin-left:50px;">
        <el-form-item :label="$t('inventoryProductCatagories.CattegoryName')" prop="label">
          <el-input v-model="dialogCatname.label" :placeholder="$t('inventoryProductCatagories.AddCategoryName')" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button :disabled="working" @click="dialogCatname.visible = false">{{ $t('table.cancel') }}</el-button>
        <el-button :disabled="working" class="background_color_button"
          @click="dialogCatname.type === 'add' ? createCategory() : updateCategory()">{{ $t('table.confirm')
          }}</el-button>
      </div>
    </el-dialog> -->
  
    <el-dialog v-if="device == 'mobile'" width="90%" :title="dialogCatname.title" :visible.sync="dialogCatname.visible">
      <el-form ref="dialogCatname" status-icon :rules="rules" :model="dialogCatname" label-position="left" label-width="120px"
        style="min-width: 260px; margin-left:50px;">
        <el-form-item :label="$t('inventoryProductCatagories.CattegoryName')" prop="label">
          <el-input v-model="dialogCatname.label" :placeholder="$t('inventoryProductCatagories.AddCategoryName')" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button class="el-button-is-plain" :disabled="working" @click="dialogCatname.visible = false">{{ $t('table.cancel') }}</el-button>
        <el-button :disabled="working" class="background_color_button"
          @click="dialogCatname.type === 'add' ? createCategory() : updateCategory()">{{ $t('table.confirm')
          }}</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { getshopProductCategories, getProductCategories, createProductCategory, updateProductCategory, deleteProductCategory, getMerchants } from '@/api/sales'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import { getToken } from '@/utils/auth'
import { postJson } from '@/api/general'

export default {
  name: 'ProductCategory',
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
      Append: "hello",

      dialogCatname: {
        title: '',
        visible: false,
        label: '',
        type: 'add',
        node: {},
        data: {},
      },
      is_cat_editable: false,
      categories: [],
      working: false,
      listLoading2: false,
      atributes: [],
      selectedAttributes: [],
      selectedAttribute: null,
      dialogAddAttributeVisible: false,
      dialogAAStatus: '',
      dialgAAcreate: false,
      attributes: [],
      idwiseattributes: [],
      tableKey: 0,
      search: '',
      list: {},
      total: 0,
      merchants: [],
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
        id: undefined
      },
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit Product Category',
        create: 'Create Product Category'
      },
      categoryName:'',
      rules: {
        name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
        description: [{ required: true, message: 'Description is required', trigger: 'blur' }],
        merchant_id: [{ required: true, message: 'Merchant is required', trigger: 'change' }],

        label:[{ required: true, message: 'category name is required', trigger: 'blur' }]
      },
      catagory_query: {
        token: getToken(),
        search: '',
        page: null,
      },
      merchant: {
        id: null,
        name: null,
      },
      temp2: {},
      rules2: {},
      downloadLoading: false
    }
  },
  computed: {
    ...mapGetters([
      'device'
    ])
  },
  created() {
    this.getProductCategories()
    this.getattributes()
    //this.getMerchants()
  },
 
  methods: {
    createCategory() {
      var data = this.dialogCatname.data
      this.working = true
      var senddata = { token: this.merchant.email, merchant_id: this.merchant.id, label: this.dialogCatname.label, parent_id: data.id }
      console.log('category/add/merchant', senddata)
      //return
      postJson('category/add/merchant', senddata, null).then(res => {
        if (res.data.code != 200) { this.accessdeniedmessage() }
        else {
          var newchildcat = res.data.category
          const newChild = { id: newchildcat.id, label: this.dialogCatname.label, children: [] };
          if (!data.children) {
            this.$set(data, 'children', []);
          }
          data.children.push(newChild);
        }
        this.dialogCatname.visible = false
        this.working = false
      })

    },
    updateCategory() {
      if (this.dialogCatname.type == 'edit') {
        this.working = true
        var senddata = { token: this.merchant.email, merchant_id: this.merchant.id, label: this.dialogCatname.label, id: this.dialogCatname.data.id }
        console.log('category/update/merchant', senddata)
        //return
        postJson('category/update/merchant', senddata, null).then(res => {
          if (res.data.code != 200) { this.accessdeniedmessage(); }
          else {
            this.dialogCatname.data.label = this.dialogCatname.label
          }
          this.dialogCatname.visible = false
          this.working = false
        })
      }
      else {
        this.working = true
        var senddata = { token: this.merchant.email, merchant_id: this.merchant.id, label: this.dialogCatname.label }
        console.log('category/add/parent/merchant', { senddata })
        //return
        postJson('category/add/parent/merchant', senddata, null).then(res => {
          if (res.data.code != 200) { this.accessdeniedmessage() }
          else {
            this.categories.push({ ...res.data.category })
          }
          this.dialogCatname.visible = false
          this.working = false
        })
      }
    },
    accessdeniedmessage() {
      this.$notify({
        title: 'Error',
        message: 'Access Denied',
        type: 'warning',
        duration: 2000
      })
    },
    edit(data) {
      var previousname = data.label
      this.dialogCatname.data = data
      this.dialogCatname.title = this.$t('inventoryProductCatagories.EditCategory')+" '" + previousname + "'"
      this.dialogCatname.label = data.label
      this.dialogCatname.type = 'edit'
      this.dialogCatname.visible = true
    },
    // addparentcategory(){
    //   this.dialogCatname.title = "Add Parent Catagory"
    //   this.dialogCatname.label = ''
    //   this.dialogCatname.type = 'parentadd'
    //   this.dialogCatname.visible=true

    // },
    addparentcategory() {
      this.dialogCatname.title = this.$t('inventoryProductCatagories.AddParentCategory')
      this.dialogCatname.label = ''
      this.dialogCatname.type = 'parentadd'
      this.dialogCatname.visible = true

    },
    append(data) {
      this.dialogCatname.data = data
      this.dialogCatname.title = this.$t('inventoryProductCatagories.AddNewCategory')
      this.dialogCatname.label = null
      this.dialogCatname.type = 'add'
      this.dialogCatname.visible = true
    },
    remove_confirmed(node, data) {
      this.working = true
      this.dpage--
      console.log(node, data)
      const parent = node.parent;
      const children = parent.data.children || parent.data;
      const index = children.findIndex(d => d.id === data.id);
      children.splice(index, 1);
      this.working = false
      this.dpage++
    },
    remove(node, data) {
      this.$confirm('This will permanently delete with all its sub-Categories?', 'Warning', {
        confirmButtonText: 'Delete',
        cancelButtonText: 'Cancel',
        type: 'warning'
      }).then(() => {
        this.remove_confirmed(node, data)
      }).catch(() => {
        this.$message({
          type: 'info',
          message: 'Remove canceled'
        });
      });
    },
    renderContent(h, { node, data, store }) {
      if (this.is_cat_editable) {
        return (
          <span class="custom-tree-node">
            <span>{node.label}</span>
            <span style='margin-left:50%'>
              <el-button v-disabled={this.working} size="mini" style=" padding:2px" class="background_color_button" icon="el-icon-plus" on-click={() => this.append(data)}>{this.$t('inventoryProductCatagories.Append')}</el-button>
              <el-button v-disabled={this.working} size="mini" style=" padding:2px" class="background_color_button" icon="el-icon-edit" on-click={() => this.edit(data)}>{this.$t('inventoryProductCatagories.Edit')}</el-button>

            </span>
          </span>);
      }
      else {
        return (
          <span class="custom-tree-node">
            <span>{node.label}</span>
            <span>
              <el-button disabled="true" size="mini" type="text" on-click={() => this.append(data)}>Append</el-button>
              <el-button disabled="true" type="text" size="mini" on-click={() => this.edit(data)}>Edit</el-button>

            </span>
          </span>);
      }
      //<el-button v-disabled={this.working} size="mini" type="text" on-click={ () => this.remove(node, data) }>Delete</el-button>
      //      <el-button disabled="true" size="mini" type="text" on-click={ () => this.remove(node, data) }>Delete</el-button>
    },
    getProductCategories(page) {
      if (typeof page === 'undefined') {
        page = 1
      }
      this.catagory_query.page = page
      this.catagory_query.search = this.search

      this.listLoading = true
      getshopProductCategories(this.catagory_query).then(response => {
        console.log('product category=>', response.data.data)
        this.list = response.data.data.productCategory
        this.merchant = response.data.data.merchant
        this.is_cat_editable = response.data.data.editable
        this.categories = response.data.data.categories
        console.log('catagories', this.list)
        console.log('Owner', this.merchant)
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    ClearSearch() {
      this.search = ''
      this.getProductCategories()
    },
    handleFilter(name) {
      var filter = []
      this.list.productCategory.map(function (productCategory) {
        if (productCategory.name.toLowerCase().includes(name.toLowerCase())) {
          filter.push(productCategory)
          return productCategory
        }
      })
      this.list.productCategory = filter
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
        discountAmount: 0,
        merchant_id: this.merchant.id
      }
    },
    getattributes() {
      postJson('getartibutes', { token: getToken() }, 'all').then(response => {
        this.atributes = response.data.data
        this.idwiseattributes = []
        for (var k in this.atributes)
          this.idwiseattributes[this.atributes[k].id] = { ...this.atributes[k] }
        console.log('attributes - ', this.atributes, this.idwiseattributes)
      })
    },
    changeAttributes() {
      this.listLoading2 = true
      if (!this.temp.attributes)
        this.temp.attributes = []
      var r = []
      var a = this.idwiseattributes
      var b = 0
      var gotid = null
      for (var k in this.selectedAttributes) {
        b = this.selectedAttributes[k]
        gotid = null
        for (var key in this.temp.originalattributes)
          if (this.temp.originalattributes[key].attribute_id == b) {
            gotid = this.temp.originalattributes[key].id
          }
        r.push({ id: gotid, product_category_id: this.temp.id, attribute_id: a[b].id, attribute_name: a[b].name, attrribute_value: a[b].value, merchant_id: getToken() })
      }
      this.temp.attributes = r
      console.log(this.temp, this.selectedAttributes, this.idwiseattributes)
      this.dialogAddAttributeVisible = false
      this.listLoading2 = false
    },
    handleAddAttribute(atr) {
      atr = { ...this.temp }
      this.selectedAttribute = null
      this.selectedAttributes = []
      for (var k in this.temp.attributes)
        this.selectedAttributes.push(this.temp.attributes[k].attribute_id)
      console.log(this.selectedAttributes)
      this.dialogAAStatus = 'Add Attribute for Product ' + this.temp.name
      this.dialgAAcreate = true
      this.dialogAddAttributeVisible = true
    },
    getMerchants() {
      this.loading = true
      getMerchants().then(response => {
        this.merchants = response.data.data
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    handleCreate() {
      this.resetTemp()
      this.temp.merchant_id = this.merchant.id
      this.temp.originalattributes = []
      this.dialogStatus = 'create'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    createData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          createProductCategory(this.temp).then(() => {
            this.getProductCategories()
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
      this.temp.merchant_id = this.merchant.id
      this.temp.originalattributes = []
      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          updateProductCategory(this.temp, this.temp.id).then(() => {
            this.getProductCategories()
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
      deleteProductCategory(row.id).then(() => {
        this.getProductCategories()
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

<style scoped>
.wrapper-productCatagories {
  padding: 25px 25px 15px 15px;
  background-color: #fff;
  border-radius: 15px;
  box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
  transition: all .3s cubic-bezier(0, 0, .5, 1);
}

.wrapper-productCatagories:hover {
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01, 1.01, 1.01);
  /* transition: all .3s cubic-bezier(0,0,.5,1); */
}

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
