<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="货物ID" prop="goodsId">
        <el-input
          v-model="queryParams.goodsId"
          placeholder="请输入货物ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="货物名称" prop="goodsName">
        <el-input
          v-model="queryParams.goodsName"
          placeholder="请输入货物名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="货物所属类型" prop="type">
        <el-input
          v-model="queryParams.type"
          placeholder="请输入货物所属类型"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="包装方式" prop="packaging">
        <el-input
          v-model="queryParams.packaging"
          placeholder="请输入包装方式"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="计量单位" prop="unit">
        <el-input
          v-model="queryParams.unit"
          placeholder="请输入计量单位"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="单位长度" prop="length">
        <el-input
          v-model="queryParams.length"
          placeholder="请输入单位长度"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="单位宽度" prop="width">
        <el-input
          v-model="queryParams.width"
          placeholder="请输入单位宽度"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="单位高度" prop="height">
        <el-input
          v-model="queryParams.height"
          placeholder="请输入单位高度"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="单位重量" prop="weight">
        <el-input
          v-model="queryParams.weight"
          placeholder="请输入单位重量"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="保鲜温度" prop="temperature">
        <el-input
          v-model="queryParams.temperature"
          placeholder="请输入保鲜温度"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="保质期" prop="shelfLife">
        <el-input
          v-model="queryParams.shelfLife"
          placeholder="请输入保质期"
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
          v-hasPermi="['ldomsSystem:goods:add']"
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
          v-hasPermi="['ldomsSystem:goods:edit']"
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
          v-hasPermi="['ldomsSystem:goods:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['ldomsSystem:goods:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="goodsList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="货物ID" align="center" prop="goodsId" />
      <el-table-column label="货物名称" align="center" prop="goodsName" />
      <el-table-column label="货物所属类型" align="center" prop="type" />
      <el-table-column label="包装方式" align="center" prop="packaging" />
      <el-table-column label="计量单位" align="center" prop="unit" />
      <el-table-column label="单位长度" align="center" prop="length" />
      <el-table-column label="单位宽度" align="center" prop="width" />
      <el-table-column label="单位高度" align="center" prop="height" />
      <el-table-column label="单位重量" align="center" prop="weight" />
      <el-table-column label="保鲜温度" align="center" prop="temperature" />
      <el-table-column label="保质期" align="center" prop="shelfLife" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['ldomsSystem:goods:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['ldomsSystem:goods:remove']"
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

    <!-- 添加或修改货物基本信息对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="货物名称" prop="goodsName">
          <el-input v-model="form.goodsName" placeholder="请输入货物名称" />
        </el-form-item>
        <el-form-item label="货物所属类型" prop="type">
          <el-input v-model="form.type" placeholder="请输入货物所属类型" />
        </el-form-item>
        <el-form-item label="包装方式" prop="packaging">
          <el-input v-model="form.packaging" placeholder="请输入包装方式" />
        </el-form-item>
        <el-form-item label="计量单位" prop="unit">
          <el-input v-model="form.unit" placeholder="请输入计量单位" />
        </el-form-item>
        <el-form-item label="单位长度" prop="length">
          <el-input v-model="form.length" placeholder="请输入单位长度" />
        </el-form-item>
        <el-form-item label="单位宽度" prop="width">
          <el-input v-model="form.width" placeholder="请输入单位宽度" />
        </el-form-item>
        <el-form-item label="单位高度" prop="height">
          <el-input v-model="form.height" placeholder="请输入单位高度" />
        </el-form-item>
        <el-form-item label="单位重量" prop="weight">
          <el-input v-model="form.weight" placeholder="请输入单位重量" />
        </el-form-item>
        <el-form-item label="保鲜温度" prop="temperature">
          <el-input v-model="form.temperature" placeholder="请输入保鲜温度" />
        </el-form-item>
        <el-form-item label="保质期" prop="shelfLife">
          <el-input v-model="form.shelfLife" placeholder="请输入保质期" />
        </el-form-item>
        <el-divider content-position="center">订单货物详情信息</el-divider>
        <el-row :gutter="10" class="mb8">
          <el-col :span="1.5">
            <el-button type="primary" icon="el-icon-plus" size="mini" @click="handleAddOrdergoodsdetail">添加</el-button>
          </el-col>
          <el-col :span="1.5">
            <el-button type="danger" icon="el-icon-delete" size="mini" @click="handleDeleteOrdergoodsdetail">删除</el-button>
          </el-col>
        </el-row>
        <el-table :data="ordergoodsdetailList" :row-class-name="rowOrdergoodsdetailIndex" @selection-change="handleOrdergoodsdetailSelectionChange" ref="ordergoodsdetail">
          <el-table-column type="selection" width="50" align="center" />
          <el-table-column label="序号" align="center" prop="index" width="50"/>
          <el-table-column label="货物名称" prop="goodsName" width="150">
            <template slot-scope="scope">
              <el-input v-model="scope.row.goodsName" placeholder="请输入货物名称" />
            </template>
          </el-table-column>
          <el-table-column label="货物所属类型" prop="type" width="150">
            <template slot-scope="scope">
              <el-input v-model="scope.row.type" placeholder="请输入货物所属类型" />
            </template>
          </el-table-column>
          <el-table-column label="包装方式" prop="packaging" width="150">
            <template slot-scope="scope">
              <el-input v-model="scope.row.packaging" placeholder="请输入包装方式" />
            </template>
          </el-table-column>
          <el-table-column label="计量单位" prop="unit" width="150">
            <template slot-scope="scope">
              <el-input v-model="scope.row.unit" placeholder="请输入计量单位" />
            </template>
          </el-table-column>
          <el-table-column label="单位长度" prop="length" width="150">
            <template slot-scope="scope">
              <el-input v-model="scope.row.length" placeholder="请输入单位长度" />
            </template>
          </el-table-column>
          <el-table-column label="单位宽度" prop="width" width="150">
            <template slot-scope="scope">
              <el-input v-model="scope.row.width" placeholder="请输入单位宽度" />
            </template>
          </el-table-column>
          <el-table-column label="单位高度" prop="height" width="150">
            <template slot-scope="scope">
              <el-input v-model="scope.row.height" placeholder="请输入单位高度" />
            </template>
          </el-table-column>
          <el-table-column label="单位重量" prop="weight" width="150">
            <template slot-scope="scope">
              <el-input v-model="scope.row.weight" placeholder="请输入单位重量" />
            </template>
          </el-table-column>
          <el-table-column label="保鲜温度" prop="temperature" width="150">
            <template slot-scope="scope">
              <el-input v-model="scope.row.temperature" placeholder="请输入保鲜温度" />
            </template>
          </el-table-column>
          <el-table-column label="保质期" prop="shelfLife" width="150">
            <template slot-scope="scope">
              <el-input v-model="scope.row.shelfLife" placeholder="请输入保质期" />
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
import { listGoods, getGoods, delGoods, addGoods, updateGoods } from "@/api/ldomsSystem/goods";

export default {
  name: "Goods",
  data() {
    return {
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 子表选中数据
      checkedOrdergoodsdetail: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 货物基本信息表格数据
      goodsList: [],
      // 订单货物详情表格数据
      ordergoodsdetailList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        goodsId: null,
        goodsName: null,
        type: null,
        packaging: null,
        unit: null,
        length: null,
        width: null,
        height: null,
        weight: null,
        temperature: null,
        shelfLife: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        goodsName: [
          { required: true, message: "货物名称不能为空", trigger: "blur" }
        ],
        type: [
          { required: true, message: "货物所属类型不能为空", trigger: "blur" }
        ],
        packaging: [
          { required: true, message: "包装方式不能为空", trigger: "blur" }
        ],
        temperature: [
          { required: true, message: "保鲜温度不能为空", trigger: "blur" }
        ],
        shelfLife: [
          { required: true, message: "保质期不能为空", trigger: "blur" }
        ]
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询货物基本信息列表 */
    getList() {
      this.loading = true;
      listGoods(this.queryParams).then(response => {
        this.goodsList = response.rows;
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
        goodsId: null,
        goodsName: null,
        type: null,
        packaging: null,
        unit: null,
        length: null,
        width: null,
        height: null,
        weight: null,
        temperature: null,
        shelfLife: null
      };
      this.ordergoodsdetailList = [];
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
      this.ids = selection.map(item => item.goodsId)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加货物基本信息";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const goodsId = row.goodsId || this.ids
      getGoods(goodsId).then(response => {
        this.form = response.data;
        this.ordergoodsdetailList = response.data.ordergoodsdetailList;
        this.open = true;
        this.title = "修改货物基本信息";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          this.form.ordergoodsdetailList = this.ordergoodsdetailList;
          if (this.form.goodsId != null) {
            updateGoods(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addGoods(this.form).then(response => {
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
      const goodsIds = row.goodsId || this.ids;
      this.$modal.confirm('是否确认删除货物基本信息编号为"' + goodsIds + '"的数据项？').then(function() {
        return delGoods(goodsIds);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
	/** 订单货物详情序号 */
    rowOrdergoodsdetailIndex({ row, rowIndex }) {
      row.index = rowIndex + 1;
    },
    /** 订单货物详情添加按钮操作 */
    handleAddOrdergoodsdetail() {
      let obj = {};
      obj.goodsName = "";
      obj.type = "";
      obj.packaging = "";
      obj.unit = "";
      obj.length = "";
      obj.width = "";
      obj.height = "";
      obj.weight = "";
      obj.temperature = "";
      obj.shelfLife = "";
      this.ordergoodsdetailList.push(obj);
    },
    /** 订单货物详情删除按钮操作 */
    handleDeleteOrdergoodsdetail() {
      if (this.checkedOrdergoodsdetail.length == 0) {
        this.$modal.msgError("请先选择要删除的订单货物详情数据");
      } else {
        const ordergoodsdetailList = this.ordergoodsdetailList;
        const checkedOrdergoodsdetail = this.checkedOrdergoodsdetail;
        this.ordergoodsdetailList = ordergoodsdetailList.filter(function(item) {
          return checkedOrdergoodsdetail.indexOf(item.index) == -1
        });
      }
    },
    /** 复选框选中数据 */
    handleOrdergoodsdetailSelectionChange(selection) {
      this.checkedOrdergoodsdetail = selection.map(item => item.index)
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('ldomsSystem/goods/export', {
        ...this.queryParams
      }, `goods_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
