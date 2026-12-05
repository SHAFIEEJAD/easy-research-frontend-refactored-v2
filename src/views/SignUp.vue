<template>
  <v-main style="overflow: hidden; position: relative">

    <div
        style="height: 100%; width: 100%; opacity: 0.2;
    content: ' ';
    display: block;
    position: absolute;
    left: 0;
    top: 0;
    background-color: #5e36af;"
        :style="{
      background: 'url(' + bg02 + ')',
      backgroundOrigin: 'border-box',
      backgroundRepeat: 'repeat',
    }"
    ></div>
    <v-container class="pa-0 mt-0"
                 style="position: relative;"

                 fluid>


      <!-- Intro Row -->
      <v-row no-gutters
             style="min-height: 75vh !important; "
             align="center"
             justify="space-around"
             class="pt-0 mt-16 transparent-body" >

        <v-col

            class=" pt-0"
            align-self="center"
            cols="12"
            sm="12"
            md="12"
            lg="12"
        >
          <h1
              class="text-center header-2-text" style="color: #5e36af">
            قم بالتسجيل في المنصة لتتمتع بالعديد من الميزات التي نوفرها لمجتمع الباحثين
          </h1>


        </v-col>

        <v-col
            order="first"
            order-lg="last"
            order-md="last"
            class="transparent-body "
            cols="12"
            sm="12"
            md="12"
            lg="12"
        >

          <v-form
              @submit.prevent="signUp"
              v-model="valid">

            <v-container>
              <v-row>
                <v-col
                    cols="12"
                    md="6"
                >
                  <v-text-field
                      v-model="user.firstname"
                      :rules="nameRules"
                      :counter="10"
                      :label="$t('formFirstName')"
                      required
                  ></v-text-field>
                </v-col>

                <v-col
                    cols="12"
                    md="6"
                >
                  <v-text-field
                      v-model="user.lastname"
                      :rules="nameRules"
                      :counter="10"
                      :label="$t('formLastName')"
                      required
                  ></v-text-field>
                </v-col>

                <v-col
                    cols="12"
                    md="6"
                >
                  <v-text-field
                      v-model="user.email"
                      :rules="emailRules"
                      :label="$t('formEmail')"
                      required
                  ></v-text-field>
                </v-col>

                <v-col
                    cols="12"
                    md="6"
                >
                  <v-text-field
                      v-model="user.phone"
                      :rules="nameRules"
                      :counter="10"
                      :label="$t('formPhone')"
                      required
                  ></v-text-field>
                </v-col>

                <v-col
                    cols="12"
                    md="6"
                >
                  <v-text-field
                      type="password" v-model="user.password"
                      :rules="nameRules"
                      :counter="10"
                      :label="$t('formPassword')"
                      required
                  ></v-text-field>
                </v-col>

                <v-col
                    cols="12"
                    md="6"
                >
                  <v-text-field
                      type="password" v-model="user.password_confirmation"
                      :rules="nameRules"
                      :counter="10"
                      :label="$t('formConfirmPassword')"
                      required
                  ></v-text-field>
                </v-col>

                <v-col
                    cols="12"
                    md="6"
                    align-self="center"
                    align="space-around"
                >
                  <v-btn
                      align-self="center"
                      align="space-around"
                      color="primary"
                      class="mr-4"
                      type="submit"
                      :disabled="invalid"
                      
                  >
                    تسجيل
                  </v-btn>
                  <v-btn
                      align-self="center"
                      align="space-around"
                      class="mr-6"
                      >
                    ألغاء
                  </v-btn>
                </v-col>



              </v-row>


            </v-container>


          <v-alert v-if="error" type="error">{{error.message}}</v-alert></v-form>


        </v-col>




      </v-row>

      <!-- Divider -->
      <div
          style="height: 2px !important; max-width: 80% !important; background-color: #aaa !important;"
          class="my-12 mx-auto"
          inset
      ></div>




    </v-container>

  </v-main>
</template>

<style lang="scss">


.home {
  background-image: url('/src/assets/bg02.png') !important;
  background-repeat: repeat !important;
}

h1{
  font-family: 'Behiej' !important;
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

.header-text{
  font-size: 4em;
}

.header-2-text{
  font-size: 2.5em;
}

</style>

<script>
export default {
  name:"SignUp",
  data: () => ({
    loading: false,
    user:{
      
      firstname:'',
      lastname:'',
      email:'',
      phone:'',
      password:'',
      password_confirmation:''
    },
    selection: 1,
    logo: new URL('../assets/logo.svg', import.meta.url).href,
    bg01: new URL('../assets/bg01.png', import.meta.url).href,
    bg02: new URL('../assets/bg02.png', import.meta.url).href,
    valid: true,
    error:null, invalid: false,
    nameRules: [
      v => !!v || 'Name is required',
      
    ],
    email: '',
    emailRules: [
      v => !!v || 'E-mail is required',
      v => /.+@.+\..+/.test(v) || 'E-mail must be valid',
    ],
    show1: false,
    password: 'Password',
    passwordRules: {
      required: value => !!value || 'Required.',
      min: v => v.length >= 6 || 'Min 6 characters',
      emailMatch: () => (`The email and password you entered don't match`),
    },

  }),

  methods: {
    async signUp(){
      this.error = null;

      try {
        this.invalid = true;
        await this.$store.dispatch('signup', this.user);
        await this.$router.push({name:'Home'});
      } catch (error){
        this.error = error;
      } finally {
        this.invalid = false;
      }

    }

  },

  computed: {
    displayClass() {
      let classString = ''
      return classString
    }
  },

}
</script>
