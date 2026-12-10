<template>
  <div>
    <!-- <el-button type="text" @click="centerDialogVisible = true">Click to open the Dialog</el-button> -->

<el-dialog
  :title="$t('logoutSection.title')"
  :visible.sync="centerDialogVisible"
  width="30%"
  center>
  <span>{{ $t('logoutSection.message') }}</span>
  <span slot="footer" class="dialog-footer">
    <el-button @click="centerDialogVisible = false">{{ $t('logoutSection.Cancel') }}</el-button>
    <el-button style=" background-color: red; color: white;" @click="logout">{{ $t('logoutSection.Log_out') }}</el-button>
  </span>
</el-dialog>
  </div>
</template>

<script>
export default {
    data() {
      return {
        centerDialogVisible: false
      };
    },
    created(){
        // this.logout()
    },
    mounted(){
        // this.logout()
        this.centerDialogVisible = true;
    },
    methods:{
        logout() {
      this.$store.dispatch('LogOut').then(() => {
        location.reload()// In order to re-instantiate the vue-router object to avoid bugs
      })
    },
    
    }
}
</script>

<style>

</style>