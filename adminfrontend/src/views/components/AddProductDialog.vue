<template>
  <div class="addProductDialog">
<!--    {{ chartOfAccountForIncome }}-->
<!--    {{ salesConfigList }}-->
    <el-dialog :visible.sync="dialogShow" :title="$t('purchaseNew.frm2Title')" width="40%" @close="handleClose">
      <el-form ref="dataForm" :rules="rules" :model="productTemp" label-position="right" label-width="180px" style="width: 400px">
        <el-form-item :label="$t('table.id')" prop="id" hidden>
          <el-input v-model="productTemp.id" placeholder="id"/>
        </el-form-item>
        <el-form-item :label="$t('purchaseNew.frm2Fld1')" prop="merchant_id">
          <el-select v-model="productTemp.merchant_id" :placeholder="$t('purchaseNew.select') + ' ' + $t('purchaseNew.frm2Fld1')" style="width: 100%" @change="filterCategory(productTemp.merchant_id)">
            <el-option
              v-for="item in merchants"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('purchaseNew.frm2Fld2')" prop="category_id">
          <el-select v-model="productTemp.category_id" :placeholder="$t('purchaseNew.select') + ' ' + $t('purchaseNew.frm2Fld2')" style="width: 100%" @change="productTemp.category_id=productTemp.category_id">
            <el-option
              v-for="item in filteredCategories"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('purchaseNew.frm2Fld3')" prop="name">
          <el-input v-model="productTemp.name" :placeholder="$t('purchaseNew.frm2Fld3')"/>
        </el-form-item>
        <el-form-item :label="$t('purchaseNew.frm2Fld4')" prop="barcode">
          <el-input v-model="productTemp.barcode" :placeholder="$t('purchaseNew.frm2Fld4')"/>
        </el-form-item>
        <el-form-item :label="$t('purchaseNew.frm2Fld5')" prop="description">
          <el-input v-model="productTemp.description" :placeholder="$t('purchaseNew.frm2Fld5')"/>
        </el-form-item>
        <el-form-item :label="$t('purchaseNew.frm2Fld6')" prop="buying_price">
          <el-input v-model="productTemp.buying_price" type="number" :placeholder="$t('purchaseNew.frm2Fld6')"/>
        </el-form-item>
        <el-form-item :label="$t('purchaseNew.frm2Fld7')" prop="selling_price">
          <el-input v-model="productTemp.selling_price" type="number" :placeholder="$t('purchaseNew.frm2Fld7')"/>
        </el-form-item>
        <el-form-item :label="$t('purchaseNew.frm2Fld8')" prop="mrp">
          <el-input v-model="productTemp.mrp" type="number" :placeholder="$t('purchaseNew.frm2Fld8')"/>
        </el-form-item>
        <el-form-item :label="$t('purchaseNew.frm2Fld9')" prop="expired_date" style="width: 100%">
          <el-date-picker
            v-model="productTemp.expired_date"
            class="remove-dot"
            type="date"
            aria-required="true"
            value-format="yyyy-MM-dd"
            :placeholder="$t('purchaseNew.frm2Fld9')"/>
        </el-form-item>
        <el-form-item :label="$t('purchaseNew.frm2Fld10')" prop="thumbnail">
          <el-upload
            :auto-upload="false"
            class="upload-demo"
            ref="upload"
            action="https://jsonplaceholder.typicode.com/posts/"
            :show-file-list="true"
            :on-change="handleCreateFile"
            :on-success="handleCreateFile"
          >
            <el-button type="primary" size="mini" style="width: 120px;">{{ $t('purchaseNew.upload') }}<i class="el-icon-upload el-icon-right"></i></el-button>
          </el-upload>
        </el-form-item>
        <el-form-item :label="$t('purchaseNew.frm2Fld11')" prop="product_image">
          <el-upload
            :auto-upload="false"
            class="upload-demo"
            ref="upload"
            action="https://jsonplaceholder.typicode.com/posts/"
            multiple
            :limit="2"
            :on-exceed="handleExceed"
            :show-file-list="true"
            :on-change="handleCreateMultipleFile"
            :on-success="handleCreateMultipleFile"
            :file-list="fileList">
            <el-button type="primary" size="mini" style="width: 120px;">{{ $t('purchaseNew.upload') }}<i class="el-icon-upload el-icon-right"></i></el-button>
          </el-upload>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="createNewProduct()">{{ $t('table.save') }}</el-button>
        <el-button @click="handleClose">{{ $t('table.cancel') }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { getPurchaseConfig } from '@/api/purchase'
import { getSalesInvoiceConfig } from '@/api/sales'
import { createProduct } from '../../api/inventory'
export default {
  name: 'AddProductDialog',
  components: { },
  props: {
    dialogShow: {
      type: Boolean,
      default: false
    },
    categories: {
      type: Array,
      default: function() {
        return []
      }
    },
    merchants: {
      type: Array,
      default: function() {
        return []
      }
    }
  },
  data() {
    return {
      salesConfigList: [],
      purchaseConfigList: [],
      filteredCategories: [],
      files: {
        file: null,
        files: []
      },
      image: [],
      fileList: [],
      productTemp: {
        name: null
      },
      rules: {
        name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
        description: [{ required: true, message: 'Description is required', trigger: 'blur' }],
        buying_price: [{ required: true, message: 'Buying price is required', trigger: 'blur' }],
        selling_price: [{ required: true, message: 'Selling price is required', trigger: 'blur' }],
        category_id: [{ required: true, message: 'Category is required', trigger: 'blur' }],
        mrp: [{ required: true, message: 'MRP is required', trigger: 'blur' }],
        expired_date: [{ required: true, message: 'Expired Date is required', trigger: 'blur' }],
        merchant_id: [{ required: true, message: 'Warehouse is required', trigger: 'blur' }]
      }
    }
  },
  created() {
    // this.getPurchaseConfigList()
    // this.getInvoiceConfigList()
  },
  methods: {
    handleCreateFile(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file = file.raw
      console.log('fileeeeeeeeeeeees thumbnail',this.files.file)
    },
    handleCreateMultipleFile(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      // this.files.file = file.raw
      this.fileList = fileList
      let fileRaws = []
      for (let file of this.fileList){
        fileRaws.push(file.raw)
      }
      this.files.files = fileRaws
      // if (this.fileList.length > 0) {
      //   for (let file of this.fileList) {
      //     this.image.push(file.raw)
      //   }
      //   // fileName.join(", ")
      // }
      // console.log('fileeeeeeeeeeeeesList',this.fileList)
      console.log('file name',this.files.files)
    },
    handleExceed(files, fileList) {
      this.$message.warning(`The limit is 2, you selected ${files.length} files this time, add up to ${files.length + fileList.length} totally`)
    },
    handleClose() {
      this.$emit('handleDialogClose', false)
      this.dialogShow = false
    },
    filterCategory(id) {
      // console.log('merchant id', id)
      // console.log('categories id', this.categories)
      const result = this.categories.filter(element => element.merchant_id === id)
      // console.log('result id', result)
      this.filteredCategories = result

    },
    getPurchaseConfigList() {
      this.listLoading = true
      getPurchaseConfig().then(response => {
        this.purchaseConfigList = response.data.data
        this.listLoading = false
      })
    },
    getInvoiceConfigList() {
      this.listLoading = true
      getSalesInvoiceConfig().then(response => {
        this.salesConfigList = response.data.data
        // console.log('sales config list from dialog', response.data.data)
        this.listLoading = false
      })
    },
    resetTemp() {
      this.productTemp = null
    },
    createNewProduct() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          const formData = new FormData()
          formData.append('thumbnail', this.files.file)
          // for (let file of this.fileList) {
          //   this.files.files.push(file.raw)
          //   // formData.append('product_image', image)
          // }
          formData.append('product_image', this.files.files)
          formData.append('name', this.productTemp.name)
          formData.append('barcode', this.productTemp.barcode)
          formData.append('description', this.productTemp.description)
          formData.append('buying_price', this.productTemp.buying_price)
          formData.append('selling_price', this.productTemp.selling_price)
          formData.append('mrp', this.productTemp.mrp)
          formData.append('expired_date', this.productTemp.expired_date)
          formData.append('category_id', this.productTemp.category_id)
          formData.append('merchant_id', this.productTemp.merchant_id)
          createProduct(formData).then(response => {
            this.dialogShow = false
            this.resetTemp()
            this.$parent.$emit('addedProduct')
            // this.selectedRow.selectedProduct = response.data.data.id
            // this.fillRow(this.selectedRow, this.selectedRow.selectedProduct)
            this.$notify({
              title: 'Saved',
              message: 'Successfully Saved',
              type: 'success',
              duration: 2000
            })
          })
        }
      })
    }
  }
}
</script>
<style>

</style>
