<template>
  <div class="app-container">
    <div>
      <!-- <h4>Visible order in Ecommecrce</h4> -->
      <h1 class="contents-header__title">{{ $t("ecommerce.order_title") }}</h1>
      <p class="contents-header__text" style="margin-bottom: 15px">
        {{ $t("ecommerce.order_subtitle") }}
      </p>
    </div>

    <!-- <span style="font-size: smaller;">To Sort, Drag & Drop the product</span> -->

    <div class="cardbox">
      <div class="cardheaderbox">
        <b class="mb5 mt8">{{ $t("ecommerce.listing_header") }}</b>
      </div>
      <div class="cardbodybox">
        <!-- <div class="cardleftbox">
          <span>notregistered</span>
        </div>
        <div class="cardrightbox">
          <el-button type="success" plain>card informatio registration</el-button>
        </div> -->
        <div
          class="custom-tree-node"
          style="height: 30px; margin-top: 4px; margin-left: 30px; width: 100%"
        >
          <span class="custom-tree-node">
            <span class="k1 th">{{ $t("ecommerce.table_order") }}</span>
            <span style="width: 450px" class="th">{{
              $t("ecommerce.table_product")
            }}</span>
            <span class="k2 tc th" width="100px">{{
              $t("ecommerce.table_title")
            }}</span>
            <span class="k3 tc th">{{ $t("ecommerce.table_price") }}</span>
          </span>
        </div>
        <el-tree
          :data="orderData"
          node-key="id"
          default-expand-all
          :expand-on-click-node="false"
          @node-drag-start="handleDragStart"
          @node-drag-enter="handleDragEnter"
          @node-drag-leave="handleDragLeave"
          @node-drag-over="handleDragOver"
          @node-drag-end="handleDragEnd"
          @node-drop="handleDrop"
          draggable
          :allow-drop="allowDrop"
          :allow-drag="allowDrag"
        >
          <div
            class="custom-tree-node"
            style="
              height: 60px;
              margin-top: 4px;
              margin-bottom: 4px;
              width: 100%;
            "
            slot-scope="{ node, data }"
          >
            <span class="custom-tree-node">
              <span class="k1">
                <el-tag size="medium" width="100">{{
                  data.ecommerce_product_order + 1
                }}</el-tag>
              </span>
              <img :src="data.thumbnail" height="50" width="50" />
              <span class="k2">{{ data.name }}</span>
              <span class="k3">{{ data.description }}</span>
              <span class="k3">{{ data.selling_price }}</span>
            </span>
          </div>
        </el-tree>
      </div>
    </div>

    <!-- <div class="filter-container">
      <h4 style="text-align:center;">To Sort, Drag & Drop the product</h4>
    </div>
    <div class="wrapper-listOrder">
      <div class="custom-tree-node" style="height:30px;margin-top: 4px;margin-left: 30px;width: 100%;" >
        <span class="custom-tree-node" >
          <span class="k1 th">Order</span>
          <span style="width:50px;" class="th">Product</span>
          <span class="k2 tc th">Title</span>
          <span class="k3 tc th">Attributes</span>
        </span>
      </div>
      <el-tree
        :data="data"
        node-key="id"
        default-expand-all
        :expand-on-click-node="false"
        @node-drag-start="handleDragStart"
        @node-drag-enter="handleDragEnter"
        @node-drag-leave="handleDragLeave"
        @node-drag-over="handleDragOver"
        @node-drag-end="handleDragEnd"
        @node-drop="handleDrop"
        draggable
        :allow-drop="allowDrop"
        :allow-drag="allowDrag">
        <div class="custom-tree-node" style="height:60px;margin-top: 4px;margin-bottom: 4px;width: 100%;" slot-scope="{ node, data }">
        <span class="custom-tree-node" >
          <span class="k1"><el-tag type="danger"  size="medium">{{data.ecommerce_product_order}}</el-tag></span>
          <span style="width:10px;"></span>
          <img :src="getimage(data)" height="50" width="50" />
          <span style="width:10px"></span>
          
          <span class="k2">{{ data.label }}</span>
          
          <span class="k3"><el-tag v-for="atr in data.attributes"  size="medium">{{showattribute(atr)}}</el-tag></span>        
        </span>
        </div>
      </el-tree> 
    </div> -->
  </div>
</template>

<script>
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils";
import { postJson } from "@/api/general";
import pagination from "laravel-vue-pagination";
import { getToken, getusertype } from "@/utils/auth";
export default {
  name: "ProductType",
  components: { pagination },
  directives: { waves },

  data() {
    return {
      show: [],
      lst: [],
      loading: false,
      value: [],
      data: [],
      orderData: [],
      urls: {
        getproducts: "get/ecommerce/order",
        updateorder: "update/ecommerce/order",
      },
      defaultProps: {
        label: "barcode",
      },
    };
  },
  computed: {},
  created() {
    this.getproducts();
  },

  methods: {
    handleDragStart(node, ev) {
      console.log("Drag started", node);
    },

    handleDragEnter(draggingNode, dropNode, ev) {
      console.log("Drag entered", dropNode);
    },

    handleDragLeave(draggingNode, dropNode, ev) {
      console.log("Drag left", dropNode);
    },

    handleDragOver(draggingNode, dropNode, ev) {
      console.log("Drag over", dropNode);
    },

    handleDragEnd(draggingNode, dropNode, dropType, ev) {
      this.rearrange(draggingNode.id, dropNode.id, dropType);
      console.log("Drag ended", draggingNode.id, dropNode.id);
    },

    handleDrop(draggingNode, dropNode, dropType, ev) {
      //this.rearrange(draggingNode.id, dropNode.id, dropType);
      console.log("Node dropped: ", draggingNode.id, dropNode.id, dropType);
    },

    rearrange(id_a, id_r, dropType) {
      const orderDataCopy = [...this.orderData];
      console.log(orderDataCopy);
      let arrData = [];
      orderDataCopy.forEach((element, index) => {
        element.ecommerce_product_order = index + 1;
        arrData.push(element);
      });

      this.orderData = arrData;
      this.updateOrderData();
      // this.getproducts();
      return;
    },

    allowDrop(draggingNode, dropNode, type) {
      return type !== "inner"; // Prevent dropping inside nodes
    },

    allowDrag(draggingNode) {
      return true; // Allow dragging of all nodes
    },

    updateOrderData() {
      console.log(this.orderData);
      const updatedData = this.orderData.map((item, index) => ({
        id: item.id,
        ecommerce_product_order: index,
      }));

      postJson(this.urls.updateorder, {
        upd: updatedData,
        token: getToken(),
      }).then((response) => {
        if (response.data) {
          this.$notify({
            title: "Success",
            message: "Product order updated successfully.",
            type: "success",
            duration: 2000,
          });
          this.getproducts();
        } else {
          this.$notify({
            title: "Error",
            message: "Failed to update order.",
            type: "error",
            duration: 2000,
          });
        }
      });
    },

    getproducts(data = {}) {
      this.loading = true;
      this.lst = [];
      data.token = getToken();
      console.log("Data", data);
      postJson(this.urls.getproducts, data, "all").then((response) => {
        console.log(response.data.data);
        //var value = [...response.data.data.stock.show]
        this.data = [...response.data.data];
        this.none = [...response.data.data];

        this.orderData = [...this.none].sort((a, b) => {
          return a.ecommerce_product_order - b.ecommerce_product_order;
        });

        //this.show=[]

        /*
         this.datatree = [...response.data.data.products];
        for (var k in this.data) {
          // var v = false
          // if(this.data[k].is_show_ecommerce == 1 || this.data[k].is_show_ecommerce == '1' || this.data[k].is_show_ecommerce == true || this.data[k].is_show_ecommerce == 'true'){
          //   v=true

          // }
          // var atr = ''
          // for(var ai in this.datatree[k].attributes) {atr = atr + this.showattribute(this.datatree[k].attributes[ai]) + ', '}
          if (
            this.datatree[k].title == null ||
            this.datatree[k].title == "" ||
            this.datatree[k].title == "null"
          )
            this.datatree[k].label = this.datatree[k].product.name;
          else this.datatree[k].label = this.datatree[k].title;

          //this.show[this.data[k].id]=v
        }

        this.data = this.datatree;
        console.log("data value", this.data, this.datatree); */
        setTimeout(() => {
          this.loading = false;
        }, 100);
      });
    },
  },
};
</script>
<style>
.el-tree-node__content {
  height: 70px;
}
</style>
<style scoped>
.custom-tree-node {
  flex: 1;
  display: flex;
  width: 100%;
  font-size: 14px;
  padding-right: 8px;
}
.k1 {
  width: 80px;
}
.k2 {
  width: 30%;
  padding-left: 5px;
}
.k3 {
  width: calc(70% - 150px);
  align-items: center;
  justify-content: space-between;
}
.tc {
  padding-left: 20px;
}
.th {
  font-size: medium;
  font-weight: 600;
}

.wrapper-listOrder {
  padding: 30px 30px 30px 30px;
  background-color: #fff;
  border-radius: 15px;
  box-shadow: 2px 4px 12px rgb(0 0 0 / 8%);
  transition: all 0.3s cubic-bezier(0, 0, 0.5, 1);
}
.wrapper-listOrder:hover {
  cursor: pointer;
  box-shadow: 2px 4px 16px rgb(0 0 0 / 16%);
  transform: scale3d(1.01, 1.01, 1.01);
}
.fontsr {
  font-size: smaller;
}
.fontm {
  font-size: medium;
}
.pl24 {
  padding-left: 24px;
}
.mt_6 {
  margin-top: -6px;
}
.py15 {
  padding-top: 15px;
  padding-bottom: 15px;
}
.mb5 {
  margin-bottom: 5px;
}
.cardbox {
  border: 1px solid #e5e5e5;
  border-radius: 4px;
  padding-bottom: 40px;
  padding-top: 30px;
  padding-left: 4px;
  padding-right: 4px;
}
.cardleftbox {
  float: left;
}
.cardrightbox {
  float: right;
}
.cardheaderbox {
  padding-top: 15px;
  padding-bottom: 15px;
}
.cardbodybox {
  padding-top: 30px;
  padding-bottom: 40px;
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
