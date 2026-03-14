<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="订单ID" prop="ordersId">
        <el-input
          v-model="queryParams.ordersId"
          placeholder="请输入订单ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户ID" prop="customerId">
        <el-input
          v-model="queryParams.customerId"
          placeholder="请输入客户ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="下订单日期" prop="orderDate">
        <el-date-picker clearable
          v-model="queryParams.orderDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择下订单日期">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="发货人" prop="shipper">
        <el-input
          v-model="queryParams.shipper"
          placeholder="请输入发货人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="发货人联系电话" prop="shipperPhone">
        <el-input
          v-model="queryParams.shipperPhone"
          placeholder="请输入发货人联系电话"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="发货地址" prop="shippingAddress">
        <el-input
          v-model="queryParams.shippingAddress"
          placeholder="请输入发货地址"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="发货所在省市区" prop="shippingPcd">
        <el-input
          v-model="queryParams.shippingPcd"
          placeholder="请输入发货所在省市区"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="发货人电子邮箱" prop="shipperEmail">
        <el-input
          v-model="queryParams.shipperEmail"
          placeholder="请输入发货人电子邮箱"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="收货人" prop="recipient">
        <el-input
          v-model="queryParams.recipient"
          placeholder="请输入收货人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="收货人联系电话" prop="recipientPhone">
        <el-input
          v-model="queryParams.recipientPhone"
          placeholder="请输入收货人联系电话"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="收货地址" prop="deliveryAddress">
        <el-input
          v-model="queryParams.deliveryAddress"
          placeholder="请输入收货地址"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="收货所在省市区" prop="deliveryPcd">
        <el-input
          v-model="queryParams.deliveryPcd"
          placeholder="请输入收货所在省市区"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="收货人电子邮箱" prop="recipientEmail">
        <el-input
          v-model="queryParams.recipientEmail"
          placeholder="请输入收货人电子邮箱"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="审核意见" prop="auditorComment">
        <el-input
          v-model="queryParams.auditorComment"
          placeholder="请输入审核意见"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="审核状态" prop="auditStatus">
        <el-select v-model="queryParams.auditStatus" placeholder="请选择审核状态" clearable>
          <el-option
            v-for="dict in dict.type.audit_status"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="备注" prop="notes">
        <el-input
          v-model="queryParams.notes"
          placeholder="请输入备注"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          v-hasPermi="['ldomsSystem:orders:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['ldomsSystem:orders:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['ldomsSystem:orders:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['ldomsSystem:orders:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="ordersList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="订单ID" align="center" prop="ordersId" />
      <el-table-column label="客户ID" align="center" prop="customerId" />
      <el-table-column label="下订单日期" align="center" prop="orderDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.orderDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="发货人" align="center" prop="shipper" />
      <el-table-column label="发货人联系电话" align="center" prop="shipperPhone" />
      <el-table-column label="发货地址" align="center" prop="shippingAddress" />
      <el-table-column label="发货所在省市区" align="center" prop="shippingPcd" />
      <el-table-column label="发货人电子邮箱" align="center" prop="shipperEmail" />
      <el-table-column label="收货人" align="center" prop="recipient" />
      <el-table-column label="收货人联系电话" align="center" prop="recipientPhone" />
      <el-table-column label="收货地址" align="center" prop="deliveryAddress" />
      <el-table-column label="收货所在省市区" align="center" prop="deliveryPcd" />
      <el-table-column label="收货人电子邮箱" align="center" prop="recipientEmail" />
      <el-table-column label="审核意见" align="center" prop="auditorComment" />
      <el-table-column label="审核状态" align="center" prop="auditStatus">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.audit_status" :value="scope.row.auditStatus"/>
        </template>
      </el-table-column>
      <el-table-column label="备注" align="center" prop="notes" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['ldomsSystem:orders:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['ldomsSystem:orders:remove']"
          >删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改订单信息对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="客户ID" prop="customerId">
          <el-input v-model="form.customerId" placeholder="请输入客户ID" :disabled="isAuditStatusDisabled()" />
        </el-form-item>
        <el-form-item label="下订单日期" prop="orderDate">
          <el-date-picker clearable
            v-model="form.orderDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择下订单日期" :disabled="isAuditStatusDisabled()">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="发货人" prop="shipper">
          <el-input v-model="form.shipper" placeholder="请输入发货人" :disabled="isAuditStatusDisabled()" />
        </el-form-item>
        <el-form-item label="发货人联系电话" prop="shipperPhone">
          <el-input v-model="form.shipperPhone" placeholder="请输入发货人联系电话" :disabled="isAuditStatusDisabled()" />
        </el-form-item>
        <el-form-item label="发货地址" prop="shippingAddress">
          <el-input v-model="form.shippingAddress" placeholder="请输入发货地址" :disabled="isAuditStatusDisabled()" />
        </el-form-item>
        <el-form-item label="发货所在省市区" prop="shippingPcd">
          <el-input v-model="form.shippingPcd" placeholder="请输入发货所在省市区" :disabled="isAuditStatusDisabled()" />
        </el-form-item>
        <el-form-item label="发货人电子邮箱" prop="shipperEmail">
          <el-input v-model="form.shipperEmail" placeholder="请输入发货人电子邮箱" :disabled="isAuditStatusDisabled()" />
        </el-form-item>
        <el-form-item label="收货人" prop="recipient">
          <el-input v-model="form.recipient" placeholder="请输入收货人" :disabled="isAuditStatusDisabled()" />
        </el-form-item>
        <el-form-item label="收货人联系电话" prop="recipientPhone">
          <el-input v-model="form.recipientPhone" placeholder="请输入收货人联系电话" :disabled="isAuditStatusDisabled()" />
        </el-form-item>
        <el-form-item label="收货地址" prop="deliveryAddress">
          <el-input v-model="form.deliveryAddress" placeholder="请输入收货地址" :disabled="isAuditStatusDisabled()" />
        </el-form-item>
        <el-form-item label="收货所在省市区" prop="deliveryPcd">
          <el-input v-model="form.deliveryPcd" placeholder="请输入收货所在省市区" :disabled="isAuditStatusDisabled()" />
        </el-form-item>
        <el-form-item label="收货人电子邮箱" prop="recipientEmail">
          <el-input v-model="form.recipientEmail" placeholder="请输入收货人电子邮箱" :disabled="isAuditStatusDisabled()" />
        </el-form-item>
        <el-form-item label="审核意见" prop="auditorComment">
          <el-input v-model="form.auditorComment" placeholder="请输入审核意见" :disabled="audcomtisAuditStatusDisabled()||isAuditStatusDisabled()" />
        </el-form-item>
        <el-form-item label="审核状态" prop="auditStatus">
          <el-radio-group v-model="form.auditStatus" :disabled="isAuditStatusDisabled()">
            <el-radio
              v-for="dict in dict.type.audit_status"
              :key="dict.value"
              :label="dict.value"
            >{{dict.label}}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注" prop="notes">
          <el-input v-model="form.notes" placeholder="请输入备注" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listOrders, getOrders, delOrders, addOrders, updateOrders } from "@/api/ldomsSystem/orders";
import store from '@/store';

export default {
  name: "Orders",
  dicts: ['audit_status'],
  data() {
    return {
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 订单信息表格数据
      ordersList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        ordersId: null,
        customerId: null,
        orderDate: null,
        shipper: null,
        shipperPhone: null,
        shippingAddress: null,
        shippingPcd: null,
        shipperEmail: null,
        recipient: null,
        recipientPhone: null,
        deliveryAddress: null,
        deliveryPcd: null,
        recipientEmail: null,
        auditorComment: null,
        auditStatus: null,
        notes: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        orderDate: [
          { required: true, message: "下订单日期不能为空", trigger: "blur" }
        ],
        shipper: [
          { required: true, message: "发货人不能为空", trigger: "blur" }
        ],
        shipperPhone: [
          { required: true, message: "发货人联系电话不能为空", trigger: "blur" }
        ],
        shippingAddress: [
          { required: true, message: "发货地址不能为空", trigger: "blur" }
        ],
        shippingPcd: [
          { required: true, message: "发货所在省市区不能为空", trigger: "blur" }
        ],
        shipperEmail: [
          { required: true, message: "发货人电子邮箱不能为空", trigger: "blur" }
        ],
        recipient: [
          { required: true, message: "收货人不能为空", trigger: "blur" }
        ],
        recipientPhone: [
          { required: true, message: "收货人联系电话不能为空", trigger: "blur" }
        ],
        deliveryAddress: [
          { required: true, message: "收货地址不能为空", trigger: "blur" }
        ],
        deliveryPcd: [
          { required: true, message: "收货所在省市区不能为空", trigger: "blur" }
        ],
        recipientEmail: [
          { required: true, message: "收货人电子邮箱不能为空", trigger: "blur" }
        ],
        // auditorComment: [
        //   { required: true, message: "审核意见不能为空", trigger: "blur" }
        // ],
        auditStatus: [
          { required: true, message: "审核状态不能为空", trigger: "change" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    getCurrentUserRole() {
      return store.getters.name;
     //  return this.$store.state.name;
    },
    modifyRight(){
      if(this.getCurrentUserRole() === "system") {
        return true;
      }
      else if(this.getCurrentUserRole() === "customerservice") {
        return ((this.form.auditStatus === "提交审核")||(this.form.auditStatus === "未提交审核"));
      }
      else if(this.getCurrentUserRole() === "auditor") {
        return ((this.form.auditStatus === "审核通过")||(this.form.auditStatus === "审核不通过")||(this.form.auditStatus === "待审核"));
      }
      else return false;
    },
    /** 订单是否已审核通过 */
    isAuditStatusDisabled() {
      if(this.getCurrentUserRole() === "customerservice") {
        return ((this.form.auditStatus === "提交审核")||(this.form.auditStatus === "审核通过"));
      }
      else{
        return this.form.auditStatus === "审核通过";
      }
    },
    audcomtisAuditStatusDisabled(){
      return !(this.getCurrentUserRole() === "auditor" || this.getCurrentUserRole() === "system");
    },
    /** 查询订单信息列表 */
    getList() {
      this.loading = true;
      listOrders(this.queryParams).then(response => {
        this.ordersList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        ordersId: null,
        customerId: null,
        orderDate: null,
        shipper: null,
        shipperPhone: null,
        shippingAddress: null,
        shippingPcd: null,
        shipperEmail: null,
        recipient: null,
        recipientPhone: null,
        deliveryAddress: null,
        deliveryPcd: null,
        recipientEmail: null,
        auditorComment: null,
        auditStatus: null,
        notes: null
      };
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.ordersId)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加订单信息";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const ordersId = row.ordersId || this.ids
      getOrders(ordersId).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改订单信息";
      });
    },
    /** 提交按钮 */
    submitForm() {
        this.$refs["form"].validate(valid => {
          if (valid) {
            if (this.form.ordersId != null) {
              if(this.modifyRight()){
                updateOrders(this.form).then(response => {
                  this.$modal.msgSuccess("修改成功");
                  this.open = false;
                  this.getList();
                });
              } else{
                this.$modal.msgError("审核状态错误：你无该修改权限！");
              }
            } else {
              if(this.modifyRight()){
                addOrders(this.form).then(response => {
                  this.$modal.msgSuccess("新增成功");
                  this.open = false;
                  this.getList();
                });
              } else{
                this.$modal.msgError("审核状态错误：你无该新增权限！");
              }
            }
          }
        });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ordersIds = row.ordersId || this.ids;
      this.$modal.confirm('是否确认删除订单信息编号为"' + ordersIds + '"的数据项？').then(function() {
        return delOrders(ordersIds);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('ldomsSystem/orders/export', {
        ...this.queryParams
      }, `orders_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
