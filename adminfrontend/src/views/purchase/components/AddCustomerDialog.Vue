<template>
  <div class="CustomerDialog">
    <el-dialog :visible.sync="dialogCustomer" :title="$t('purchaseNew.frmTitle')" width="40%" @close="handleClose">
      <el-form ref="dataForm" :rules="rules" :model="customerTemp" label-position="right" label-width="160px" style="width: 400px">
        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="customerTemp.id" placeholder="id"/>
        </el-form-item>
        <el-form-item :label="$t('purchaseNew.frmFld1')" prop="name">
          <el-input v-model="customerTemp.name" :placeholder="$t('purchaseNew.frmFld1')"/>
        </el-form-item>
        <el-form-item :label="$t('purchaseNew.frmFld2')" prop="address">
          <el-input v-model="customerTemp.address" :placeholder="$t('purchaseNew.frmFld2')"/>
        </el-form-item>
        <el-form-item :label="$t('purchaseNew.frmFld3')" prop="city">
          <el-input v-model="customerTemp.city" :placeholder="$t('purchaseNew.frmFld3')"/>
        </el-form-item>
        <el-form-item :label="$t('purchaseNew.frmFld4')" prop="State">
          <el-input v-model="customerTemp.state" :placeholder="$t('purchaseNew.frmFld4')"/>
        </el-form-item>
        <el-form-item :label="$t('purchaseNew.frmFld5')" prop="ZipCode">
          <el-input v-model="customerTemp.zipcode" :placeholder="$t('purchaseNew.frmFld5')"/>
        </el-form-item>
        <el-form-item :label="$t('purchaseNew.frmFld6')" prop="phone">
          <el-input v-model="customerTemp.phone" :placeholder="$t('purchaseNew.frmFld6')"/>
        </el-form-item>
        <el-form-item :label="$t('purchaseNew.frmFld7')" prop="email">
          <el-input v-model="customerTemp.email" :placeholder="$t('purchaseNew.frmFld7')"/>
        </el-form-item>
        <el-form-item :label="$t('purchaseNew.frmFld8')" prop="Contact_person">
          <el-input v-model="customerTemp.contact_person" :placeholder="$t('purchaseNew.frmFld8')"/>
        </el-form-item>
        <el-form-item :label="$t('purchaseNew.frmFld9')" prop="customer_type_id">
          <el-select v-model="customerTemp.customer_type_id" :placeholder="$t('purchaseNew.frmFld9Select')" style="width: 100%">
            <el-option
              v-for="item in customerTypes"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="createNewCustomer()">{{ $t('table.save') }}</el-button>
        <el-button @click="dialogCustomer = false">{{ $t('table.cancel') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogPv" title="Reading statistics">
      <el-table :data="pvData" border fit highlight-current-row style="width: 100%">
        <el-table-column prop="key" label="Channel"/>
        <el-table-column prop="pv" label="Pv"/>
      </el-table>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogPv = false">Save</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { createVendor } from '../../../api/purchase'
export default {
  name: 'CustomerDialog',
  props: {
    dialogCustomer: {
      type: Boolean,
      default: false
    },
    dialogPv: {
      type: Boolean,
      default: false
    },
    token: {
      type: String,
      default: null
    },
    customerTypes: {
      type: Array,
      default: function() {
        return {}
      }
    }
  },
  data() {
    return {
      productTemp: {
        name: null
      },
      customerTemp: {
        id: undefined,
        giveDiscount: false,
        discountBy: 'selling_price',
        discountAmount: 0
      },
      resetTemp() {
        this.customerTemp = {
          id: undefined,
          giveDiscount: false,
          discountBy: 'selling_price',
          discountAmount: 0
        }
      },
      pvData: [],
      rules: {
        type: [{ required: true, message: 'type is required', trigger: 'change' }],
        timestamp: [{ type: 'date', required: true, message: 'timestamp is required', trigger: 'change' }],
        name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
        city: [{ required: true, message: 'City is required', trigger: 'blur' }],
        phone: [{ required: true, message: 'Phone is required', trigger: 'blur' }],
        address: [{ required: true, message: 'Address is required', trigger: 'blur' }],
        customer_type_id: [{ required: true, message: 'Type is required', trigger: 'blur' }],
        title: [{ required: true, message: 'title is required', trigger: 'blur' }]
      }
    }
  },
  created() {
  },
  methods: {
    handleClose() {
      this.$emit('handleDialogClose', false)
      this.dialogCustomer = false
    },
    createNewCustomer() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var data = `{ "name":"${this.customerTemp.name}",
          "address":"${this.customerTemp.address}",
          "city":"${this.customerTemp.city}",
          "state":"${this.customerTemp.state}",
          "zipcode":"${this.customerTemp.zipcode}",
          "phone":"${this.customerTemp.phone}",
          "email":"${this.customerTemp.email}",
          "token":"${this.token}",
          "vendor_type_id":"${this.customerTemp.customer_type_id}",
          "contact_person":"${this.customerTemp.contact_person}" }`
          createVendor(data).then(() => {
            // this.getCustomerLists()
            this.$emit('addedCustomer')
            this.$nextTick(() => {
              this.$refs['dataForm'].clearValidate()
            })
            this.dialogCustomer = false
            this.resetTemp()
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
    handleFetchPv(pv) {
      fetchPv(pv).then(response => {
        this.pvData = response.data.pvData
        this.dialogPv = true
      })
    }
  }
}
</script>
<style>

</style>
