<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input
        :placeholder="$t('table.title')"
        v-model="listQuery.title"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
        clearable
        @clear="handleFilter"
      />
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-search"
        @click="handleFilter"
        >{{ $t("table.search") }}</el-button
      >
      <el-button
        class="filter-item"
        style="margin-left: 10px;"
        type="primary"
        icon="el-icon-plus"
        @click="handleCreate"
        >Shopping Mall</el-button
      >
      <!--      <el-button v-waves :loading="downloadLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">{{ $t('table.export') }}</el-button>-->
    </div>
    <!--    {{ this.temp}}-->
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list"
      border
      fit
      highlight-current-row
      style="width: 150%;"
      @sort-change="sortChange"
    >
      <el-table-column
        :label="$t('table.id')"
        prop="UserProfileId"
        sortable="custom"
        align="center"
        width="65"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Name')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('email')" min-width="200px">
        <template slot-scope="scope">
          <span>{{ scope.row.email }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('User Name')" min-width="200px">
        <template slot-scope="scope">
          <span>{{ scope.row.username }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Mobile')" min-width="200px">
        <template slot-scope="scope">
          <span>{{ scope.row.phone }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Address')" min-width="300px">
        <template slot-scope="scope">
          <span>{{ scope.row.address }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Sub arias')" min-width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.level }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Off Day')" min-width="250px">
        <template slot-scope="scope">
          <span>{{ scope.row.offday }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Thumbnail')" min-width="250px">
        <template slot-scope="scope">
          <img
            :src="scope.row.thumbnail"
            alt="thumbnail"
            height="70"
            width="200"
          />
          <!--          <span>{{ scope.row.thumbnail }}</span>-->
        </template>
      </el-table-column>
      <el-table-column
        :label="$t('table.actions')"
        align="center"
        width="180px"
        class-name="small-padding fixed-width"
      >
        <template slot-scope="scope">
          <el-button
            type="primary"
            size="mini"
            @click="handleUpdate(scope.row)"
            >{{ $t("table.edit") }}</el-button
          >
          <el-button
            type="danger"
            size="mini"
            @click="handleDelete(scope.row)"
            >{{ $t("table.delete") }}</el-button
          >
        </template>
      </el-table-column>
    </el-table>
    <pagination
      style="float:right;margin-top: 15px;"
      :data="list"
      @pagination-change-page="getShoppingMall"
    ></pagination>
    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <!--      {{ this.temp }}-->
      <el-form
        ref="dataForm"
        :rules="rules"
        :model="temp"
        label-position="left"
        label-width="150px"
        style="width: 400px; margin-left:50px;"
      >
        <el-form-item :label="$t('Url: mallhubs.com/')" prop="url">
          <el-input v-model="temp.url" placeholder="URL Code" />
        </el-form-item>
        <el-form-item :label="$t('Name')" prop="name">
          <el-input v-model="temp.name" placeholder="Name" />
        </el-form-item>
        <el-form-item :label="$t('Email')" prop="email">
          <el-input v-model="temp.email" placeholder="Email" />
        </el-form-item>
        <el-form-item :label="$t('User Name')" prop="user_name">
          <el-input v-model="temp.username" placeholder="User Name" />
        </el-form-item>
        <el-form-item
          v-if="dialogStatus == 'create'"
          :label="$t('Password')"
          prop="password"
        >
          <el-input v-model="temp.password" placeholder="Password" />
        </el-form-item>
        <el-form-item v-if="dialogStatus != 'create'" :label="$t('Password')">
          <el-input
            v-model="temp.password"
            type="password"
            placeholder="Password"
          />
        </el-form-item>
        <el-form-item :label="$t('Lat')" prop="lat">
          <el-input v-model="temp.lat" placeholder="Lat" />
        </el-form-item>
        <el-form-item :label="$t('Long')" prop="long">
          <el-input v-model="temp.long" placeholder="long" />
        </el-form-item>
        <el-form-item :label="$t('Address')" prop="address">
          <el-input v-model="temp.address" placeholder="Address" />
        </el-form-item>
        <el-form-item :label="$t('Phone')" prop="phone">
          <el-input v-model="temp.phone" placeholder="Phone" />
        </el-form-item>
        <el-form-item :label="$t('Sub Areas')" prop="subareas">
          <el-tag
            :key="tag"
            v-for="tag in dynamicTags"
            closable
            :disable-transitions="false"
            @close="handleClose(tag)"
          >
            {{ tag }}
          </el-tag>
          <el-input
            class="input-new-tag"
            v-if="inputVisible"
            v-model="inputValue"
            ref="saveTagInput"
            size="mini"
            @keyup.enter.native="handleInputConfirm"
            @blur="handleInputConfirm"
          >
          </el-input>
          <el-button
            v-else
            class="button-new-tag"
            size="small"
            @click="showInput"
            >+ Add Area</el-button
          >
          <!-- <el-input v-model="temp.subareas" type="number" placeholder="Number Of Level"/> -->
        </el-form-item>
        <el-form-item :label="$t('Off Day')" prop="off_day">
          <el-input v-model="temp.offday" placeholder="Off Day" />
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
            <el-button type="primary" size="mini" style="width: 120px;"
              >Click to Upload <i class="el-icon-upload el-icon-right"></i
            ></el-button>
          </el-upload>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">{{
          $t("table.cancel")
        }}</el-button>
        <el-button
          type="primary"
          @click="dialogStatus === 'create' ? createData() : updateData()"
          >{{ $t("table.confirm") }}</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import {
  getShoppingMall,
  createShoppingMall,
  updateShoppingMall,
  deleteShoppingMall
} from "@/api/merchant";
// import { allEmployees } from '@/api/hr'
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils";
import pagination from "laravel-vue-pagination";

export default {
  name: "UnitOfMeasure",
  components: { pagination },
  directives: { waves },
  filters: {
    statusFilter(status) {
      const statusMap = {
        published: "success",
        draft: "info",
        deleted: "danger"
      };
      return statusMap[status];
    }
  },
  data() {
    return {
      dynamicTags: ["Tag 1", "Tag 2", "Tag 3"],
      inputVisible: false,
      inputValue: "",
      search: "",
      tableKey: 0,
      list: null,
      roles: null,
      total: 0,
      listLoading: true,
      listQuery: {
        page: 1,
        limit: 20,
        importance: undefined,
        title: undefined,
        type: undefined,
        sort: "+id"
      },
      importanceOptions: [1, 2, 3],
      sortOptions: [
        { label: "ID Ascending", key: "+id" },
        { label: "ID Descending", key: "-id" }
      ],
      statusOptions: ["published", "draft", "deleted"],
      showReviewer: false,
      temp: {
        currentRoles: [],
        list: []
      },
      currentRoles: [],
      dialogFormVisible: false,
      dialogStatus: "",
      textMap: {
        update: "Edit Shopping Mall",
        create: "Create Shopping Mall"
      },
      dialogPvVisible: false,
      pvData: [],
      files: {
        file: null
      },
      mall_type: "all",
      rules: {
        url: [
          {
            required: false,
            message: "Url Suffinx is required",
            trigger: "blur"
          }
        ],
        name: [
          { required: true, message: "Name is required", trigger: "blur" }
        ],
        email: [
          { required: true, message: "email is required", trigger: "blur" }
        ],
        address: [
          { required: true, message: "address is required", trigger: "blur" }
        ],
        phone: [
          { required: true, message: "phone is required", trigger: "blur" }
        ],
        level: [
          {
            required: true,
            message: "number of level is required",
            trigger: "blur"
          }
        ]
        // off_day: [{ required: true, message: 'off day is required', trigger: 'change' }]
      },
      downloadLoading: false
    };
  },
  computed: {
    ...mapGetters(["name", "userInfo"])
  },
  created() {
    this.mall_type = "location";
    this.getShoppingMall();
  },
  methods: {
    handleClose(tag) {
      this.dynamicTags.splice(this.dynamicTags.indexOf(tag), 1);
    },

    showInput() {
      this.inputVisible = true;
      this.$nextTick(_ => {
        this.$refs.saveTagInput.$refs.input.focus();
      });
    },

    handleInputConfirm() {
      let inputValue = this.inputValue;
      if (inputValue) {
        this.dynamicTags.push(inputValue);
      }
      this.inputVisible = false;
      this.inputValue = "";
    },
    handleCreateFile(file, fileList) {
      // this.file = URL.createObjectURL(file.raw)
      this.files.file = file.raw;
      console.log("fileeeeeeeeeeeees", this.files.file);
    },
    getShoppingMall() {
      this.loading = false;
      var qr = this.mall_type;
      if (this.search.length > 0) qr = qr + "&search=" + this.search;
      getShoppingMall(qr).then(response => {
        this.list = response.data.data;
        // console.log('sdfsdfsdfsdfd')
        // console.log(this.company)
        setTimeout(() => {
          this.listLoading = false;
        }, 1.5 * 1000);
      });
    },
    // getUsers(page) {
    //   if (typeof page === 'undefined') {
    //     page = 1
    //   }
    //   this.loading = false
    //   getUsers(page).then(response => {
    //     // console.log(response.data.Items)
    //     this.list = response.data;
    //     console.log('Log================', response.data)
    //     setTimeout(() => {
    //       this.listLoading = false
    //     }, 1.5 * 1000)
    //   })
    // },
    pushCurrentRole() {
      this.temp.currentRoles = this.currentRoles;
    },
    // getRoles() {
    //   this.loading = false
    //   getRoles().then(response => {
    //     // console.log(response.data.Items)
    //     this.roles = response.data.data
    //     if (this.userInfo.roles.find(role => role.name !== 'super_admin')) {
    //       this.roles = this.roles.filter(role => role.name !== 'admin')
    //     }
    //     this.roles = this.roles.filter(role => role.name !== 'super_admin')
    //     setTimeout(() => {
    //       this.listLoading = false
    //     }, 1.5 * 1000)
    //   })
    // },
    handleFilter() {
      this.listQuery.page = 1;
      if (this.listQuery.title.length > 0) {
        this.search = this.listQuery.title;
      } else {
        this.search = "";
      }
      this.getShoppingMall();
      //this.getCustomerType()
    },
    sortChange(data) {
      const { prop, order } = data;
      if (prop === "id") {
        this.sortByID(order);
      }
    },
    sortByID(order) {
      if (order === "ascending") {
        this.listQuery.sort = "+CustomerTypeId";
      } else {
        this.listQuery.sort = "-CustomerTypeId";
      }
      this.handleFilter();
    },
    resetTemp() {
      this.temp = {};
      this.temp.subareas = [];
    },
    handleCreate() {
      this.resetTemp();
      this.dynamicTags = [];

      this.files.file = null;
      console.log("filessssssss is empty", this.files.file);
      this.dialogStatus = "create";
      // this.temp.role_id = []
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].clearValidate();
      });
    },
    createData() {
      this.$refs["dataForm"].validate(valid => {
        if (valid) {
          this.temp.subareas = [];
          for (var k in this.dynamicTags) {
            this.temp.subareas.push({
              name: this.dynamicTags[k],
              block_number: "none"
            });
          }
          const formData = new FormData();
          formData.append("file", this.files.file);
          formData.append("name", this.temp.name);
          formData.append("url", this.temp.url);
          formData.append("email", this.temp.email);
          formData.append("username", this.temp.username);
          formData.append("lat", this.temp.lat);
          formData.append("long", this.temp.long);
          formData.append("password", this.temp.password);
          formData.append("address", this.temp.address);
          formData.append("level", this.temp.subareas.length);
          formData.append("subareas", JSON.stringify(this.temp.subareas));
          formData.append("off_day", this.temp.offday);
          formData.append("mall_type", this.mall_type);
          formData.append("phone", this.temp.phone);
          console.log("insert data", formData);
          createShoppingMall(formData).then(() => {
            this.getShoppingMall();
            this.dialogFormVisible = false;
            this.$notify({
              title: "Success",
              message: "Successfully Registered",
              type: "success",
              duration: 2000
            });
          });
        }
      });
    },
    generatedata() {
      var fond = false;
      var del = [];
      var add = [];
      for (var k in this.temp.levels) {
        fond = false;
        for (var kd in this.dynamicTags) {
          if (this.dynamicTags[kd] === this.temp.levels[k].name) {
            fond = true;
            break;
          }
        }
        if (!fond) del.push(this.temp.levels[k].id);
      }
      for (kd in this.dynamicTags) {
        fond = false;
        for (k in this.temp.levels) {
          if (this.dynamicTags[kd] === this.temp.levels[k].name) {
            fond = true;
            break;
          }
        }
        if (!fond) add.push(this.dynamicTags[kd]);
      }
      var res = { add: add, del: del };
      return JSON.stringify(res);
    },
    updateData() {
      this.$refs["dataForm"].validate(valid => {
        if (valid) {
          const formData = new FormData();
          formData.append("file", this.files.file);
          formData.append("name", this.temp.name);
          formData.append("url", this.temp.url);
          formData.append("email", this.temp.email);
          formData.append("username", this.temp.username);
          formData.append("lat", this.temp.lat);
          formData.append("long", this.temp.long);
          formData.append("password", this.temp.password);
          formData.append("address", this.temp.address);
          formData.append("level", this.dynamicTags.length);
          formData.append("subareas", this.generatedata());
          formData.append("off_day", this.temp.offday);
          formData.append("phone", this.temp.phone);
          formData.append("mall_type", this.mall_type);
          console.log("update data", formData);
          updateShoppingMall(formData, this.temp.id).then(() => {
            //this.temp.id
            this.getShoppingMall();
            this.dialogFormVisible = false;
            this.$notify({
              title: "Success",
              message: "Successfully Updated",
              type: "success",
              duration: 2000
            });
          });
        }
      });
    },
    handleUpdate(row) {
      this.temp = Object.assign({}, row); // copy obj
      this.temp.subareas = [...this.temp.levels];
      this.dynamicTags = [];
      for (var k in this.temp.levels) {
        this.dynamicTags.push(this.temp.levels[k].name);
      }
      this.dialogStatus = "update";
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].clearValidate();
      });
    },
    handleDelete(row) {
      console.log("delete", row);
      deleteShoppingMall(row.id).then(() => {
        this.getShoppingMall();
        this.$notify({
          title: "Delete",
          message: "Successfully Deleted",
          type: "success",
          duration: 2000
        });
      });
      // const index = this.list.indexOf(row)
      // this.list.splice(index, 1)
    },
    handleFetchPv(pv) {
      fetchPv(pv).then(response => {
        this.pvData = response.data.pvData;
        this.dialogPvVisible = true;
      });
    },
    handleDownload() {
      this.downloadLoading = true;
      import("@/vendor/Export2Excel").then(excel => {
        const tHeader = ["timestamp", "title", "type", "importance", "status"];
        const filterVal = [
          "timestamp",
          "title",
          "type",
          "importance",
          "status"
        ];
        const data = this.formatJson(filterVal, this.list);
        excel.export_json_to_excel({
          header: tHeader,
          data,
          filename: "table-list"
        });
        this.downloadLoading = false;
      });
    },
    formatJson(filterVal, jsonData) {
      return jsonData.map(v =>
        filterVal.map(j => {
          if (j === "timestamp") {
            return parseTime(v[j]);
          } else {
            return v[j];
          }
        })
      );
    }
  }
};
</script>
<style>
.el-tag + .el-tag {
  margin-left: 10px;
}
.button-new-tag {
  margin-left: 10px;
  height: 32px;
  line-height: 30px;
  padding-top: 0;
  padding-bottom: 0;
}
.input-new-tag {
  width: 90px;
  margin-left: 10px;
  vertical-align: bottom;
}
</style>
