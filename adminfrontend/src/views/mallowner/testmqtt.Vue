<template>
  <div class = "app-container">
    <button @click="createConnection()">Connect</button>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { getMall, getMallItemss, getMerchants, createMerchant, updateMerchant, deleteMerchant, getShoppingMall } from '@/api/merchant'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils'
import pagination from 'laravel-vue-pagination'
import {getToken} from '@/utils/auth'
//import mqtt from 'mqtt'

//Vue.loadScript("@/assets/phaomqtt.js")
export default {
  name: 'UnitOfMeasure',
  components: { pagination },
  directives: { waves },
  filters: {
    statusFilter(status) {
      const statusMap = {
        published: 'success',
        draft: 'info',
        deleted: 'danger'
      }
      return statusMap[status]
    }
  },
  data() {
    return {
      connection: {
        host: '54.255.229.67',
        port: 15675,
        endpoint: 'ws',
        protocol:'ws',
        protocolId: 'MQTT', // Or 'MQIsdp' in MQTT 3.1 and 5.0        
        clean: true, // Reserved session
        connectTimeout: 4000, // Time out
        reconnectPeriod: 4000, // Reconnection interval
        // Certification Information
        clientId: 'mqttjs_' + Math.random().toString(16).substr(2, 8),
        username: 'ParkRFID',
        password: '4PRFID0nly',
      },
      subscription: {
        topic: '49093351',
        qos: 0,
      },
      publish: {
        topic: '49093351',
        qos: 0,
        payload: '{ "on" }',
      },
      receiveNews: '',
      qosList: [
        { label: 0, value: 0 },
        { label: 1, value: 1 },
        { label: 2, value: 2 },
      ],
      client: {
        connected: false,
      },
      subscribeSuccess: false,
    }
  },
  mounted() {
      let recaptchaScript = document.createElement('script')
     //recaptchaScript.setAttribute('src', 'https://cdnjs.cloudflare.com/ajax/libs/paho-mqtt/1.0.1/mqttws31.js')
     recaptchaScript.setAttribute('src', '/src/assets/phaomqtt.js')
      document.head.appendChild(recaptchaScript)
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
    onConnect() {
      // Once a connection has been made, make a subscription and send a message.
      console.log("onConnect");
      client.subscribe("World");
      message = new Paho.MQTT.Message("Hello");
      message.destinationName = "World";
      client.send(message);
    },
    onConnectionLost(responseObject) {
      if (responseObject.errorCode !== 0) {
        console.log("onConnectionLost:"+responseObject.errorMessage);
      }
    },

// called when a message arrives
    onMessageArrived(message) {
      console.log("onMessageArrived:"+message.payloadString);
    },
    createConnection(){
      // Create a client instance
      let client = new Paho.MQTT.Client('54.255.229.67', 15675, "clientId_hadfsfgb");

      // set callback handlers
      client.onConnectionLost = this.onConnectionLost;
      client.onMessageArrived = this.onMessageArrived;

      // connect the client
      client.connect({onSuccess:this.onConnect});


     
    },
     createConnection3(){
       const { host, port, endpoint, ...options } = this.connection
       var mqtt = require('mqtt')
        var client  = mqtt.connect(`ws://${host}:${port}/ws`,options)

        client.on('connect', function () {
          client.subscribe('presence', function (err) {
            if (!err) {
              client.publish('presence', 'Hello mqtt')
            }
          })
        })

        client.on('message', function (topic, message) {
          // message is Buffer
          console.log(message.toString())
          client.end()
        })
     } ,
    // Create connection
    createConnection2() {
      // Connect string, and specify the connection method used through protocol
      // ws unencrypted WebSocket connection
      // wss encrypted WebSocket connection
      // mqtt unencrypted TCP connection
      // mqtts encrypted TCP connection
      // wxs WeChat mini app connection
      // alis Alipay mini app connection
      const { host, port, endpoint, ...options } = this.connection
      const connectUrl = `ws://${host}:${port}`//${endpoint}
      console.log(connectUrl,options)
      try {
        this.client = mqtt.connect(connectUrl, options)
      } catch (error) {
        console.log('mqtt.connect error', error)
      }
      this.client.on('connect', () => {
        console.log('Connection succeeded!')
      });
      this.client.on('error', error => {
        console.log('Connection failed', error)
      });
      this.client.on('message', (topic, message) => {
        this.receiveNews = this.receiveNews.concat(message)
        console.log(`Received message ${message} from topic ${topic}`)
      });
    },
  }
    
}
</script>
<style>
.devboard{
  width: 530px;
    height: 700px;
    background-color: #34495E;
}
.el-collapse-item__header{
  background-color:blue;
  border-radius: 20px;
  margin-top: 4px;
}
.el-collapse-item-title-custom{
  text-align: center;
    width: 100%;
    color: white;
    font-size: medium;
}
</style>