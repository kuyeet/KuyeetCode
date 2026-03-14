<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="客户ID" prop="customerId">
        <el-input
          v-model="queryParams.customerId"
          placeholder="请输入客户ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户中文名称" prop="customerCnName">
        <el-input
          v-model="queryParams.customerCnName"
          placeholder="请输入客户中文名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户英文名称" prop="customerEnName">
        <el-input
          v-model="queryParams.customerEnName"
          placeholder="请输入客户英文名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户简称" prop="nameAbbr">
        <el-input
          v-model="queryParams.nameAbbr"
          placeholder="请输入客户简称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户所在省" prop="province">
        <el-input
          v-model="queryParams.province"
          placeholder="请输入客户所在省"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户所在市" prop="city">
        <el-input
          v-model="queryParams.city"
          placeholder="请输入客户所在市"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户所在区" prop="district">
        <el-input
          v-model="queryParams.district"
          placeholder="请输入客户所在区"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="负责人" prop="personinCharge">
        <el-input
          v-model="queryParams.personinCharge"
          placeholder="请输入负责人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="负责人联系电话" prop="contactNumber">
        <el-input
          v-model="queryParams.contactNumber"
          placeholder="请输入负责人联系电话"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户地址" prop="customerAddress">
        <el-input
          v-model="queryParams.customerAddress"
          placeholder="请输入客户地址"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="电子邮箱" prop="customerEmail">
        <el-input
          v-model="queryParams.customerEmail"
          placeholder="请输入电子邮箱"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="邮政编码" prop="postalcode">
        <el-input
          v-model="queryParams.postalcode"
          placeholder="请输入邮政编码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="开户银行" prop="bankofdeposit">
        <el-input
          v-model="queryParams.bankofdeposit"
          placeholder="请输入开户银行"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="银行账号" prop="bankAccount">
        <el-input
          v-model="queryParams.bankAccount"
          placeholder="请输入银行账号"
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
          v-hasPermi="['ldomsSystem:customer:add']"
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
          v-hasPermi="['ldomsSystem:customer:edit']"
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
          v-hasPermi="['ldomsSystem:customer:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['ldomsSystem:customer:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="customerList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="客户ID" align="center" prop="customerId" />
      <el-table-column label="客户中文名称" align="center" prop="customerCnName" />
      <el-table-column label="客户英文名称" align="center" prop="customerEnName" />
      <el-table-column label="客户简称" align="center" prop="nameAbbr" />
      <el-table-column label="客户所在省" align="center" prop="province" />
      <el-table-column label="客户所在市" align="center" prop="city" />
      <el-table-column label="客户所在区" align="center" prop="district" />
      <el-table-column label="负责人" align="center" prop="personinCharge" />
      <el-table-column label="负责人联系电话" align="center" prop="contactNumber" />
      <el-table-column label="客户地址" align="center" prop="customerAddress" />
      <el-table-column label="电子邮箱" align="center" prop="customerEmail" />
      <el-table-column label="邮政编码" align="center" prop="postalcode" />
      <el-table-column label="开户银行" align="center" prop="bankofdeposit" />
      <el-table-column label="银行账号" align="center" prop="bankAccount" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['ldomsSystem:customer:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['ldomsSystem:customer:remove']"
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

    <!-- 添加或修改客户信息对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="客户中文名称" prop="customerCnName">
          <el-input v-model="form.customerCnName" placeholder="请输入客户中文名称" />
        </el-form-item>
        <el-form-item label="客户英文名称" prop="customerEnName">
          <el-input v-model="form.customerEnName" placeholder="请输入客户英文名称" />
        </el-form-item>
        <el-form-item label="客户简称" prop="nameAbbr">
          <el-input v-model="form.nameAbbr" placeholder="请输入客户简称" />
        </el-form-item>
        <el-form-item label="客户所在省" prop="province">
          <el-input v-model="form.province" placeholder="请输入客户所在省" />
        </el-form-item>
        <el-form-item label="客户所在市" prop="city">
          <el-input v-model="form.city" placeholder="请输入客户所在市" />
        </el-form-item>
        <el-form-item label="客户所在区" prop="district">
          <el-input v-model="form.district" placeholder="请输入客户所在区" />
        </el-form-item>
        <el-form-item label="负责人" prop="personinCharge">
          <el-input v-model="form.personinCharge" placeholder="请输入负责人" />
        </el-form-item>
        <el-form-item label="负责人联系电话" prop="contactNumber">
          <el-input v-model="form.contactNumber" placeholder="请输入负责人联系电话" />
        </el-form-item>
        <el-form-item label="客户地址" prop="customerAddress">
          <el-input v-model="form.customerAddress" placeholder="请输入客户地址" />
        </el-form-item>
        <el-form-item label="电子邮箱" prop="customerEmail">
          <el-input v-model="form.customerEmail" placeholder="请输入电子邮箱" />
        </el-form-item>
        <el-form-item label="邮政编码" prop="postalcode">
          <el-input v-model="form.postalcode" placeholder="请输入邮政编码" />
        </el-form-item>
        <el-form-item label="开户银行" prop="bankofdeposit">
          <el-input v-model="form.bankofdeposit" placeholder="请输入开户银行" />
        </el-form-item>
        <el-form-item label="银行账号" prop="bankAccount">
          <el-input v-model="form.bankAccount" placeholder="请输入银行账号" />
        </el-form-item>
        <el-divider content-position="center">联系人信息信息</el-divider>
        <el-row :gutter="10" class="mb8">
          <el-col :span="1.5">
            <el-button type="primary" icon="el-icon-plus" size="mini" @click="handleAddContact">添加</el-button>
          </el-col>
          <el-col :span="1.5">
            <el-button type="danger" icon="el-icon-delete" size="mini" @click="handleDeleteContact">删除</el-button>
          </el-col>
        </el-row>
        <el-table :data="contactList" :row-class-name="rowContactIndex" @selection-change="handleContactSelectionChange" ref="contact">
          <el-table-column type="selection" width="50" align="center" />
          <el-table-column label="序号" align="center" prop="index" width="50"/>
          <el-table-column label="联系人姓名" prop="contactName" width="150">
            <template slot-scope="scope">
              <el-input v-model="scope.row.contactName" placeholder="请输入联系人姓名" />
            </template>
          </el-table-column>
          <el-table-column label="联系人称谓" prop="title" width="150">
            <template slot-scope="scope">
              <el-input v-model="scope.row.title" placeholder="请输入联系人称谓" />
            </template>
          </el-table-column>
          <el-table-column label="联系人手机" prop="mobile" width="150">
            <template slot-scope="scope">
              <el-input v-model="scope.row.mobile" placeholder="请输入联系人手机" />
            </template>
          </el-table-column>
          <el-table-column label="联系人电话" prop="telephone" width="150">
            <template slot-scope="scope">
              <el-input v-model="scope.row.telephone" placeholder="请输入联系人电话" />
            </template>
          </el-table-column>
          <el-table-column label="联系人传真" prop="fax" width="150">
            <template slot-scope="scope">
              <el-input v-model="scope.row.fax" placeholder="请输入联系人传真" />
            </template>
          </el-table-column>
          <el-table-column label="联系人邮箱" prop="contactEmail" width="150">
            <template slot-scope="scope">
              <el-input v-model="scope.row.contactEmail" placeholder="请输入联系人邮箱" />
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listCustomer, getCustomer, delCustomer, addCustomer, updateCustomer } from "@/api/ldomsSystem/customer";

export default {
  name: "Customer",
  data() {
    return {
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 子表选中数据
      checkedContact: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 客户信息表格数据
      customerList: [],
      // 联系人信息表格数据
      contactList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        customerId: null,
        customerCnName: null,
        customerEnName: null,
        nameAbbr: null,
        province: null,
        city: null,
        district: null,
        personinCharge: null,
        contactNumber: null,
        customerAddress: null,
        customerEmail: null,
        postalcode: null,
        bankofdeposit: null,
        bankAccount: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        customerCnName: [
          { required: true, message: "客户中文名称不能为空", trigger: "blur" }
        ],
        province: [
          { required: true, message: "客户所在省不能为空", trigger: "blur" }
        ],
        city: [
          { required: true, message: "客户所在市不能为空", trigger: "blur" }
        ],
        personinCharge: [
          { required: true, message: "负责人不能为空", trigger: "blur" }
        ],
        contactNumber: [
          { required: true, message: "负责人联系电话不能为空", trigger: "blur" }
        ],
        customerAddress: [
          { required: true, message: "客户地址不能为空", trigger: "blur" }
        ],
        customerEmail: [
          { required: true, message: "电子邮箱不能为空", trigger: "blur" }
        ],
        postalcode: [
          { required: true, message: "邮政编码不能为空", trigger: "blur" }
        ],
        bankofdeposit: [
          { required: true, message: "开户银行不能为空", trigger: "blur" }
        ],
        bankAccount: [
          { required: true, message: "银行账号不能为空", trigger: "blur" }
        ]
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询客户信息列表 */
    getList() {
      this.loading = true;
      listCustomer(this.queryParams).then(response => {
        this.customerList = response.rows;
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
        customerId: null,
        customerCnName: null,
        customerEnName: null,
        nameAbbr: null,
        province: null,
        city: null,
        district: null,
        personinCharge: null,
        contactNumber: null,
        customerAddress: null,
        customerEmail: null,
        postalcode: null,
        bankofdeposit: null,
        bankAccount: null
      };
      this.contactList = [];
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
      this.ids = selection.map(item => item.customerId)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加客户信息";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const customerId = row.customerId || this.ids
      getCustomer(customerId).then(response => {
        this.form = response.data;
        this.contactList = response.data.contactList;
        this.open = true;
        this.title = "修改客户信息";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          this.form.contactList = this.contactList;
          if (this.form.customerId != null) {
            updateCustomer(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addCustomer(this.form).then(response => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          }
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const customerIds = row.customerId || this.ids;
      this.$modal.confirm('是否确认删除客户信息编号为"' + customerIds + '"的数据项？').then(function() {
        return delCustomer(customerIds);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
	/** 联系人信息序号 */
    rowContactIndex({ row, rowIndex }) {
      row.index = rowIndex + 1;
    },
    /** 联系人信息添加按钮操作 */
    handleAddContact() {
      let obj = {};
      obj.contactName = "";
      obj.title = "";
      obj.mobile = "";
      obj.telephone = "";
      obj.fax = "";
      obj.contactEmail = "";
      this.contactList.push(obj);
    },
    /** 联系人信息删除按钮操作 */
    handleDeleteContact() {
      if (this.checkedContact.length == 0) {
        this.$modal.msgError("请先选择要删除的联系人信息数据");
      } else {
        const contactList = this.contactList;
        const checkedContact = this.checkedContact;
        this.contactList = contactList.filter(function(item) {
          return checkedContact.indexOf(item.index) == -1
        });
      }
    },
    /** 复选框选中数据 */
    handleContactSelectionChange(selection) {
      this.checkedContact = selection.map(item => item.index)
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('ldomsSystem/customer/export', {
        ...this.queryParams
      }, `customer_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
