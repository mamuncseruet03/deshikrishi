<template>
  <div>
    <el-breadcrumb
      separator-class="el-icon-arrow-right"
      style="margin-top: 20px; margin-left: 18px; padding-bottom: 10px"
    >
      <el-breadcrumb-item :to="{ path: '/' }">account </el-breadcrumb-item>
      <el-breadcrumb-item>List of items</el-breadcrumb-item>
      <!-- <el-breadcrumb-item>promotion list</el-breadcrumb-item>
      <el-breadcrumb-item>promotion detail</el-breadcrumb-item> -->
    </el-breadcrumb>

    <el-card class="box-card">
      <div class="text item">
        <h2>List of items</h2>
        <p>
          This is a list of usage details obtained by synchronizing with an
          account or uploading details. <br />
          Transactions that are automatically "registered" as transactions in
          accounting become "registered", and those that are "ignored" become
          "ignored".
        </p>
      </div>
    </el-card>

    <el-card class="box-card">
      <div class="clearfix">
        <span>Create New</span>
        <el-button style="float: right; padding: 3px 0" type="text">
          Acquisition history of details
          <i class="el-icon-arrow-right"></i>
        </el-button>
      </div>
      <div
        class="text item"
        style="background: #f5f5f7; padding: 10px; margin-top: 10px"
      >
        <h5>Search condition</h5>
        <div style="display: flex; padding-bottom: 20px;">
          <el-button-group style=" margin-right: 20px;">
            <span>Registration status</span>
            <br>
            <el-button >all</el-button>
            <el-button >waiting for registration</el-button>
            <el-button >registered</el-button>
          </el-button-group>

          <el-button-group style=" margin-right: 20px;">
            <span>Deposit/withdrawal type</span>
            <br>
            <el-button >all</el-button>
            <el-button >payment</el-button>
            <el-button >withdrawal</el-button>
          </el-button-group>

          <el-button-group >
            <span>Detail ignore state</span>
            <br>
            <el-button >all</el-button>
            <el-button >other than ignore</el-button>
            <el-button >ignore only</el-button>
          </el-button-group>
        </div>

        <div style="display: flex">
          <el-button-group style=" margin-right: 20px;">
            <span>Registration status</span>
            <br>
            <el-button >all</el-button>
            <el-button >waiting for registration</el-button>
            <el-button >registered</el-button>
          </el-button-group>

          <el-button-group style=" margin-right: 20px;">
            <span>Deposit/withdrawal type</span>
            <br>
            <el-button >all</el-button>
            <el-button >payment</el-button>
            <el-button >withdrawal</el-button>
          </el-button-group>

          <el-button-group >
            <span>Detail ignore state</span>
            <br>
            <el-button >all</el-button>
            <el-button >other than ignore</el-button>
            <el-button >ignore only</el-button>
          </el-button-group>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {};
</script>

<style>
</style>

<style scoped>
.box-card {
  width: 100%;
  margin-left: 10px;
}
</style>