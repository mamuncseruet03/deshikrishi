<template>
  <div class="app-container">
    <div>
      <!-- <h4>Product visibility in Ecommecrce</h4> -->
      <h1 class="contents-header__title">
        {{ $t("ecommerce.listing_title") }}
      </h1>
      <p class="contents-header__text" style="margin-bottom: 15px">
        {{ $t("ecommerce.listing_header") }}
      </p>
    </div>

    <div class="cardbox">
      <!-- <div class="cardheaderbox"><b class="mb5 mt8">Ecommerce Products</b></div> -->
      <div class="cardbodybox">
        <el-table :data="data" style="width: 100%">
          <el-table-column :label="$t('ecommerce.table_product')" width="200">
            <template slot-scope="scope">
              <img
                :src="scope.row.thumbnail"
                alt="thumbnail"
                height="70"
                width="100"
              />
            </template>
          </el-table-column>
          <el-table-column :label="$t('ecommerce.table_title')" width="320">
            <template slot-scope="scope"> {{ scope.row.name }} </template>
          </el-table-column>

          <el-table-column :label="$t('Description')" width="320">
            <template slot-scope="scope">
              {{ scope.row.description }}
            </template>
          </el-table-column>

          <el-table-column :label="$t('Price')" width="220">
            <template slot-scope="scope">
              {{ scope.row.selling_price }}
            </template>
          </el-table-column>

          <el-table-column :label="$t('Status')">
            <template slot-scope="scope">
              {{ scope.row.status }}
            </template>
          </el-table-column>

          <el-table-column :label="$t('Action')" fixed="right" width="120">
            <template slot-scope="scope">
              <el-switch
                v-model="show[scope.row.id]"
                active-color="#13ce66"
                inactive-color="#ff4949"
                active-text="Show"
                @change="update(scope.row, show[scope.row.id])"
              >
              </el-switch>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script>
import waves from "@/directive/waves";
import { parseTime } from "@/utils";
import { postJson } from "@/api/general";
import pagination from "laravel-vue-pagination";
import { getToken, getusertype } from "@/utils/auth";
import { createProduct, updateProduct } from "../../api/inventory";
export default {
  name: "ProductType",
  components: { pagination },
  directives: { waves },

  data() {
    return {
      show: [],
      loading: false,
      value: [],
      data: [],
      urls: {
        getproducts: "get/ecommerce/visibility",
      },
      listData: [],
    };
  },
  computed: {},
  created() {
    this.getproducts();
  },
  methods: {
    getimage(row) {
      var r = row.image;
      if (row.image == "" || row.image == null) {
        r = row.product.thumbnail;
      }
      return r;
    },
    showvalue() {
      console.log(this.value);
    },
    showattribute(atr) {
      return atr.attribute_name + ": " + atr.attrribute_value;
    },
    update(row, is_show_ecommerce) {
      console.log("Updatemmmm", row);
      var data = {
        id: row.id,
        merchant_id: row.merchant_id,
        is_show_ecommerce: is_show_ecommerce,
      };

      updateProduct(data, row.id).then(() => {
        this.getProduct();
        this.dialogFormVisible = false;
        this.$notify({
          title: "Saved",
          message: "Successfully Updated",
          type: "success",
          duration: 2000,
        });
      });

      this.getproducts(data);
    },
    getproducts(data = {}) {
      this.loading = true;
      data.token = getToken();
      console.log("Data", data);
      postJson(this.urls.getproducts, data, "all").then((response) => {
        console.log(response.data.data);

        this.data = [...response.data.data.products];
        this.none = [...response.data.data.products];

        this.listData = [...this.none];
        console.log("List data from api", this.listData);
        this.show = [];
        for (var k in this.data) {
          var v = false;
          if (
            this.data[k].is_show_ecommerce == 1 ||
            this.data[k].is_show_ecommerce == "1" ||
            this.data[k].is_show_ecommerce == true ||
            this.data[k].is_show_ecommerce == "true"
          )
            v = true;
          this.show[this.data[k].id] = v;
        }
        console.log("data value", this.data, this.show);
        setTimeout(() => {
          this.loading = false;
        }, 1.5 * 1000);
      });
    },
  },
};
</script>
<style scoped>
.wrapper-listing {
  padding: 30px 30px 30px 30px;
  background-color: #fff;
  border-radius: 15px;
  box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
  transition: all 0.3s cubic-bezier(0, 0, 0.5, 1);
}
.wrapper-listing:hover {
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01, 1.01, 1.01);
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
