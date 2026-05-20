<template>
  <div class="container">
    <div v-for="(item, index) in props.data" :key="index" class="instance">
      <div class="icon" :style="{ 'background-color': item[1] }"></div>
      <span class="showText">{{ item[0] }}</span>
    </div>
  </div>
</template>

<script lang="ts" setup>
// import { reactive } from "vue"
const props = defineProps<{
  data: Map<string, string>
}>()
</script>

<style lang="scss" scoped>
.container {
  position: absolute;
  width: 600px;
  height: 40px;
  z-index: 10;
  top: 130px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  justify-content: center;

  .instance {
    margin: 0 10px;
    display: flex;
    align-items: center;
    flex-wrap: nowrap;
    .icon {
      display: inline-block;
      width: 40px;
      height: 40px;
      border-radius: 5px;
    }
    .showText {
      margin-left: 5px;
    }
  }
}
</style>
