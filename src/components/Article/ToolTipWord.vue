<template>
  <v-tooltip top>
    <template v-slot:activator="{ on, attrs }"><span style="border-bottom: black dotted thin; line-height: 0.5em; color: darkmagenta;" v-bind="attrs" v-on="on">{{ src_word }}</span></template>
    <span dark>{{ dist_word }}</span>
  </v-tooltip>
</template>

<script>
export default {
  name: "ToolTipWord",
  props:['src_word', 'dist_word']
}
</script>

<style scoped>

</style>
