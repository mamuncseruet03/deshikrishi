<template>
  <div class="pageContents">
    <div class="pageContentHeader">
      <el-container style="padding-left: 34px">
        <!--        {{ salesConfigList }}-->
        <!--        {{ filteredMerchants }}-->
        <el-header>Invoice</el-header>
      </el-container>
    </div>
    <div class="invoiceContainer">
      <div class="InvoiceDetailsContainer">
        <el-row :gutter="20" class="InvoiceDetailsContainer-row">
          <el-form
            ref="topForm"
            :model="topForm"
            :rules="rules"
            label-position="right"
            label-width="120px"
            size="mini"
          >
            <el-col :span="8" class="companyDetails" style="padding-left: 20px">
              <el-form-item label="Merchant" prop="selectedMerchant">
                <el-select
                  v-model="topForm.selectedMerchant"
                  filterable
                  placeholder="Select Merchant"
                  @change="fillMerchantInformation(topForm.selectedMerchant)"
                >
                  <!--                  <el-button type="text" icon="el-icon-plus" style="padding-left: 15px" @click="handleCreateCustomer">Add Customer</el-button>-->
                  <el-option
                    v-for="item in merchants"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                  >
                    <span style="float: left">{{ item.name }}</span>
                    <span
                      style="float: right; color: #8492a6; font-size: 13px"
                      >{{ item.discountAmount }}</span
                    >
                  </el-option>
                </el-select>
              </el-form-item>
              <el-row>
                <el-col :span="10" class="merchantInfo">
                  <img
                    :src="merchant.shop_logo"
                    height="auto"
                    width="150px"
                  /><br />
                  <span
                    ><strong>{{ merchant.shop_name }}</strong></span
                  ><br />
                  <span>{{ merchant.shop_address }}</span
                  ><br />
                  <span>{{ merchant.email }}</span
                  ><br />
                  <span>{{ merchant.mobile }}</span>
                </el-col>
              </el-row>
            </el-col>
            <el-col :span="8">
              <el-form-item label="Customer" prop="selectedCustomer">
                <el-select
                  v-model="topForm.selectedCustomer"
                  filterable
                  placeholder="Select Customer"
                  @change="fillCustomerInformation()"
                >
                  <el-button
                    type="text"
                    icon="el-icon-plus"
                    style="padding-left: 15px"
                    @click="handleCreateCustomer"
                    >Add Customer</el-button
                  >
                  <el-option
                    v-for="item in filteredCustomers"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                  >
                    <span style="float: left">{{ item.name }}</span>
                    <span
                      style="float: right; color: #8492a6; font-size: 13px"
                      >{{ item.discountAmount }}</span
                    >
                  </el-option>
                </el-select>
              </el-form-item>
              <el-row>
                <el-col :span="10" class="customerInfo">
                  <span
                    ><strong>{{
                      showCustomerDetails.customer_name
                    }}</strong></span
                  ><br />
                  <span>{{ showCustomerDetails.customer_phone }}</span
                  ><br />
                  <span>{{ showCustomerDetails.customer_email }}</span
                  ><br />
                  <span>{{ showCustomerDetails.customer_address }}</span>
                </el-col>
              </el-row>
            </el-col>
            <el-col :span="6">
              <el-form-item label="Invoice number" prop="invoiceNumber">
                <el-input v-model="topForm.invoiceNumber"></el-input>
              </el-form-item>
              <el-form-item label="Ref Number">
                <el-input v-model="topForm.purchaseOrder"></el-input>
              </el-form-item>
              <el-form-item label="Date of issue" required>
                <el-date-picker
                  v-model="topForm.date"
                  type="date"
                  aria-required="true"
                  value-format="yyyy-MM-dd"
                  placeholder="Pick a date"
                  style="width: 100%"
                ></el-date-picker>
              </el-form-item>
              <el-form-item
                v-show="isVatAndTax == true"
                label="Amounts are"
                prop="amountAre"
              >
                <el-select
                  v-model="topForm.amountAre"
                  placeholder="Please Select"
                  @change="selectedAmountAre(topForm.amountAre)"
                >
                  <el-option
                    v-for="amount in amountsAre"
                    :key="amount.value"
                    :label="amount.label"
                    :value="amount.value"
                    style="width: 100%"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-form>
        </el-row>
      </div>
      <div class="InvoiceLinesContainer">
        <el-row>
          <el-col :span="21" :offset="1" class="invoiceLinesContainerCol">
            <invoice-table
              :is-discount="isDiscount"
              :is-vat-and-tax="isVatAndTax"
              :items="items"
              :products="filteredProductList"
              :units="units"
              :top-form="topForm"
              :table-summary="tableSummary"
              :tax-and-vat="taxAndVat"
              :sales-config-list="salesConfigList"
              @addedProduct="addedProduct"
            />
          </el-col>
        </el-row>
      </div>
      <div class="buttonsContainer" style="width: 100%">
        <el-row style="margin-bottom: 5px">
          <el-col :span="4" :offset="20" style="margin-left: 82.66%">
            <el-button type="primary" size="mini" @click="createData()"
              >Save</el-button
            >
          </el-col>
        </el-row>
      </div>
    </div>
    <!--    This modal for Add customer-->
    <add-customer-dialog
      :merchants="merchants"
      :dialog-customer="dialogCustomer"
      @handleDialogClose="handleDialog"
      @addedCustomer="addedCustomer"
    />
  </div>
</template>

<script>
// import { getCompany } from '@/api/userRole'
import {
  getProducts,
  getProductCategoriesForDialog,
  getCustomers,
  getAllMerchant,
  createInvoiceOrder,
  getSalesInvoiceConfig,
} from "@/api/sales";
import waves from "@/directive/waves"; // Waves directive
import pagination from "laravel-vue-pagination";
import InvoiceTable from "@/views/components/invoice/InvoiceTable";
import AddCustomerDialog from "@/views/components/AddCustomerDialog";
import banking from "../../api/banking";
var moment = require("moment/moment");
export default {
  name: "CreateInvoice",
  components: { pagination, InvoiceTable, AddCustomerDialog },
  directives: { waves },
  filters: {
    statusFilter(status) {
      const statusMap = {
        published: "success",
        draft: "info",
        deleted: "danger",
      };
      return statusMap[status];
    },
  },
  data() {
    return {
      isDiscount: false,
      isVatAndTax: false,
      company: null,
      merchant: [],
      productList: [],
      filteredProductList: [],
      merchants: [],
      filteredCustomers: [],
      categories: [],
      salesConfigList: [],
      showCustomerDetails: {
        customer_name: "",
        customer_address: "",
        customer_phone: "",
        customer_email: "",
      },
      taxAndVat: [],
      description: "",
      customerLists: null,
      dialogCustomer: false,
      units: [
        {
          label: "QTY",
          val: "qty",
        },
        {
          label: "HRS",
          val: "hrs",
        },
      ],
      tableSummary: {
        noteOfCustomer: "",
        subTotal: 0,
        taxType: 0,
        discount: 0,
        total: 0,
        amountPaid: 0,
        amountDue: 0,
      },
      items: [
        {
          product_id: null,
          description: null,
          unitType: "",
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0,
        },
        {
          product_id: null,
          description: null,
          unitType: "",
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0,
        },
        {
          product_id: null,
          description: null,
          unitType: "",
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0,
        },
        {
          product_id: null,
          description: null,
          unitType: "",
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0,
        },
      ],
      productTemp: {},
      customerTemp: {
        id: undefined,
        giveDiscount: false,
        discountBy: "selling_price",
        discountAmount: 0,
      },
      amountsAre: [
        {
          value: "inclusive",
          label: "TAX/VAT Type Inclusive",
        },
        {
          value: "exclusive",
          label: "TAX/VAT Type Exclusive",
        },
      ],
      topForm: {
        selectedCustomer: null,
        selectedMerchant: null,
        date: this.$store.getters.createInvoiceDate,
        invoiceNumber: "",
        purchaseOrder: "",
        amountAre: "",
      },
      rules: {
        amountAre: [
          { required: true, message: "Field is required", trigger: "change" },
        ],
        invoiceNumber: [
          {
            required: true,
            message: "Invoice number is required",
            trigger: "blur",
          },
        ],
        selectedCustomer: [
          {
            required: true,
            message: "Customer is required",
            trigger: "change",
          },
        ],
        selectedMerchant: [
          {
            required: true,
            message: "Merchant is required",
            trigger: "change",
          },
        ],
      },
    };
  },
  created() {
    this.getCustomerLists();
    this.getInvoiceConfigList();
    this.generateData();
    this.getProductsLists();
    // this.getCompany()
    this.getTaxCode();
    this.getMerchants();
    this.getProductCategories();
  },
  methods: {
    getInvoiceConfigList() {
      this.listLoading = true;
      getSalesInvoiceConfig().then((response) => {
        // console.log('sales config list', response.data.data)
        this.salesConfigList = response.data.data;
        const discountObject = this.salesConfigList.find(
          (element) => element.item_name_value === "discount"
        );
        // console.log('Discountllllllcrete',discountObject)
        if (discountObject.default_value !== "0") {
          this.isDiscount = true;
          // console.log('inside loop',this.isDiscount)
        }
        const vatAndTaxObject = this.salesConfigList.find(
          (element) => element.item_name_value === "vatAndTax"
        );
        // console.log('Vat and Tax sfsdf',vatAndTaxObject)
        if (vatAndTaxObject.is_active === 1) {
          this.isVatAndTax = true;
        }
        for (let j = 0; j < this.salesConfigList.length; j++) {
          // console.log('ddsdffffffffff')
          // console.log(this.salesConfigList[j]);
          if (this.salesConfigList[j].item_name_value === "amount") {
            this.topForm.amountAre = this.salesConfigList[j].default_value;
          }
        }
        this.listLoading = false;
      });
    },
    getTaxCode() {
      banking.GetTaxCode().then((response) => {
        if (response.status === 200) {
          if (response.data.code === 200) {
            this.taxAndVat = response.data.data["tax-code"].map((o) => {
              let obj = {};
              obj.label = o.Code;
              obj.value = o.Amount;
              return obj;
            });
          }
        }
      });
    },
    reseTshowCustomerDetails() {
      this.showCustomerDetails.customer_name = "";
      this.showCustomerDetails.customer_email = "";
      this.showCustomerDetails.customer_phone = "";
      this.showCustomerDetails.customer_address = "";
    },
    selectedAmountAre(data) {
      // console.log('amount are ', data)
      this.topForm.amountAre = data;
      // console.log('dddddd', this.topForm.amountAre)
    },
    handleDialog(option) {
      this.dialogCustomer = option;
    },
    generateData() {
      this.topForm.invoiceNumber = "IV-" + new Date().getTime();
    },
    addedProduct() {
      this.getProductsLists();
    },
    addedCustomer() {
      this.getCustomerLists();
    },
    getProductsLists() {
      getProducts().then((response) => {
        this.productList = response.data.data.product;
      });
    },
    getMerchants() {
      this.loading = true;
      getAllMerchant().then((response) => {
        this.merchants = response.data.data;
        setTimeout(() => {
          // this.listLoading = false
        }, 1.5 * 1000);
      });
    },
    getProductCategories() {
      this.listLoading = true;
      getProductCategoriesForDialog().then((response) => {
        console.log("product category;;;;;;=>", response.data.data);
        this.categories = response.data.data;
        setTimeout(() => {
          this.listLoading = false;
        }, 1.5 * 1000);
      });
    },
    getCompany() {
      this.loading = false;
      getCompany().then((response) => {
        this.company = response.data.data;
        // console.log('sdfsdfsdfsdfd')
        // console.log(this.company)
        setTimeout(() => {
          this.listLoading = false;
        }, 1.5 * 1000);
      });
    },
    fillCustomerInformation(row) {
      // console.log('sdfsadfsadfsdfas')
      // console.log(this.topForm.selectedCustomer)
      if (this.topForm.selectedCustomer !== null) {
        const result = this.customerLists.find(
          ({ id }) => id === this.topForm.selectedCustomer
        );
        this.showCustomerDetails.customer_name = result.name;
        this.showCustomerDetails.customer_address = result.address;
        this.showCustomerDetails.customer_phone = result.phone;
        if (result.email === "undefined" || result.email === "null") {
          this.showCustomerDetails.customer_email = "";
        }
        this.showCustomerDetails.customer_email = result.email;
      } else {
        return false;
      }
    },
    fillMerchantInformation(row) {
      // console.log('selected merchant',row)
      if (this.topForm.selectedMerchant !== null) {
        const result = this.merchants.find(
          ({ id }) => id === this.topForm.selectedMerchant
        );
        this.merchant = result;
        console.log("selected merchant", this.merchant);
        this.topForm.selectedCustomer = null;
        this.reseTshowCustomerDetails();
        // this.showCustomerDetails = null
        const filterCustomer = this.customerLists.filter(
          (element) => element.merchant_id === this.topForm.selectedMerchant
        );
        console.log("filterCustomer x", filterCustomer);
        console.log("filteredCustomers x", this.customerLists);
        this.filteredCustomers = filterCustomer;
        const filterProduct = this.productList.filter(
          (element) => element.merchant_id === this.topForm.selectedMerchant
        );
        this.filteredProductList = filterProduct;
      } else {
        return false;
      }
    },
    resetTopForm() {
      this.topForm = {
        selectedCustomer: this.topForm.selectedCustomer,
        date: this.$store.getters.createInvoiceDate,
        invoiceNumber: "IV-" + new Date().getTime(),
        purchaseOrder: "",
        amountAre: this.topForm.amountAre,
      };
    },
    resetProductTemp() {
      this.items = [
        {
          product_id: null,
          description: null,
          unitType: "",
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0,
        },
        {
          product_id: null,
          description: null,
          unitType: "",
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0,
        },
        {
          product_id: null,
          description: null,
          unitType: "",
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0,
        },
        {
          product_id: null,
          description: null,
          unitType: "",
          unitValue: null,
          unitPrice: 0,
          taxType: null,
          taxTypeValue: 0,
          discount: null,
          discountAmount: 0,
          amount: 0,
        },
      ];
    },
    resetTableSummary() {
      this.tableSummary = {
        noteOfCustomer: "",
        subTotal: 0,
        taxType: 0,
        discount: 0,
        total: 0,
        amountPaid: 0,
        amountDue: 0,
      };
    },
    resetCustomerInfoTemp() {
      this.showCustomerDetails = {
        customer_name: "",
        customer_address: "",
        customer_phone: "",
        customer_email: "",
      };
    },
    createData() {
      this.$refs["topForm"].validate((valid) => {
        if (valid) {
          const filteredItems = [...this.items].filter(
            (o) => o.product_id !== null
          );
          const mapItemsWithProductDetails = filteredItems.map((obj) => ({
            ...obj,
            product: this.productList.find(
              (element) => element.id === obj.product_id
            ),
            vatAndTax: null,
          }));
          const data = {
            customer_id: this.topForm.selectedCustomer,
            merchant_id: this.topForm.selectedMerchant,
            purchase_number: this.topForm.purchaseOrder,
            invoice_number: this.topForm.invoiceNumber,
            date_of_issue: this.topForm.date,
            amount_are: this.topForm.amountAre,
            customer_note: this.tableSummary.noteOfCustomer,
            sub_total: this.tableSummary.subTotal,
            tax_type_total: this.tableSummary.taxType,
            discount_total: this.tableSummary.discount,
            total: this.tableSummary.total,
            amount_paid: this.tableSummary.amountPaid,
            amount_due: this.tableSummary.amountDue,
            list: mapItemsWithProductDetails,
          };
          const firstDayOfMonth = moment()
            .startOf("month")
            .format("YYYY-MM-DD");
          if (this.topForm.date < firstDayOfMonth) {
            console.log("Invalid date");
            this.$notify({
              title: "Error",
              message: "Date must select within month or future",
              type: "error",
              duration: 2000,
            });
          } else {
            // date is future
            console.log("payLoadlllll=>", data);
            createInvoiceOrder(data).then((response) => {
              if (response.status === 200) {
                // console.log('sssssssssssssssss')
                this.resetTopForm();
                this.resetProductTemp();
                this.resetTableSummary();
                this.getInvoiceConfigList();
                this.resetFile();
                this.resetCustomerInfoTemp();
                // this.$router.push({ path: 'all-invoices' })
                this.$notify({
                  title: "Saved",
                  message: "Invoice Created Successfully",
                  type: "success",
                  duration: 2000,
                });
              }
            });
          }
        }
      });
    },
    resetFile() {
      this.files = {
        file: null,
      };
    },
    getCustomerLists() {
      getCustomers().then((response) => {
        this.customerLists = response.data.data.customer;
        console.log(
          "response.data.data.customer=>",
          response.data.data.customer
        );
      });
    },
    resetTemp() {
      this.customerTemp = {
        id: undefined,
        discountAmount: 0,
      };
    },
    handleCreateCustomer() {
      // console.log('ssssssssss', this.dialogCustomer)
      this.resetTemp();
      this.dialogCustomer = true;
    },
  },
};
</script>
<style scoped>
.pageContentHeader {
  font-size: 23px;
}
.InvoiceDetailsContainer-row.el-row {
  margin-left: 10px;
  margin-bottom: 29px;
}
.input-group-left {
  position: relative;
  display: table;
  border-collapse: separate;
}
.customerInfo.el-col.el-col-10 {
  margin-left: 119px;
  font-size: 13px;
}
.merchantInfo.el-col.el-col-10 {
  margin-left: 40px;
  font-size: 13px;
}
.companyDetails.el-col.el-col-6 {
  font-size: 14px;
}
.el-upload-dragger .el-icon-upload {
  font-size: 35px;
  color: #c0c4cc;
  /* margin: 40px 0 16px; */
  /*line-height: 49px;*/
}
.avatar-uploader.thumbnail.el-upload-dragger {
  height: 38px;
  width: 98px;
}
/*.avatar-uploader {*/
/*  padding: 5px 0px;*/
/*}*/
/*.thumbnail .el-upload--picture-card {*/
/*  width: 80px;*/
/*  height: 80px;*/
/*  background-color: #1e1e1f;*/
/*  border: none;*/
/*}*/
</style>
