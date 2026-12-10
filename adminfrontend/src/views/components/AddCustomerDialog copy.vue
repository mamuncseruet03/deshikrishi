<template>
  <div class="addCustomerDialog">
    <el-dialog
      :visible.sync="dialogCustomer"
      title="Business partner registration"
      width="40%"
      @close="handleClose"
    >
      <el-form
        ref="dataForm"
        :rules="rules"
        :model="customerTemp"
        label-position="right"
        label-width="220px"
        style="width: 700px"
      >
        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="customerTemp.id" placeholder="id" />
        </el-form-item>
        <!-- <el-form-item :hidden="init" v-if="!shopowner" :label="$t('Merchant')" prop="merchant_id">
          <el-select v-model="customerTemp.merchant_id" placeholder="Select Merchant" style="width: 100%">
            <el-option
              v-for="item in merchants"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item> -->
        <el-form-item :hidden="init" :label="$t('Customer Name')" prop="name">
          <el-input v-model="customerTemp.name" placeholder="Customer Name" />
        </el-form-item>
        <!-- <el-form-item :hidden="init"  :label="$t('Customer code')" prop="name">
          <el-input v-model="customerTemp.name" placeholder="Customer code"/>
        </el-form-item> -->
        <el-form-item
          :hidden="init"
          :label="$t('Department name/Division name')"
          prop="name"
        >
          <el-input
            v-model="customerTemp.departmentname"
            placeholder="Department name/Division name"
          />
        </el-form-item>
        <el-form-item
          :hidden="init"
          :label="$t('Name of person in charge')"
          prop="name"
        >
          <el-input
            v-model="customerTemp.contact_person"
            placeholder="Name of person in charge"
          />
        </el-form-item>

        <el-form-item :hidden="init" :label="$t('title')" prop="name">
          <el-select v-model="customerTemp.title" placeholder="Select">
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :hidden="init" :label="$t('post code')" prop="name">
          <el-input v-model="customerTemp.post_code" placeholder="post code" />
        </el-form-item>
        <el-form-item :hidden="init" :label="$t('address')" prop="name">
          <el-input v-model="customerTemp.address" placeholder="address" />
        </el-form-item>
        <el-form-item
          :hidden="init"
          :label="$t('Building name/floor,etc.')"
          prop="name"
        >
          <el-input
            v-model="customerTemp.present_address"
            placeholder="Building name/floor/room number, etc."
          />
        </el-form-item>

        <!-- <el-form-item :hidden="init"   :label="$t('Address')" prop="address">
          <el-input v-model="customerTemp.address" placeholder="Address"/>
        </el-form-item>
        <el-form-item :hidden="init"  :label="$t('City')" prop="city">
          <el-input v-model="customerTemp.city" placeholder="City"/>
        </el-form-item>
        <el-form-item :hidden="init"   :label="$t('State')" prop="State">
          <el-input v-model="customerTemp.state" placeholder="State"/>
        </el-form-item>
        <el-form-item :hidden="init"   :label="$t('ZipCode')" prop="ZipCode">
          <el-input v-model="customerTemp.zipcode" placeholder="ZipCode"/>
        </el-form-item> -->

        <!-- Outer Dialog -->

        <!-- <el-form-item :label="$t('Phone')" prop="phone">
          <el-input :disabled="!init"  v-model="customerTemp.phone" placeholder="Phone"/>
        </el-form-item> -->

        <el-form-item :label="$t('Phone')" prop="phone">
          <el-input
            :disabled="!init"
            v-model="customerTemp.phone"
            placeholder="Phone"
          />
        </el-form-item>

        <!--{{temp.email}}-->
        <!-- <el-form-item :hidden="init"   :label="$t('Email')" prop="email">
          <el-input v-model="customerTemp.email" placeholder="Email"/>
        </el-form-item>
        <el-form-item :hidden="init"  :label="$t('Contact Person')" prop="ContactPerson">
          <el-input v-model="customerTemp.contact_person" placeholder="Contact Person"/>
        </el-form-item>
        <el-form-item :hidden="init"  :label="$t('Discount Amount')" prop="discountAmount">
          <el-input v-model="customerTemp.discountAmount" type="number" placeholder="Discount Amount"/>
        </el-form-item> -->
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button :hidden="!init" type="primary" @click="search_mobile()"
          >Next</el-button
        >
        <el-button
          :hidden="init || update"
          type="primary"
          @click="createNewCustomer()"
          >Decide</el-button
        >
        <el-button
          :hidden="init || !update"
          type="primary"
          @click="updateCustomer()"
          >Add</el-button
        >
        <el-button @click="dialogCustomer = false">Cancel</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { updateCustomer, createCustomer } from "@/api/sales";
import { postJson } from "@/api/general";
import { getToken } from "@/utils/auth";
export default {
  name: "AddCustomerDialog",
  props: {
    dialogCustomer: {
      type: Boolean,
      default: false
    },
    shopowner: {
      type: Boolean,
      default: false
    },
    init: {
      type: Boolean,
      default: true
    },
    shopownerid: {
      type: Number,
      default: 0
    },
    merchants: {
      type: Array,
      default: function() {
        return {};
      }
    }
  },
  data() {
    return {
      options: [
        {
          value: "your",
          label: "your"
        },
        {
          value: "looks",
          label: "looks"
        },
        {
          value: "No title",
          label: "No title"
        }
      ],
      value: "",

      productTemp: {
        name: null
      },
      customerTemp: {
        id: undefined,
        discountAmount: 0
      },
      resetTemp() {
        this.customerTemp = {
          id: undefined,
          discountAmount: 0
        };
      },
      update: false,
      urls: {
        customerbyphone: "/get/customer/phone",
        customertomerchant: "/set/customer/merchant"
      },
      pvData: [],
      rules: {
        name: [
          { required: true, message: "Name is required", trigger: "blur" }
        ],
        address: [
          { required: true, message: "Address is required", trigger: "blur" }
        ],
        merchant_id: [
          { required: true, message: "Type is required", trigger: "blur" }
        ]
      }
    };
  },
  created() {
    this.customerTemp = {};
    this.customerTemp.merchant_id = this.shopownerid;
    console.log("merchant id: ", this.customerTemp);
  },
  methods: {
    search_mobile() {
      var phone = this.customerTemp.phone;
      this.customerTemp = {};
      this.customerTemp.phone = phone;
      this.customerTemp.merchant_id = this.shopownerid;
      postJson(this.urls.customerbyphone, this.customerTemp).then(response => {
        if (response.data.code == 200) {
          if (response.data.own) {
            this.$notify({
              title: "Customer Exist",
              message: "This Customer Existed in your table",
              type: "warning",
              duration: 2000
            });
            //this.handleClose()
            this.dialogCustomer = false;
            //var cids = response.data.customer.id
            this.$emit("setCustomer", response.data.customer.id);
          } else if (!response.data.customer) {
            this.init = false;
            this.update = false;
          } else {
            this.customerTemp = response.data.customer;
            this.init = false;
            this.update = true;
            //this.customertomerchant(response.data.customer.id, null, response.data.customer.name)
          }
          // console.log(response)
        }
      });
    },
    customertomerchant(customer_id, merchant_id, customer_name) {
      //this.dialogFormVisible = false
      var datan = { token: getToken(), customer_id: customer_id };
      postJson(this.urls.customertomerchant, datan).then(response => {
        this.$notify({
          title: "Customer Added",
          message: "Customer " + customer_name + " Added in your table",
          type: "warning",
          duration: 2000
        });
        //this.init=false
        updateCustomer(this.customerTemp, this.customerTemp.id).then(() => {
          this.dialogCustomer = false;
          this.$notify({
            title: "Success",
            message: "Successfully Saved ",
            type: "success",
            duration: 2000
          });
          this.$emit("addedCustomer", this.customerTemp.id);
        });
      });
      console.log("data=", datan);
      // this.getCustomers()
    },
    handleClose() {
      this.$emit("handleDialogClose", false);
      this.dialogCustomer = false;
    },
    updateCustomer() {
      this.customertomerchant(
        this.customerTemp.id,
        null,
        this.customerTemp.name
      );
    },
    createNewCustomer() {
      this.$refs["dataForm"].validate(valid => {
        if (valid) {
          if (this.shopowner) this.customerTemp.merchant_id = this.shopownerid;
          createCustomer(this.customerTemp).then(response => {
            this.dialogCustomer = false;
            this.$parent.$emit("addedCustomer", response.data.data.customer.id);
            this.$emit("addedCustomer", response.data.data.customer.id);
            console.log(response.data);
            this.$nextTick(() => {
              this.$refs["dataForm"].clearValidate();
            });
            this.dialogCustomer = false;
            this.resetTemp();
            this.$notify({
              title: "Success",
              message: "Successfully Saved ",
              type: "success",
              duration: 2000
            });
          });
        }
      });
    }
  }
};
</script>
<style scoped></style>
