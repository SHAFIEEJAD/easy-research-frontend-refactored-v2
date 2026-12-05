<template >

  <v-container dir="ltr" class="pa-0" fluid >

    <!-- Title Row -->
    <v-row no-gutters
           dir="ltr"
           align="center"
           justify="space-around"
           class="pt-0 mt-16 transparent-body " >

      <v-col
          class="pl-16 mb-4"
          align-self="start"
          cols="12"
          sm="12"
          md="12"
          lg="12"
      >

        <h1
            class="display-1 mt-6 text-left " style="max-width: 85%;">
          Enter You Article Down!
        </h1>


      </v-col>




    </v-row>

    <!-- Divider -->
    <div
        style="height: 1px !important; max-width: 90% !important; background-color: #aaa !important;"
        class="mt-4 mb-4 mx-auto"
        inset
    ></div>

    <!-- Card Row -->
    <v-row no-gutters
           dir="ltr"
           align="start"
           class="pt-0 px-10 mt-16 transparent-body " >

      <!-- Text Body Col -->
      <v-col
          class="pb-7 pt-0"
          cols="12"
          sm="12"
          md="9"
          lg="9"
      >
        <v-card
            color=""
            style="max-width: 99% !important;"
        >
<!--          <ToolTipWord v-show="false" src_word="the end" dist_word="bye" ></ToolTipWord>-->

          <v-textarea
              auto-grow
              name="input-7-1"
              label="enter your article here."
              v-model="article"
              hint="enter your article here."
          ></v-textarea>


        </v-card>


      </v-col>

      <!-- Translation Col -->
      <v-col
          class="pb-7 pt-0"
          cols="12"
          sm="12"
          md="3"
          lg="3"
      >
        <v-card
            style="max-width: 99% !important;"
        >
          <v-btn
              @click="translate"
              color="primary"
              style="width:100%; ">
            Translate
          </v-btn>


        </v-card>


      </v-col>

    </v-row>



  </v-container>

</template>

<style lang="scss">


sr {
  cursor: pointer;
  position: relative;
  display: inline-block;
  border-bottom: #7d87a5 dotted 1px;
  color: #5e36af;
  margin: 3px 3px ;

}

d {
  opacity: 0;
  z-index: 99;
  color: #ffffff;
  width: 190px;
  display: block;
  font-size: 20px;
  padding: 5px 10px;
  border-radius: 3px;
  text-align: center;
  text-shadow: 1px 1px 2px #111;
  background: rgba(101, 100, 100, 0.9);
  border: 1px solid rgba(34,34,34,0.9);
  box-shadow: 0 0 3px rgba(23, 22, 22, 0.5);
  -webkit-transition: all .2s ease-in-out;
  -moz-transition: all .2s ease-in-out;
  -o-transition: all .2s ease-in-out;
  -ms-transition: all .2s ease-in-out;
  transition: all .2s ease-in-out;
  -webkit-transform: scale(0);
  -moz-transform: scale(0);
  -o-transform: scale(0);
  -ms-transform: scale(0);
  transform: scale(0);
  position: absolute;
  right: -80px;
  bottom: 40px;
}

d:before,d:after {
  content: '';
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid rgba(51,51,51,0.9);
  position: absolute;
  bottom: -10px;
  left: 43%;
}

sr:hover d,a:hover d {
  opacity: 1;
  -webkit-transform: scale(1);
  -moz-transform: scale(1);
  -o-transform: scale(1);
  -ms-transform: scale(1);
  transform: scale(1);
}

#wrapper{
  position: relative;
  margin: 0 !important;
  width: 100% !important;
  height: 40em;
}

.transparent-body{
  background-color: transparent !important;
}


</style>

<script>


import repository from "../api/repository";

export default {


  data: () => ({

    article:null,

  }),


  methods: {
    async translate() {


      const {data} = await repository.translate({article:this.article}).catch(e=>{alert(e.message);return {}});
      if (data){
        this.$store.state.translatedSpecificArticle = data;
        await this.$router.push({name:'SpecificArticleResult'});

      }

    },

  },

  computed: {

  },

}
</script>
