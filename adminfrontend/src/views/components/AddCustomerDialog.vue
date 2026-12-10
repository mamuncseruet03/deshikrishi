<template>
  <div class="addCustomerDialog">
    <el-dialog
      v-if="device !== 'mobile'"
      :visible.sync="dialogCustomer"
      :title="$t('addCustomerDialog.Businesspartnerregistration')"
      width="40%"
      @close="handleClose"
      :close-on-click-modal="false"
    >
      <!-- <el-dialog v-if="device!=='mobile'" :visible.sync="dialogCustomer" :title="textMap[dialogStatus]" width="40%" @close="handleClose" :close-on-click-modal="false" > -->

      <el-form
        ref="dataForm"
        :rules="rules"
        :model="customerTemp"
        label-position="top"
        label-width="220px"
        style="width: 100%;"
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
        <el-form-item
          class="field-label"
          :hidden="!init"
          :label="$t('addCustomerDialog.CustomerName')"
          prop="name"
        >
          <el-input
            v-model="customerTemp.name"
            :placeholder="$t('addCustomerDialog.CustomerName')"
          />
        </el-form-item>
        <!-- <el-form-item :hidden="init"  :label="$t('Customer code')" prop="name">
          <el-input v-model="customerTemp.name" placeholder="Customer code"/>
        </el-form-item> -->
        <el-form-item
          class="field-label"
          :hidden="!init"
          :label="$t('addCustomerDialog.DepartmentName')"
          prop="departmentname"
        >
          <el-input
            v-model="customerTemp.departmentname"
            :placeholder="$t('addCustomerDialog.DepartmentName')"
          />
        </el-form-item>
        <el-form-item
          class="field-label"
          :hidden="!init"
          :label="$t('addCustomerDialog.NameOfPersonInCharge')"
          prop="contact_person"
        >
          <el-input
            v-model="customerTemp.contact_person"
            :placeholder="$t('addCustomerDialog.NameOfPersonInCharge')"
          />
        </el-form-item>

        <el-form-item
          class="field-label"
          :hidden="!init"
          :label="$t('addCustomerDialog.title')"
          prop="title"
        >
          <el-select
            v-model="customerTemp.title"
            :placeholder="$t('addCustomerDialog.title')"
          >
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </el-form-item>

        <!-- <el-form-item class="field-label" :hidden="!init"  :label="$t('addCustomerDialog.postCode')" prop="post_code">
          <el-input style=" min-width: 150px; max-width: 280px; margin-right: 10px;" v-model="customerTemp.post_code" :placeholder="$t('addCustomerDialog.postCode')"/>
        </el-form-item> -->

        <el-form-item
          class="field-label"
          :hidden="!init"
          :label="$t('addCustomerDialog.postCode')"
          prop="post_code"
        >
          <el-input
            style=" min-width: 150px; max-width: 280px; margin-right: 10px;"
            v-model="customerTemp.post_code"
            :placeholder="$t('addCustomerDialog.postCode')"
          />
          <el-button @click="getAutofillData" class="el-button-is-plain">{{
            $t("Corporation.Autofilladdress")
          }}</el-button>
        </el-form-item>

        <!-- <el-form-item class="field-label" :hidden="!init"  :label="$t('addCustomerDialog.postCode')" prop="post_code">
          <el-button>Autofill address</el-button>
        </el-form-item> -->
        <el-form-item
          class="field-label"
          :hidden="!init"
          :label="$t('addCustomerDialog.address')"
          prop="address"
        >
          <el-input v-model="customerTemp.address" ref="inputRef" />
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

        <el-form-item
          class="field-label"
          :label="$t('addCustomerDialog.Phone')"
          prop="phone"
          :rules="[
            {
              required: true,
              message: $t('errorMessage.mobile'),
              trigger: 'blur'
            },
            {
              min: 10,
              message: $t('errorMessage.mobilelen'),
              trigger: ['blur', 'change']
            },
            {
              max: 11,
              message: $t('errorMessage.mobilelen'),
              trigger: ['blur', 'change']
            }
          ]"
        >
          <el-input
            :disabled="!init"
            v-model="customerTemp.phone"
            :placeholder="$t('addCustomerDialog.Phone')"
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
        <el-button class="el-button-is-plain" @click="dialogCustomer = false">{{
          $t("addCustomerDialog.cancel")
        }}</el-button>
        <el-button
          :hidden="!init || update"
          class="background_color_button"
          @click="storeCustomer()"
          >{{ $t("addCustomerDialog.Decide") }}</el-button
        >
      </div>
    </el-dialog>

    <!-- <el-dialog v-if="device == 'mobile'" :visible.sync="dialogCustomer" :title="$t('addCustomerDialog.Businesspartnerregistration')" width="90%" @close="handleClose" :close-on-click-modal="false" >
        <el-form ref="dataForm" :rules="rules" :model="customerTemp" label-position="top" label-width="220px" style="width: 100%;">
          <el-form-item :label="$t('id')" prop="id" hidden>
            <el-input v-model="customerTemp.id" placeholder="id"/>
          </el-form-item>
          <el-form-item class="field-label" :hidden="!init"  :label="$t('addCustomerDialog.CustomerName')" prop="name">
            <el-input v-model="customerTemp.name" :placeholder="$t('addCustomerDialog.CustomerName')"/>
          </el-form-item>
          <el-form-item class="field-label" :hidden="!init"  :label="$t('addCustomerDialog.DepartmentName')" prop="departmentname">
            <el-input v-model="customerTemp.departmentname" :placeholder="$t('addCustomerDialog.DepartmentName')"/>
          </el-form-item>
          <el-form-item class="field-label" :hidden="!init"  :label="$t('addCustomerDialog.NameOfPersonInCharge')" prop="contact_person">
            <el-input v-model="customerTemp.contact_person" :placeholder="$t('addCustomerDialog.NameOfPersonInCharge')"/>
          </el-form-item>
          <el-form-item class="field-label" :hidden="!init"  :label="$t('addCustomerDialog.title')" prop="title">
            <el-select v-model="customerTemp.title" :placeholder="$t('addCustomerDialog.title')">
      <el-option
        v-for="item in options"
        :key="item.value"
        :label="item.label"
        :value="item.value">
      </el-option>
    </el-select>
          </el-form-item>
          <el-form-item class="field-label" :hidden="!init"  :label="$t('addCustomerDialog.postCode')" prop="post_code">
            <el-input v-model="customerTemp.post_code" :placeholder="$t('addCustomerDialog.postCode')"/>
          </el-form-item>
          <el-form-item class="field-label" :hidden="!init"  :label="$t('addCustomerDialog.address')" prop="address">
            <el-input v-model="customerTemp.address" :placeholder="$t('addCustomerDialog.address')"/>
          </el-form-item>
          <el-form-item class="field-label" :hidden="!init"  :label="$t('addCustomerDialog.BuildingName')" prop="present_address">
            <el-input v-model="customerTemp.present_address" :placeholder="$t('addCustomerDialog.BuildingName')"/>
          </el-form-item>
          <el-form-item class="field-label" :label="$t('addCustomerDialog.Phone')" prop="phone">
            <el-input :disabled="!init"  v-model="customerTemp.phone" :placeholder="$t('addCustomerDialog.Phone')"/>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button class="el-button-is-plain" @click="dialogCustomer = false">{{ $t('addCustomerDialog.cancel') }}</el-button>
          <el-button :hidden="!init || update"  class="background_color_button"  @click="createNewCustomer()">{{ $t('addCustomerDialog.Decide') }}</el-button>
          <el-button :hidden="init || !update"  type="primary" @click="updateCustomer()">Add</el-button>
        </div>
      </el-dialog> -->

    <el-dialog
      v-if="device == 'mobile'"
      :visible.sync="dialogCustomer"
      :title="$t('addCustomerDialog.Businesspartnerregistration')"
      width="90%"
      @close="handleClose"
      :close-on-click-modal="false"
    >
      <el-form
        ref="dataForm"
        :rules="rules"
        :model="customerTemp"
        label-position="top"
        label-width="220px"
        style="width: 100%;"
      >
        <el-form-item :label="$t('id')" prop="id" hidden>
          <el-input v-model="customerTemp.id" placeholder="id" />
        </el-form-item>
        <el-form-item
          class="field-label"
          :hidden="!init"
          :label="$t('addCustomerDialog.CustomerName')"
          prop="name"
        >
          <el-input
            v-model="customerTemp.name"
            :placeholder="$t('addCustomerDialog.CustomerName')"
          />
        </el-form-item>
        <el-form-item
          class="field-label"
          :hidden="!init"
          :label="$t('addCustomerDialog.DepartmentName')"
          prop="departmentname"
        >
          <el-input
            v-model="customerTemp.departmentname"
            :placeholder="$t('addCustomerDialog.DepartmentName')"
          />
        </el-form-item>
        <el-form-item
          class="field-label"
          :hidden="!init"
          :label="$t('addCustomerDialog.NameOfPersonInCharge')"
          prop="contact_person"
        >
          <el-input
            v-model="customerTemp.contact_person"
            :placeholder="$t('addCustomerDialog.NameOfPersonInCharge')"
          />
        </el-form-item>
        <el-form-item
          class="field-label"
          :hidden="!init"
          :label="$t('addCustomerDialog.title')"
          prop="title"
        >
          <el-select
            v-model="customerTemp.title"
            :placeholder="$t('addCustomerDialog.title')"
          >
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <!-- <el-form-item class="field-label" :hidden="!init"  :label="$t('addCustomerDialog.postCode')" prop="post_code">
            <el-input v-model="customerTemp.post_code" :placeholder="$t('addCustomerDialog.postCode')"/>
          </el-form-item> -->

        <el-form-item
          class="field-label"
          :hidden="!init"
          :label="$t('addCustomerDialog.postCode')"
          prop="post_code"
        >
          <el-input
            style=" min-width: 150px; max-width: 280px; margin-right: 10px;"
            v-model="customerTemp.post_code"
            :placeholder="$t('addCustomerDialog.postCode')"
          />
          <el-button @click="getAutofillData" class="el-button-is-plain">{{
            $t("Corporation.Autofilladdress")
          }}</el-button>
        </el-form-item>
        <el-form-item
          class="field-label"
          v-model="customerTemp.address"
          :hidden="!init"
          :label="$t('addCustomerDialog.address')"
        >
          <el-input v-model="customerAddress" ref="inputRef" />
        </el-form-item>

        <!-- <el-form-item class="field-label" :hidden="!init"  :label="$t('addCustomerDialog.BuildingName')" prop="present_address">
            <el-input v-model="customerTemp.present_address" :placeholder="$t('addCustomerDialog.BuildingName')"/>
          </el-form-item> -->
        <el-form-item
          class="field-label"
          :label="$t('addCustomerDialog.Phone')"
          v-model="customerTemp.phone"
          :rules="[
            {
              required: true,
              message: $t('errorMessage.mobile'),
              trigger: 'blur'
            },
            {
              min: 10,
              message: $t('errorMessage.mobilelen'),
              trigger: ['blur', 'change']
            },
            {
              max: 11,
              message: $t('errorMessage.mobilelen'),
              trigger: ['blur', 'change']
            }
          ]"
        >
          <el-input
            :disabled="!init"
            v-model="customerTemp.phone"
            :placeholder="$t('addCustomerDialog.Phone')"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button class="el-button-is-plain" @click="dialogCustomer = false">{{
          $t("addCustomerDialog.cancel")
        }}</el-button>
        <el-button
          :hidden="!init || update"
          class="background_color_button"
          @click="storeCustomer()"
          >{{ $t("addCustomerDialog.Decide") }}</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { mapGetters } from "vuex";
import { updateCustomer, createCustomer } from "@/api/sales";
import { getAutofill } from "@/api/merchant";
import { postJson } from "@/api/general";
import { getToken } from "@/utils/auth";
export default {
  name: "AddCustomerDialog",
  props: {
    customerTemp: {
      type: Object
    },

    dialogCustomer: {
      type: Boolean,
      default: false
    },
    addNewCustomer: {
      type: Boolean,
      default: true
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
    }
  },
  data() {
    return {
      options: [
        {
          value: this.$t("addCustomerDialog.Dearmr"),
          label: this.$t("addCustomerDialog.Dearmr")
        },
        {
          value: this.$t("addCustomerDialog.Dearms"),
          label: this.$t("addCustomerDialog.Dearms")
        },
        {
          value: this.$t("addCustomerDialog.Notitle"),
          label: this.$t("addCustomerDialog.Notitle")
        }
      ],
      value: "",

      productTemp: {
        name: null
      },
      customerTemp: {
        id: undefined,
        giveDiscount: false,
        discountBy: "selling_price",
        discountAmount: 0,
        dialogStatus: "add",
        address: ""
      },
      customerAddress: "",
      update: false,
      rules: {
        name: [
          {
            required: true,
            message: this.$t("addCustomerDialog.errNameisRequired"),
            trigger: "blur"
          }
        ],
        //departmentname: [{ required: true, message: this.$t('addCustomerDialog.errdepartmentname'), trigger: 'blur' }],
        //contact_person: [{ required: true, message: this.$t('addCustomerDialog.err_contact_person'), trigger: 'blur' }],
        post_code: [
          {
            required: true,
            message: this.$t("addCustomerDialog.err_post_code"),
            trigger: "blur"
          }
        ],
        // address:[{ required: true, message: 'addCustomerDialog.err_address', trigger: 'blur' }],
        present_address: [
          {
            required: true,
            message: this.$t("addCustomerDialog.err_present_address"),
            trigger: "blur"
          }
        ],
        phone: [
          {
            required: true,
            message: this.$t("addCustomerDialog.err_phone"),
            trigger: "blur"
          }
        ],
        // address: [{ required: true, message: 'Address is required', trigger: 'blur' }],
        merchant_id: [
          { required: true, message: "Type is required", trigger: "blur" }
        ]
      }
    };
  },

  computed: {
    ...mapGetters(["device"])
  },
  watch: {
    customerTemp: function(newVal, oldVal) {
      console.log("watch", this.customerTemp.address);
      this.customerAddress = this.customerTemp.address;
    }
  },
  mounted() {
    this.data.options = [
      {
        value: this.$t("addCustomerDialog.Dearmr"),
        label: this.$t("addCustomerDialog.Dearmr")
      },
      {
        value: this.$t("addCustomerDialog.Dearms"),
        label: this.$t("addCustomerDialog.Dearms")
      },
      {
        value: this.$t("addCustomerDialog.Notitle"),
        label: this.$t("addCustomerDialog.Notitle")
      }
    ];
    // this.relodeCom(newValue)
  },
  created() {
    console.log("created", this.customerTemp.address);
    this.customerAddress = this.customerTemp.address;

    this.$store.watch(
      state => {
        return this.$store.getters.language;
      },
      (newValue, oldValue) => {
        this.relodeCom(newValue);
      }
    );

    this.customerTemp.merchant_id = this.$store.getters.userInfo.merchant_id;
    console.log("customerTemp", this.customerTemp);

    this.data.options = [
      {
        value: this.$t("addCustomerDialog.Dearmr"),
        label: this.$t("addCustomerDialog.Dearmr")
      },
      {
        value: this.$t("addCustomerDialog.Dearms"),
        label: this.$t("addCustomerDialog.Dearms")
      },
      {
        value: this.$t("addCustomerDialog.Notitle"),
        label: this.$t("addCustomerDialog.Notitle")
      }
    ];
  },
  methods: {
    relodeCom(newValue) {
      // this.rules.dispose()
      this.rules = {
        name: [
          {
            required: true,
            message: this.$t("addCustomerDialog.errNameisRequired"),
            trigger: "blur"
          }
        ],
        //departmentname: [{ required: true, message: this.$t('addCustomerDialog.errdepartmentname'), trigger: 'blur' }],
        //contact_person: [{ required: true, message: this.$t('addCustomerDialog.err_contact_person'), trigger: 'blur' }],
        post_code: [
          {
            required: true,
            message: this.$t("addCustomerDialog.err_post_code"),
            trigger: "blur"
          }
        ],
        // address:[{ required: true, message: this.$t('addCustomerDialog.err_address'), trigger: 'blur' }],
        present_address: [
          {
            required: true,
            message: this.$t("addCustomerDialog.err_present_address"),
            trigger: "blur"
          }
        ],
        phone: [
          {
            required: true,
            message: this.$t("addCustomerDialog.err_phone"),
            trigger: "blur"
          }
        ],
        // address: [{ required: true, message: 'Address is required', trigger: 'blur' }],
        merchant_id: [
          { required: true, message: "Type is required", trigger: "blur" }
        ]
      };
    },

    updateData() {
      this.customerAddress = this.customerTemp.address;

      console.log(" this.customerAddress", this.customerAddress);
    },
    updateCustomerData() {
      // var datan =    {token:getToken(), customer_id:customer_id};
      // console.log("datandatandatandatan",datan)

      // postJson( this.urls.customertomerchant, datan ).then(response=>{
      // this.$notify({
      //         title: 'Customer Added',
      //         message: 'Customer '+customer_name+' Added in your table',
      //         type: 'warning',
      //         duration: 2000
      //       })
      //this.init=false

      console.log("datandatandatandatan", this.customerTemp);
      this.customerTemp.merchant_id = this.$store.getters.userInfo.merchant_id;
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
    },
    handleClose() {
      this.$emit("handleDialogClose", false);
      this.dialogCustomer = false;
    },
    storeCustomer() {
      console.log(this.customerTemp.dialogStatus);
      if (this.customerTemp.dialogStatus === "add") {
        this.createNewCustomer();
      } else {
        this.updateCustomerData();
      }
    },
    getAutofillData() {
      // setTimeout(() => this.isHidden = false, 500);
      // customerTemp.post_code
      var data = this.customerTemp.post_code;
      getAutofill(data).then(response => {
        //this.customerAddress = "customerAddress"
        var result = response.data.results[0];
        var address1 = result.address1;
        var address2 = result.address2;
        var address3 = result.address3;

        var getAddress = address1.concat(address2, address3);
        this.customerTemp.address = address1.concat(address2, address3);

        //  this.$mount();
        //     this.$forceUpdate();

        this.customerAddress = address1.concat(address2, address3);

        console.log("this.customerTemp.address===>", this.customerTemp.address);

        console.log("address===>", getAddress);
        console.log("PostCode Data", result);
      });
    },

    // getAutofillData(){
    //   // setTimeout(() => this.isHidden = false, 500);
    //   // customerTemp.post_code
    //   var data = this.customerTemp.post_code
    //   getAutofill(data).then(response => {
    //     var result = response.data.results[0]
    //     var address1 = result.address1
    //     var address2 = result.address2
    //     var address3 = result.address3

    //     var getAddress = address1.concat(address2,address3)

    //     // this.temp.address = address
    //     this.customerTempAddress = getAddress
    //     // this.customerTemp.address = getAddress

    //     console.log('address===>',getAddress)
    //     console.log('PostCode Data',result)
    //   })

    // },

    createNewCustomer() {
      const customerData = new FormData();
      customerData.append("name", this.customerTemp.name);
      customerData.append("departmentname", this.customerTemp.departmentname);
      customerData.append("contact_person", this.customerTemp.contact_person);
      customerData.append("title", this.customerTemp.title);
      customerData.append("post_code", this.customerTemp.post_code);
      customerData.append("address", this.customerAddress);
      customerData.append("phone", this.customerTemp.phone);

      this.$refs["dataForm"].validate(valid => {
        if (valid) {
          this.customerTemp.merchant_id = this.$store.getters.userInfo.merchant_id;
          customerData.append("merchant_id", this.customerTemp.merchant_id);
          createCustomer(customerData).then(response => {
            console.log("response");
            console.log(response);
            this.dialogCustomer = false;
            this.$parent.$emit("addedCustomer", response.data.data.customer);
            this.$emit("addedCustomer", response.data.data.customer);
            console.log(response.data);
            // this.$nextTick(() => {
            //   this.$refs['dataForm'].clearValidate()
            // })
            this.dialogCustomer = false;
            // this.resetTemp()
            this.customerTemp = {
              id: undefined,
              discountAmount: 0
            };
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
<style scoped>
.field-label {
  position: relative;
  align-items: center;
  color: #000;
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
}
</style>
