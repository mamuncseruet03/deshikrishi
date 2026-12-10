<template>
    <div class = "app-container">
        <div>
            <h4>{{ $t('suppliers.head') }} </h4>
        </div>
        <div class="pb30">
        <div class="py15">
            <div class="mb5 py15">
                <el-button style="float:left" icon="el-icon-menu" plain  @click="show_search=!show_search"><i :class="show_search?'el-icon-caret-left':'el-icon-caret-right'"></i>{{ $t('suppliers.condition') }}</el-button>
                <el-button style="float:right" plain >{{ $t('suppliers.csv_upload') }}</el-button>
                <el-button style="float:right" type="success" icon="el-icon-circle-plus">{{ $t('suppliers.register') }}</el-button>
            </div>            
        </div>
        <div class="mt30 mb30" v-if="show_search">
              <el-input style="float:left;width: calc(100% - 104px);padding-left: 24px;" :placeholder="$t('suppliers.search_place')" v-model="search_text"></el-input>
              <el-button style="float:right;width:100px; "  type="info" icon="el-icon-search">{{ $t('suppliers.search') }}</el-button>
        </div>
        </div>
        <div class=" mt30 wfull">  </div>
        <div class=" mt30 wfull">  
          <el-table
            :data="tableData"
            style="width: 100%">
            <el-table-column
              prop="suplier_name"
              :label="$t('suppliers.supplier')"
              min-width="180">
            </el-table-column>
            <el-table-column
              prop="customer_code"
              :label="$t('suppliers.Ccode')"
              width="130">
            </el-table-column>
            <el-table-column
              prop="personal_incharge"
              :label="$t('suppliers.inchargename')" 
              width="200"
              >
            </el-table-column>
            <el-table-column
              prop="address"
              :label="$t('suppliers.address')"
              min-width="180"
              >
            </el-table-column>
            <el-table-column
              prop="tel"
              :label="$t('suppliers.contact')"
              width="180"
              >
              <template slot-scope="scope">
                TEL:{{scope.row.phone}}<br>
                FAX:{{scope.row.fax}}
              </template>
            </el-table-column>
          </el-table>
        </div>
        

        
      <div class="filter-container py15">
        
      </div>
      
  
    </div>
  </template>
  
  <script>
  import { mapGetters } from 'vuex'
  
  import waves from '@/directive/waves' // Waves directive
  import { parseTime } from '@/utils'
  import pagination from 'laravel-vue-pagination'
  var moment = require('moment')

  export default {
    name: 'contractPlan',
    components: { pagination },
    
    data() {
      return {  
        show_search:false,
        search_text:'',
        tableData:[
          {suplier_name:"Md. Firoj Mollik Ali", customer_code:'S302232e', personal_incharge:'Aminul Islam', address:'Mirpur, Dhaka-1216', phone:'8767685785', fax:'86676854564'}
        ],
        

      }
    },
    computed: {
      ...mapGetters([
        'name',
        'userInfo'
      ])
    },
    created() {

    },
    methods: {
        
      
      
    }
  }
  </script>
<style scoped>
.fontsr{
    font-size: smaller;
}
.fontm{
    font-size: medium;
}
.pl24{
    padding-left: 24px;
}
.mt_6{
    margin-top: -6px;
}
.py15{
    padding-top: 15px;
    padding-bottom: 15px;
}
.pb30{
    padding-bottom: 30px;
}
.mb5{
    margin-bottom: 5px;
}
.mb30{
    margin-bottom: 30px;
}
.mt30{
    margin-top: 30px;
}
.wfull{
  width:100%;
}
</style>