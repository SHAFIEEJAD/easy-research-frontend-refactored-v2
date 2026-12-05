<template>

  <v-container class="pa-0" fluid>

    <!-- Title Row -->
    <v-row no-gutters

           align="center"
           justify="space-around"
           class="pt-0 mt-16 transparent-body " >

      <v-col
          order="last"
          order-lg="first"
          order-md="first"
          class=" pt-0"
          align-self="center"
          cols="12"
          sm="12"
          md="4"
          lg="4"
      >

        <h1 style="color: #5e36af"
            class="mt-12 text-center">
          نتيجة البحث عن: "{{ query }}"
        </h1>


      </v-col>


    </v-row>

    <!-- Divider -->
    <div
        style="height: 2px !important; max-width: 80% !important; background-color: #aaa !important;"
        class="my-12 mx-auto"
        inset
    ></div>

    <!-- Card Row -->
    <v-row no-gutters
           align="center"
           justify="space-around"
           class="pt-0 px-10 mb-16 pb-15 mt-16 transparent-body " >




      <v-col v-for="item in articles" :key="item._id"
          order="last"
          order-lg="first"
          order-md="first"
          class="pb-7 pt-0"
          align-self="center"
          cols="12"
          sm="12"
          md="12"
          lg="12"
      >
        <v-sheet v-if="loading"
                 dir="ltr"
                 style="min-width: 100%;  border-radius: 0.5rem;"
                 color="lighten-4"
                 class="pa-3 v-card v-sheet theme--light"
        >
          <v-skeleton-loader
              style="min-width: 90%"

              class="mx-auto"
              type="article, card"
              min-width="100"
          ></v-skeleton-loader>
        </v-sheet>

          <v-card v-else
          >
            <v-card-text dir="ltr">
              <div>{{ item.publisher ? item.publisher : "Publisher name isn't available"  }}</div>
              <h1 class="my-3 text--primary">
                {{ item.title }}
              </h1>
              <p>{{ item.datePublished }}</p>
              <div>
                Authors:&nbsp;
                <div v-for="(v, i) in item.authors" :key="i" style="display: inline !important;">
                  <span v-if="i === item.authors.length -1" >
                    {{ v }}
                  </span>
                  <span v-else>
                    {{ v }} &nbsp;-&nbsp;
                  </span>

                </div>
              </div>
              <div class="text--primary">
                {{ item.description }}
              </div>
            </v-card-text>
            <v-card-actions>
              <v-btn
                  text
                  color="deep-purple accent-4"
                  :id="item._id"
                  @click="showDetails(item._id)"
              >
                قراءة البحث
              </v-btn>
            </v-card-actions>
          </v-card>


      </v-col>


    </v-row>



  </v-container>

</template>

<style lang="scss">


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
    cards: 3,
    articles: [],
    loading:false,
    query:null
  }),
  beforeRouteEnter (to, from, next) {
    next(vm => vm.getArticles(to.params.query));
  },
  // when route changes and this component is already rendered,
  // the logic will be slightly different.
  beforeRouteUpdate (to, from, next) {
    this.articles = null;
    this.getArticles(to.params.query);
    next();
  },
  methods: {
    changeRTL () {
      this.$vuetify.rtl = false;
    },

    async getArticles (query) {
      this.query = query;
      this.loading = true;

      const {data} = await repository.search(this.query).catch(e=>{alert(e.message);return {data:[]}});
      if (data){
        this.articles = data;
        this.$store.state.searchResult = data;
        this.loading = false;
      }

    },

    async showDetails(id){

      await this.$router.push({name:'ArticleDetails', params: { id: id }});

    },
    reserve() {
      this.loading = true;
      setTimeout(() => (this.loading = false), 2000)
    },
  },

  computed: {
    displayClass() {
      let classString = ''
      switch (this.$vuetify.breakpoint.name) {
        case 'xs':
          classString = 'headline'
          break
        case 'sm':
          classString = 'display-1'
          break
        case 'md':
          classString = 'display-2'
          break
        case 'lg':
          classString = 'display-3'
          break
        case 'xl':
          classString = 'display-4'
          break
      }
      return classString
    }
  },


}
</script>
