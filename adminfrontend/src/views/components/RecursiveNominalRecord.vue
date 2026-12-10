<template>
  <!-- We render the Caption -->
  <el-option-group style="margin-left: 5px;" :label="(node.children && node.children.length > 0) ? node.Caption : '' ">
    <!-- Call the recursion if the the obj has "children" property and length of children array is greater than 0-->
    <template v-if="callRecursion">
      <RecursiveNominalRecord v-for="(child, index) in node.children" :key="index" :node="child"> </RecursiveNominalRecord>
    </template>
    <!-- Else we render the selected option, ** span is very vital here ** -->
    <span :style="`display: ${ this.callRecursion === false ? '' : 'none; '}`">
      <el-option
        :label="node.label"
        :value="node.NominalAccount.id">
        <span style="float: left">{{ node.label }}</span>
      </el-option>
    </span>
  </el-option-group>
</template>
<script>
export default {
  name: 'RecursiveNominalRecord', // just name it so
  props: {
    node: {
      type: Object,
      default: function() {
        return {}
      },
      required: true
    }
  },
  computed: {
    /* This property will decide if the Recusive component will be called or not. */
    callRecursion: function() {
      return Object.keys(this.node).includes('children') && this.node.children.length > 0;
    }
  }
}
</script>
