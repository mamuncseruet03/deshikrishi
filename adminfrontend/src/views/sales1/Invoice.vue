<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input
        :placeholder="$t('table.title')"
        v-model="listQuery.title"
        style="width: 200px"
        class="filter-item"
        @keyup.enter.native="handleFilter"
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
        style="margin-left: 10px"
        type="primary"
        icon="el-icon-edit"
        @click="handleCreate"
        >{{ $t("table.add") }}</el-button
      >
      <el-button
        v-waves
        :loading="downloadLoading"
        class="filter-item"
        type="primary"
        icon="el-icon-download"
        @click="handleDownload"
        >{{ $t("table.export") }}</el-button
      >
    </div>

    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list"
      border
      fit
      highlight-current-row
      style="width: 100%"
      @sort-change="sortChange"
    >
      <el-table-column
        :label="$t('table.id')"
        prop="InvoiceId"
        sortable="custom"
        align="center"
        width="65"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.InvoiceId }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Shipment/Do')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.ShipmentId }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Invoice Date')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.InvoiceDate }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Invoice Due Date')" min-width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.InvoiceDueDate }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('Invoice Type')" min-width="150px">
        <template slot-scope="scope">
          <!--<span>{{ scope.row.InvoiceTypeId }}</span>-->
          <span>{{ scope.row.InvoiceTypeId }}</span>
        </template>
      </el-table-column>
      <el-table-column
        :label="$t('table.actions')"
        align="center"
        width="230"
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
      v-show="total > 0"
      :total="total"
      :page.sync="listQuery.page"
      :limit.sync="listQuery.limit"
      @pagination="getCustomerType"
    />

    <el-dialog :title="textMap[dialogStatus]" :visible.sync="dialogFormVisible">
      <el-form
        ref="dataForm"
        :rules="rules"
        :model="temp"
        label-position="left"
        label-width="70px"
        style="width: 400px; margin-left: 50px"
      >
        <el-form-item :label="$t('InvoiceId')" prop="ShipmentId" hidden>
          <el-input v-model="temp.InvoiceId" placeholder="ShipmentId" />
        </el-form-item>

        <el-form-item :label="$t('InvoiceName')" prop="InvoiceName">
          <el-input v-model="temp.InvoiceName" placeholder="InvoiceName" />
        </el-form-item>

        <el-form-item :label="$t('ShipmentId')" prop="ShipmentId">
          <el-input v-model="temp.ShipmentId" placeholder="ShipmentId" />
        </el-form-item>

        <el-form-item :label="$t('InvoiceDate')" prop="InvoiceDate">
          <el-input v-model="temp.InvoiceDate" placeholder="InvoiceDate" />
        </el-form-item>

        <el-form-item :label="$t('InvoiceDueDate')" prop="InvoiceDueDate">
          <el-input
            v-model="temp.InvoiceDueDate"
            placeholder="InvoiceDueDate"
          />
        </el-form-item>

        <el-form-item :label="$t('InvoiceTypeId')" prop="InvoiceTypeId">
          <el-input v-model="temp.InvoiceTypeId" placeholder="InvoiceTypeId" />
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

    <el-dialog :visible.sync="dialogPvVisible" title="Reading statistics">
      <el-table
        :data="pvData"
        border
        fit
        highlight-current-row
        style="width: 100%"
      >
        <el-table-column prop="key" label="Channel" />
        <el-table-column prop="pv" label="Pv" />
      </el-table>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogPvVisible = false">{{
          $t("table.confirm")
        }}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { getInvoice, fetchPv, createInvoice, updateInvoice } from "@/api/sales";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination

export default {
  name: "Invoice",
  components: { Pagination },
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
      tableKey: 0,
      list: null,
      total: 0,
      listLoading: true,
      listQuery: {
        page: 1,
        limit: 20,
        importance: undefined,
        title: undefined,
        type: undefined,
        sort: "+id",
      },
      importanceOptions: [1, 2, 3],
      sortOptions: [
        { label: "ID Ascending", key: "+id" },
        { label: "ID Descending", key: "-id" },
      ],
      statusOptions: ["published", "draft", "deleted"],
      showReviewer: false,
      temp: {
        id: undefined,
        importance: 1,
        remark: "",
        timestamp: new Date(),
        title: "",
        type: "",
        status: "published",
      },
      dialogFormVisible: false,
      dialogStatus: "",
      textMap: {
        update: "Edit",
        create: "Create",
      },
      dialogPvVisible: false,
      pvData: [],
      rules: {
        type: [
          { required: true, message: "type is required", trigger: "change" },
        ],
        timestamp: [
          {
            type: "date",
            required: true,
            message: "timestamp is required",
            trigger: "change",
          },
        ],
        title: [
          { required: true, message: "title is required", trigger: "blur" },
        ],
      },
      downloadLoading: false,
    };
  },
  created() {
    this.getInvoice();
  },
  methods: {
    getInvoice() {
      this.loading = true;
      getInvoice().then((response) => {
        console.log(response.data.Items);
        this.list = response.data.Items;
        this.total = response.data.Count;
        setTimeout(() => {
          this.listLoading = false;
        }, 1.5 * 1000);
      });
    },
    handleFilter() {
      this.listQuery.page = 1;
      this.getCustomerType();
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
      this.temp = {
        id: undefined,
        importance: 1,
        remark: "",
        timestamp: new Date(),
        title: "",
        status: "published",
        type: "",
      };
    },
    handleCreate() {
      this.resetTemp();
      this.dialogStatus = "create";
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].clearValidate();
      });
    },
    createData() {
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          this.temp.id = parseInt(Math.random() * 100) + 1024; // mock a id
          // var data1='{"value":{"InvoiceName":null,"ShipmentId":"1","InvoiceDate":"2018-11-06T08:00:00.000Z","InvoiceDueDate":"2018-11-08T08:00:00.000Z","InvoiceTypeId":"1"},"table":null,"action":"insert","antiForgery":"","params":{}}'
          var data =
            '{ "value":{"InvoiceName":"' +
            this.temp.InvoiceName +
            '","ShipmentId":"' +
            this.temp.ShipmentId +
            '","InvoiceDate":"' +
            this.temp.InvoiceDate +
            '","InvoiceDueDate":"' +
            this.temp.InvoiceDueDate +
            '","InvoiceTypeId":"' +
            this.temp.InvoiceTypeId +
            '"},"table":null,"action":"insert","antiForgery":"","params":{}}';
          createInvoice(data).then(() => {
            this.list.unshift(this.temp);
            this.dialogFormVisible = false;
            this.$notify({
              title: "成功",
              message: "创建成功",
              type: "success",
              duration: 2000,
            });
          });
        }
      });
    },
    handleUpdate(row) {
      this.temp = Object.assign({}, row); // copy obj
      this.temp.timestamp = new Date(this.temp.timestamp);
      this.dialogStatus = "update";
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].clearValidate();
      });
    },
    updateData() {
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          const tempData = Object.assign({}, this.temp);
          // var data1 = '{"value":{"InvoiceId":"1","InvoiceName":"00001#INV","ShipmentId":"1","InvoiceDate":"2018-11-06T08:00:00.000Z","InvoiceDueDate":"2018-11-09T08:00:00.000Z","InvoiceTypeId":"1"},"action":"update","keyColumn":"InvoiceId","key":"1","table":null,"antiForgery":"","params":{}}'
          var data =
            '{"value":{"InvoiceId":' +
            tempData.InvoiceId +
            ',"InvoiceName":"' +
            tempData.InvoiceName +
            '","ShipmentId":"' +
            tempData.ShipmentId +
            '","InvoiceDate":"' +
            tempData.InvoiceDate +
            '","InvoiceDueDate":"' +
            tempData.InvoiceDueDate +
            '","InvoiceTypeId":"' +
            tempData.InvoiceTypeId +
            '"},"action":"update","keyColumn":"InvoiceId","key":' +
            tempData.InvoiceId +
            ',"table":null,"antiForgery":"","params":{}}';
          updateInvoice(data).then(() => {
            for (const v of this.list) {
              if (v.InvoiceId === this.temp.InvoiceId) {
                const index = this.list.indexOf(v);
                this.list.splice(index, 1, this.temp);
                break;
              }
            }
            this.dialogFormVisible = false;
            this.$notify({
              title: "成功",
              message: "更新成功",
              type: "success",
              duration: 2000,
            });
          });
        }
      });
    },
    handleDelete(row) {
      this.$notify({
        title: "成功",
        message: "删除成功",
        type: "success",
        duration: 2000,
      });
      const index = this.list.indexOf(row);
      this.list.splice(index, 1);
    },
    handleFetchPv(pv) {
      fetchPv(pv).then((response) => {
        this.pvData = response.data.pvData;
        this.dialogPvVisible = true;
      });
    },
    handleDownload() {
      this.downloadLoading = true;
      import("@/vendor/Export2Excel").then((excel) => {
        const tHeader = ["timestamp", "title", "type", "importance", "status"];
        const filterVal = [
          "timestamp",
          "title",
          "type",
          "importance",
          "status",
        ];
        const data = this.formatJson(filterVal, this.list);
        excel.export_json_to_excel({
          header: tHeader,
          data,
          filename: "table-list",
        });
        this.downloadLoading = false;
      });
    },
    formatJson(filterVal, jsonData) {
      return jsonData.map((v) =>
        filterVal.map((j) => {
          if (j === "timestamp") {
            return parseTime(v[j]);
          } else {
            return v[j];
          }
        })
      );
    },
  },
};
</script>
