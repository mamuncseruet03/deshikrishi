<template>
  <el-card class="box-card">
    <div slot="header" class="clearfix">
      <span>
        <h1>ID: {{ shopinfo.id }}</h1>
      </span>
      <!-- <el-button style="float: right; padding: 3px 0" type="text">Operation button</el-button> -->
    </div>

    <el-card class="box-card-foriotdetail">
      <div class="box-card-foriotdetail-2">
        <img :src="shopinfo.thumbnail" alt="Avatar" class="image-card-2" />
      </div>

      <div class="text-item-for-iot">
        <h3 style="font-size:40px;">Name - {{ shopinfo.name }}</h3>
        <p style="font-size:20px;">Address | {{ shopinfo.shop_address }}</p>
      </div>

      <div class="text-item-2-for-iot">
        <h3>
          <i class="el-icon-document"></i>
          &nbsp;{{ shopinfo.user_name }}
        </h3>
        <p>User Name</p>
      </div>
      <div class="text-item-2-for-iot">
        <h3>
          <i class="el-icon-document"></i>
          &nbsp;{{ shopinfo.monthly_rent }}
        </h3>
        <p>Monthly Rent</p>
      </div>
      <div class="text-item-2-for-iot">
        <h3>
          <i class="el-icon-document"></i>
          &nbsp;{{ shopinfo.agreement_duration }}
        </h3>

        <p>Agreement Duration</p>
      </div>
    </el-card>

    <el-card class="box-card-for-iot">
      <div class="text item for iot">
        <!-- <h4 style=" color:#5CB3FF; float: left; padding: 3px 0">{{shopinfo.shop_name}}</h4> -->
        <h3 @click="dialogVisible_1 = true" type="primary" style=" float: left;">Manage Expenses</h3>

        <el-button
          @click="dialogVisible = true"
          style="float: right;"
          type="primary"
          icon="el-icon-more"
        ></el-button>
        <el-button
          @click="dialogFormVisible = true"
          style="float: right;"
          type="primary"
          icon="el-icon-plus"
        >Add Expenses</el-button>
      </div>

      <!-- <el-button style="float: right; padding: 3px 0" type="text">Operation button</el-button> -->
      <!-- <el-select style="float: right; padding: 3px 3px" v-model="value" placeholder="Select"> -->

      <!-- <el-option
      v-for="item in options"
      :key="item.value"
      :label="item.label"
      :value="item.value">
      </el-option>-->
      <!-- </el-select> -->

      <el-dialog title="Add List" :visible.sync="dialogVisible" width="30%">
        <span>The Display Section</span>
        <span slot="footer" class="dialog-footer">
          <el-button @click="dialogVisible = false">Cancel</el-button>
          <el-button type="primary" @click="dialogVisible = false">Confirm</el-button>
        </span>
      </el-dialog>

      <el-dialog title="Expenses" :visible.sync="dialogVisible_1" width="30%">
        <span>Manage Expenses Section</span>
        <span slot="footer" class="dialog-footer">
          <el-button @click="dialogVisible_1 = false">Cancel</el-button>
          <el-button type="primary" @click="dialogVisible_1 = false">Confirm</el-button>
        </span>
      </el-dialog>

      <div>
        <el-dialog title="Add Expenses" :visible.sync="dialogFormVisible">
          <el-form :model="form">
            <el-form-item label="Title:" :label-width="formLabelWidth">
              <el-input v-model="form.title" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="Description:" :label-width="formLabelWidth">
              <el-input v-model="form.description" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="Amount:" :label-width="formLabelWidth">
              <el-input v-model="form.amount" autocomplete="off"></el-input>
            </el-form-item>
            
            <el-form-item label="Date:" :label-width="formLabelWidth">

                 
    <div class="block">
    
    <el-date-picker
      v-model="paymentdate"
      type="datetime"
      placeholder="Select date and time">
    </el-date-picker>
  </div>
      <!-- type="datetime" -->
  
              
            </el-form-item>

          </el-form>
          <span slot="footer" class="dialog-footer">
            <el-button @click="dialogFormVisible = false">Cancel</el-button>
            <!-- <el-button type="primary" @click="dialogFormVisible = false">Confirm</el-button> -->
            <el-button type="primary" v-on:click="addexpenses">Confirm</el-button>

          </span>
        </el-dialog>
      </div>
    </el-card>

    <el-card class="Add-Expenses-box-card">
      <div>
        <!-- <table >
          <tr>
            <td>ID</td>
            <td>Title</td>
            <td>Description</td>
            <td>Amount</td>
            <td>Date</td>
          </tr>
          <tr v-for="item in addExpenses" v-bind:key="item.id">
            <td>{{item.id}}</td>
            <td>{{item.title}}</td>
            <td>{{item.description}}</td>
            <td>{{item.amount}}</td>
            <td>{{item.payment_date}}</td>
          </tr>
        </table> -->


        
    <el-table
      :data="addExpenses"
      style="width: 100%">
      <el-table-column
        prop="id"
        label="ID"
        width="50">
      </el-table-column>
      <el-table-column
        prop="title"
        label="Title"
        width="150">
      </el-table-column>
      <el-table-column
        prop="description"
        label="Description"
        width="150">
      </el-table-column>
      <el-table-column
        prop="amount"
        label="Amount"
        width="150">
      </el-table-column>
      <el-table-column
        prop="paymentdate"
        label="Date"
        width="200">
      </el-table-column>
    </el-table>
  


        <!-- <h4><b>Title:</b>{{shopinfo.name}} <b>Description:</b> {{shopinfo.address}} <b>Amount:</b> {{shopinfo.advance_pament}} <b>Date & Time:</b> {{shopinfo.advance_payment_date}}</h4>
        <h4><b>Title:</b>{{shopinfo.name}} <b>Description:</b> {{shopinfo.address}} <b>Amount:</b> {{shopinfo.advance_pament}} <b>Date & Time:</b> {{shopinfo.advance_payment_date}}</h4>-->
      </div>
    </el-card>
  </el-card>
</template>

<script>
import axios from 'axios'
import { mapGetters } from 'vuex'
import { getMallItemss, getMerchants, createMerchant, updateMerchant, deleteMerchant, getShoppingMall } from '@/api/merchant'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import { getToken } from '@/utils/auth'
import pagination from 'laravel-vue-pagination'
import { postJson } from '@/api/general'

export default {
  name: 'UnitOfMeasure',
  components: { pagination },
  directives: { waves },
  filters: {
    //     statusFilter(status) {
    //       const simport AddMerchantBymallownerVue from './AddMerchantBymallowner.Vue'
    // tatusMap = {
    //         published: 'success',
    //         draft: 'info',
    //         deleted: 'danger'
    //       }
    //       return statusMap[status]
    //     }
  },
  data() {
    return {
      token:null,
      
      url: {
        getiotdevice: "mallitems/iotdev/",
        getshopinfo: "shopinfo"
      },


      dialogVisible: false,
      dialogVisible_1: false,

      
      paymentdate: '',




      dialogFormVisible: false,
      form: {
        name: '',
        region: '',
        // date1: '',
        // date2: '',
        delivery: false,
        type: [],
        resource: '',
        desc: '',
        title: '',
        description: '',
        amount: '',
        



      },
      addExpenses: [],


      formLabelWidth: '120px',







      








      // dialogVisible: false,
      shopinfo: [],

      tableKey: 0,
      list: { data: [] },
      shoppingMall: null,
      levels: null,
      roles: null,
      total: 0,
      files: {
        logo: null,
        thumbnail: null
      },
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
        currentRoles: [],
        list: [
        ]
      },
      currentRoles: [],
      dialogFormVisible: false,
      dialogStatus: '',
      textMap: {
        update: 'Edit Merchant',
        create: 'Create Merchant'
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        name: [{ required: true, message: 'Name is required', trigger: 'change' }],
        email: [{ required: true, message: 'email is required', trigger: 'change' }],
        user_name: [{ required: true, message: 'user name is required', trigger: 'change' }],
        password: [{ required: true, message: 'password is required', trigger: 'change' }],
        // shopping_mall_name: [{ required: true, message: 'name is required', trigger: 'change' }],
        // levels: [{ required: true, message: 'level is required', trigger: 'change' }]
      },
      downloadLoading: false
    }
  },
  computed: {
    ...mapGetters([
      'name',
      'userInfo'
    ])
  },
  created() {
    this.token=getToken()
    // this.token=this.$route.params.token
    // console.log('rolefond=',this.$getters.userinfo.role)
    console.log("Nur", this.token)
  
    console.log("Nur query of this route ", this.$route.query.id)
    // this.getMerchants()
    this.getiotdevice()
    //  this.getShoppingMall()

  },

  async mounted() {
    // let results = await axios.get("http://localhost:3000/addexpenses");
    // let results = await axios.post("https://backend.mobmalls.com/api/getmallexpenses");

    let results = await axios.post("https://backend.mobmalls.com/api/getmallexpenses",{
          // page:this.form.title,
          page:"all",
          merchant_id:this.shopinfo.id,
          token:this.token



          // description:this.form.description,
          // amount:this.form.amount,
          // paymentdate:this.payment_date,
          
          // shopping_mall_id:this.shopinfo.shopping_mall_id,
          // shopping_mall_level_id:this.shopinfo.shopping_mall_level_id,
          // merchant_id:this.shopinfo.id
      });

    console.log("data",results.data.data)
    this.addExpenses = results.data.data
  },

  methods: {



    async addexpenses()
    {
      console.log("Function is Worked",this.form.title,this.form.description,this.form.amount,this.payment_date,this.token,this.shopinfo.shopping_mall_id,this.shopinfo.shopping_mall_level_id,this.shopinfo.id)
      // let result = await axios.post("http://localhost:3000/addexpenses",{
      //     title:this.form.title,
      //     description:this.form.description,
      //     amount:this.form.amount,
      //     payment_date:this.payment_date,
      //     token:this.token,
      //     shopping_mall_id:this.shopinfo.shopping_mall_id,
      //     shopping_mall_level_id:this.shopinfo.shopping_mall_level_id,
      //     merchant_id:this.shopinfo.id
      // });

      let result = await axios.post("https://backend.mobmalls.com/api/newmallexpense",{
          title:this.form.title,
          description:this.form.description,
          amount:this.form.amount,
          paymentdate:this.paymentdate,
          token:this.token,
          shopping_mall_id:this.shopinfo.shopping_mall_id,
          shopping_mall_level_id:this.shopinfo.shopping_mall_level_id,
          merchant_id:this.shopinfo.id
      });
      console.warn(result);
      if(result.status==201){
        alert("Done")
      }

    },




    getiotdevice() {
      var data = { id: this.$route.query.id }
      console.log("Start");
      postJson(this.url.getshopinfo, data).then(response => {
        this.shopinfo = response.data.data
        console.log("setupinfo=", this.shopinfo)

      })
    },

    // getiotdevice(){
    //   postJson(this.url.getiotdevice+getToken(),null).then(response => {
    //     console.log("Iot diveices", response)
    //   })
    // },

    shosedo() {
      console.log('shosedo()-levels', this.levels)
    },
    handleCreateFileForLogo(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.logo = file.raw
      console.log('fileeeeeeeeeeeees logo', this.files.logo)
    },
    handleCreateFileForThumbnail(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.thumbnail = file.raw
      console.log('fileeeeeeeeeeeees thunbnail', this.files.thumbnail)
    },
    fillShoppingMallLevels(row) {
      // console.log('rowwwwwww',row)
      this.levels = null
      // this.temp.level = null
      const shoppingMall = this.shoppingMall.find(element => element.id === row)
      // console.log('shoppingMall',shoppingMall)
      this.levels = shoppingMall.levels
    },
    clearLevels() {
      this.levels = null
    },
    getShoppingMall() {
      this.loading = false
      getShoppingMall().then(response => {
        this.shoppingMall = response.data.data
        console.log(response.data.data)
        // console.log('sdfsdfsdfsdfd')
        // console.log(this.company)
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    getMerchants(page) {
      if (page > 0) { }
      else { page = 1 }
      this.loading = false
      getMallItemss('mallshop/' + getToken(), page).then(response => {
        // console.log(response.data.Items)
        this.list = response.data.data
        this.shoppingMall = response.data.mall[0]
        this.shopping_mall_name = response.data.mallname
        this.shoppingmallid = response.data.mallid
        this.levels = this.shoppingMall.levels
        if (this.levels.length < 1) { this.temp.level = undefined; }
        console.log('Log================', this.shoppingMall, this.levels, this.list);
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    pushCurrentRole() {
      this.temp.currentRoles = this.currentRoles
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
      }
    },
    handleCreate() {
      //this.levels = null
      this.resetTemp()
      this.dialogStatus = 'create'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    createData() {
      const formData = new FormData()

      formData.append('logo', this.files.logo)
      formData.append('thumbnail', this.files.thumbnail)
      formData.append('name', this.temp.name)
      formData.append('user_name', this.temp.user_name)
      formData.append('lat', this.temp.lat)
      formData.append('long', this.temp.long)
      formData.append('email', this.temp.email)
      formData.append('address', this.temp.address)
      formData.append('mobile', this.temp.mobile)
      formData.append('password', this.temp.password)
      formData.append('shop_address', this.temp.shop_address)
      formData.append('shop_name', this.temp.shop_name)
      formData.append('type', 'shop')

      formData.append('shopping_mall_name', this.shopping_mall_name)
      formData.append('shopping_mall_id', this.shoppingmallid)
      // formData.append('level', this.temp.level)
      formData.append('shopping_mall_level_id', this.temp.level)


      formData.append('whatsApp', this.temp.whatsApp)

      this.listLoading = true
      console.log('data', formData, this.levels, this.shoppingmallid)
      createMerchant(formData).then(response => {
        this.getMerchants()
        setTimeout(() => {
          this.dialogFormVisible = false
          this.$notify({
            title: 'Success',
            message: 'Successfully Added',
            type: 'success',
            duration: 2000
          })
          this.listLoading = false
          // window.location.reload()
        }, 1.5 * 1000)
      })
    },
    updateData() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          const formData = new FormData()
          formData.append('logo', this.files.logo)
          formData.append('thumbnail', this.files.thumbnail)
          formData.append('name', this.temp.name)
          formData.append('user_name', this.temp.user_name)
          formData.append('lat', this.temp.lat)
          formData.append('long', this.temp.long)
          formData.append('email', this.temp.email)
          formData.append('address', this.temp.address)
          formData.append('mobile', this.temp.mobile)
          formData.append('password', this.temp.password)
          formData.append('shop_name', this.temp.shop_name)
          formData.append('shop_address', this.temp.shop_address)
          formData.append('shopping_mall_name', this.shopping_mall_name)
          formData.append('whatsApp', this.temp.whatsApp)
          // formData.append('level', this.temp.level)

          formData.append('shopping_mall_id', this.shoppingmallid)
          // formData.append('level', this.temp.level)
          formData.append('shopping_mall_level_id', this.temp.level)

          updateMerchant(formData, this.temp.id).then(() => {
            this.getMerchants()
            this.resetFilte()
            this.resetTemp()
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
    handleUpdate(row) {
      console.log('row', row)
      // this.temp.shopping_mall_name = row
      this.temp = Object.assign({}, row) // copy obj
      this.temp.shopping_mall_name = row.shopping_mall_id
      this.temp.level = row.shopping_mall_level_id
      // this.levels = null
      this.dialogStatus = 'update'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['dataForm'].clearValidate()
      })
    },
    handleDelete(row) {
      deleteMerchant(row.id).then(() => {
        this.getMerchants()
        this.$notify({
          title: 'Delete',
          message: 'Successfully Deleted',
          type: 'success',
          duration: 2000
        })
      })
    },
    resetFilte() {
      this.files = {
      }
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


<style>
.devboard {
  width: 100%;
  height: 1080px;
  background-color: #34495e;
  color: white;
}

.el-collapse-item__header {
  background-color: #5cb3ff;
  border-radius: 0px;
  margin-top: 4px;
}
.el-collapse-item-title-custom {
  text-align: center;
  width: 100%;
  color: white;
  font-size: medium;
}

.card {
  box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);
  transition: 0.3s;
  width: 300px;
  height: 430px;
  border-radius: 5px;
  float: left;
  margin-left: 50px;
  margin-top: 10px;
  /* margin-bottom: 10px; */
  background-color: #6d7b8d;

  /* border: 0px; */
}

.card:hover {
  box-shadow: 0 20px 30px 0 rgba(0, 0, 0, 0.2);
}

img {
  border-radius: 20px 20px 20px 20px;
}

.image-card-2 {
  width: 95%;
  height: 80%;
}

.container {
  padding: 12px 25px;
}

.button {
  display: inline-block;
  padding: 8px 12px;
  font-size: 11px;
  cursor: pointer;
  text-align: center;
  text-decoration: none;
  outline: none;
  color: #fff;
  background-color: #6d7b8d;
  border: none;
  border-radius: 15px;
  box-shadow: 0 9px #999;
  margin-left: 10px;
  margin-top: 10px;
}

.button:hover {
  background-color: #34495e;
}

.button:active {
  background-color: #0020c2;
  box-shadow: 0 5px #666;
  transform: translateY(4px);
}

.button-div-1 {
  padding: 0px 5px;
  position: absolute;
  top: 575px;
}

.my-container-1 {
  position: absolute;
  top: 480px;
  margin: 190px;
}

.my-button-1 {
  width: 150px;
  height: 150px;
  border: none;
  border-radius: 100px;
  outline: none;
  /* background: #b71540; */
  color: white;
  /* outline-style:initial; */
  cursor: pointer;
  background-color: #0c090a;
  box-shadow: 0 5px 10px rgba(0, 0, 0, 0.15);
}
.my-button-1:hover {
  background: #0020c2;
}

.el-button-status-1 {
  position: absolute;
  width: 180px;
  top: 830px;
  left: 85px;
  background-color: #6d7b8d;
  background: #6d7b8d;
  border: none;
  /* margin-left: 50px; */
}
.el-button-status-1:hover {
  background: #0020c2;
}

.el-button-status-2 {
  position: absolute;
  width: 180px;
  top: 830px;
  left: 285px;
  background-color: #6d7b8d;
  background: #6d7b8d;
  border: none;
  /* margin-left: 100px; */
}
.el-button-status-2:hover {
  background: #0020c2;
}

/* --------------***********---------------- */

/* --------------------------********************---------------------------- */

.onoffswitch {
  position: relative;
  width: 90px;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
}
.onoffswitch-checkbox {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.onoffswitch-label {
  display: block;
  overflow: hidden;
  cursor: pointer;
  border: 2px solid #999999;
  border-radius: 20px;
}
.onoffswitch-inner {
  display: block;
  width: 200%;
  margin-left: -100%;
  transition: margin 0.3s ease-in 0s;
}
.onoffswitch-inner:before,
.onoffswitch-inner:after {
  display: block;
  float: left;
  width: 50%;
  height: 30px;
  padding: 0;
  line-height: 30px;
  font-size: 14px;
  color: white;
  font-family: Trebuchet, Arial, sans-serif;
  font-weight: bold;
  box-sizing: border-box;
}
.onoffswitch-inner:before {
  content: "Open";
  padding-left: 10px;
  background-color: #82c91e;
  color: #ffffff;
}
.onoffswitch-inner:after {
  content: "Closed";
  padding-right: 10px;
  background-color: #999999;
  color: #eeeeee;
  text-align: right;
}
.onoffswitch-switch {
  display: block;
  width: 18px;
  margin: 6px;
  background: #ffffff;
  position: absolute;
  top: 0;
  bottom: 0;
  right: 56px;
  border: 2px solid #999999;
  border-radius: 20px;
  transition: all 0.3s ease-in 0s;
}
.onoffswitch-checkbox:checked + .onoffswitch-label .onoffswitch-inner {
  margin-left: 0;
}
.onoffswitch-checkbox:checked + .onoffswitch-label .onoffswitch-switch {
  right: 0px;
}

.offonswitch-1 {
  margin-left: 100px;
}

.text {
  font-size: 14px;
}

.item {
  margin-bottom: 18px;
  /* text-align: center; */
}

.clearfix:before,
.clearfix:after {
  display: table;
  content: "";
}
.clearfix:after {
  clear: both;
}

.box-card {
  width: 100%;
  height: 100%;
}

.text-item-for-iot {
  /* width: 95%;
    height: 80%; */
  color: #5cb3ff;
  padding: 18px 0px;
}

.text-item-2-for-iot {
  margin-top: 70px;
  margin-right: 150px;
  float: left;
}

.box-card-foriotdetail {
  width: 95%;
  float: left;
  margin-left: 20px;
}

.box-card-foriotdetail-2 {
  width: 400px;
  height: 300px;
  float: left;
  margin-right: 100px;
  margin-bottom: 10px;
}

.box-card-for-iot {
  width: 95%;
  margin-left: 20px;
}

.p {
  font-family: "Times New Roman", Times, serif;
}
/* .h1{
  font-family: "Lucida Console", "Courier New", monospace;
} */
.h1,
h3,
h4 {
  font-family: "Times New Roman", Times, serif;
}

/* .h1{
  font-family: "Times New Roman", Bold;
} */

/* .text {
    font-size: 14px;
  }

  .item {
    padding: 18px 0;
  }

  .box-card {
    width: 480px;
  } */
.Add-Expenses-box-card {
  width: 800px;
  /* height: 100%; */
  margin-left: 20px;
  margin-top: 20px;
}
</style>