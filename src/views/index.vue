<template>
  <div class="app-container">
    <el-form>
      <el-form-item label="用户名：">
        <p>{{ getCurrentUsername() }}</p>
      </el-form-item>
      <el-form-item label="当前身份：">
        <p>{{ getCurrentIdentity() }}</p>
        <p>{{ getCnnE() }}</p>
      </el-form-item>
    </el-form>
  </div>
</template>

<style scoped>
.app-container {
  font-family: "微软雅黑", sans-serif;
  background-color: #f0f2f5;
  padding: 20px;
  border-radius: 10px;
}

el-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

el-form-item {
  display: flex;
  align-items: center;
}

el-form-item label {
  font-weight: bold;
  color: #333;
  margin-right: 10px;
}

el-form-item p {
  color: #00afff;
}
</style>

<script>
import store from '@/store';
export default {
  methods: {
    getCurrentUsername() {
      return store.getters.name;
    },
    getCurrentIdentity() {
      return store.getters.roles;
    },
    getCnnE(){
      switch (this.getCurrentUsername()) {
        case "system":
          return "系统管理员";
        case "customerservice":
          return "客服";
        case "auditor":
          return "审核员";
        case "basicdata":
          return "基础数据管理员";
        case "admin":
          return "超级管理员";
        case "visitor":
          return "访客";
        default:
          return "识别身份错误";
      }
    }
  }
}
</script>
