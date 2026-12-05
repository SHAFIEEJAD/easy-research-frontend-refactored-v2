import Vue from "vue";
import VueRouter from "vue-router";
import middleware from "../router/middleware";
import Home from "../views/Home.vue";
import ArticleSearchResult from "../views/ArticleSearchResult";
import ArticleDetails from "../views/ArticleDetails";
import SpecificArticleForm from "../views/SpecificArticleForm";
import SpecificArticleResult from "../views/SpecificArticleResult";


const DEFAULT_TITLE = 'Easy Research';


Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/article/search/:query",
    name: "ArticleSearchResult",
    component: ArticleSearchResult,
    beforeEnter: middleware.user
  },
  {
    path: "/article/:id",
    name: "ArticleDetails",
    component: ArticleDetails,
    beforeEnter: middleware.user
  },
  {
    path: "/form/specific/article/",
    name: "SpecificArticleForm",
    component: SpecificArticleForm,
    beforeEnter: middleware.user
  },
  {
    path: "/article/specific/result/",
    name: "SpecificArticleResult",
    component: SpecificArticleResult,
    beforeEnter: middleware.user
  },
  {
    path: "/about",
    name: "About",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
        import(/* webpackChunkName: "about" */ "../views/About.vue"),
  },
  {
    path: "/register",
    name: "SignUp",
    component: () =>
        import("../views/SignUp.vue"),
    beforeEnter: middleware.guest
  },
  {
    path: "/login",
    name: "SignIn",
    component: () =>
        import("../views/SignIn.vue"),
    beforeEnter: middleware.guest
  },
];

const router = new VueRouter({
  mode: "history",
  base: '/',
  routes,
  linkActiveClass: "active", // active class for non-exact links.
  linkExactActiveClass: "active" , // active class for *exact* links.
  scrollBehavior (to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      const  position = {};
      if (to.hash){
        position.selector = to.hash;
        position.behavior= 'smooth';
        position.offset= { x: 0, y: 80 };

        if (document.querySelector(to.hash)){
          return position;
        }
        return false;
      }
    }

  }

});

router.afterEach((to) => {

  Vue.nextTick(() => {
    document.title = to.meta.title || DEFAULT_TITLE;
  });
});
export default router;
