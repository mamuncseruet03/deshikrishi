<template>
<div>
  <h3>{{ temp.msg }}</h3>
</div>
</template>

<script>
  import axios from 'axios'
  import { parseTime } from '@/utils'
  import Pagination from '@/components/Pagination'
  export default {
    name: 'DueReport',
    components: { Pagination },
    data() {
      return {
        temp: {
          msg: 'Due Report Page'
        }
      }
    },
    methods: {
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

</style>
