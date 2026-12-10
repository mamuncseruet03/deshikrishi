<template>
  <div class="dashboard-editor-container">

    <panel-group :statistics="lineChartData.statistics" />
    <el-row style="background:#fff;padding:16px 16px 0;margin-bottom:32px;">
      <line-chart :chart-data="lineChartData.graph"/>
    </el-row>
    <el-row style="background:#fff;padding:16px 16px 0;margin-bottom:32px;">
      <!-- :data="lineChartData.recent_sales" -->
      <el-table
        v-loading="listLoading"
        :key="tableKey"
        :data="list.data"
        
        border
        fit
        highlight-current-row
        style="width: 100%;"
        @sort-change="sortChange">
        <el-table-column label="User ID" align="center" min-width="50">
          <template slot-scope="scope">
            <span>{{ scope.row.id }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Name')" min-width="150px">
          <template slot-scope="scope">
            <span>{{ scope.row.name }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Email')" min-width="150px">
          <template slot-scope="scope">
            <span>{{ scope.row.email }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('Address')" min-width="150px">
          <template slot-scope="scope">
            <span>{{ scope.row.address }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-row>

    <div class="row" style=" margin-top: 15px;">
                <div class="col-md-9 col-lg-12 col-xl-12 stretch-card grid-margin " >
                  <div class="card wrapper-dashboard-home">
                    <div class="card-body" style="height: 100px; text-align: center;">
                   
                      <h6 class="font-weight-normal mb-3" style="padding-top: 18px;"> {{ $t('Copyright') }} © <span class="button_tex_color">{{ $t('Antares_corporation_LTD') }}</span>. 2023 <i class="mdi mdi-chart-line mdi-24px float-right"></i>
                      </h6>
                      <h2 class="mb-5"></h2>
                      <h6 class="card-text"></h6>
                    </div>
                  </div>
                </div>
              </div>

  </div>
</template>

<script>
import GithubCorner from '@/components/GithubCorner'
import PanelGroup from './components/PanelGroup'
import LineChart from './components/LineChart'
import RaddarChart from './components/RaddarChart'
import PieChart from './components/PieChart'
import BarChart from './components/BarChart'
import TransactionTable from './components/TransactionTable'
import TodoList from './components/TodoList'
import BoxCard from './components/BoxCard'

import { getMallItemss, } from '@/api/merchant'


import { getDashboard } from '@/api/dashboard'
const lineChartData = {
  newVisitis: {
    expectedData: [100, 120, 161, 134, 105, 160, 165],
    actualData: [120, 82, 91, 154, 162, 140, 145]
  },
  messages: {
    expectedData: [200, 192, 120, 144, 160, 130, 140],
    actualData: [180, 160, 151, 106, 145, 150, 130]
  },
  purchases: {
    expectedData: [80, 100, 121, 104, 105, 90, 100],
    actualData: [120, 90, 100, 138, 142, 130, 130]
  },
  shoppings: {
    expectedData: [130, 140, 141, 142, 145, 150, 160],
    actualData: [120, 82, 91, 154, 162, 140, 130]
  }
}

export default {
  name: 'DashboardAdmin',
  components: {
    GithubCorner,
    PanelGroup,
    LineChart,
    RaddarChart,
    PieChart,
    BarChart,
    TransactionTable,
    TodoList,
    BoxCard
  },
  data() {
    return {
      mall_type:'all',
      list:{
        data:[]
      },

      lineChartData: {
        recent_sales: null
      },
      tableKey: 0,
      // list: []
    }
  },
  created() {
   //this.getDashboard()
    this.getMerchants()
  },
  methods: {
    handleSetLineChartData(type) {
      this.lineChartData = lineChartData[type]
    },
    // getDashboard() {
    //   this.listLoading = false
    //   getDashboard().then(response => {
    //     this.lineChartData = response.data.data
    //     setTimeout(() => {
    //       this.listLoading = false
    //     }, 1.5 * 1000)
    //   })
    // },

    getDashboard() {
      this.listLoading = false
      getDashboard().then(response => {
        this.lineChartData = response.data.data
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },


    getMerchants(page) {
      if(page>0){}
      else{page=1}
      var qr = page
     
      this.loading = false
      getMallItemss('shop',qr,this.mall_type).then(response => {
        // console.log(response.data.Items)
        this.list = response.data.data
        console.log('Log================ list=', this.list);
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },


  }
}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.dashboard-editor-container {
  padding: 32px;
  background-color: rgb(240, 242, 245);
  .chart-wrapper {
    background: #fff;
    padding: 16px 16px 0;
    margin-bottom: 32px;
  }
}
</style>
