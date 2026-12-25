import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
import { getWeekMonthQuarterYear } from '/@/utils';
import { list as warehouseList } from './WmsWarehouses.api'; // 复用仓库分页接口，拉取仓库下拉选项

//列表数据
export const columns: BasicColumn[] = [
   {
    title: '库区编码',
    align:"center",
    dataIndex: 'zoneCode'
   },
   {
    title: '库区名称',
    align:"center",
    dataIndex: 'zoneName'
   },
   {
    title: '库区类型',
    align:"center",
    dataIndex: 'zoneType_dictText'// 显示字典翻译后的中文库区类型
   },
   {
    title: '状态: 创建,禁用, 启用',
    align:"center",
    dataIndex: 'status_dictText'
   },
   {
    title: '是否可售库存 0-否, 1-是',
    align:"center",
    dataIndex: 'isSellable_dictText'
   },
   {
    title: '所属仓库',
    align:"center",
    dataIndex: 'warehouseName'// 显示后端批量关联查询回填的中文仓库名
   },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '库区编码',
    field: 'zoneCode',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入库区编码!'},
          ];
     },
  },
  {
    label: '库区名称',
    field: 'zoneName',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入库区名称!'},
          ];
     },
  },
  {
    label: '库区类型',
    field: 'zoneType',
    component: 'JDictSelectTag',// 改为字典下拉框，读取 zone_type 字典
    componentProps: {
      dictCode: 'zone_type',
    },
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入库区类型!'},
          ];
     },
  },
  {
    label: '状态: 创建,禁用, 启用',
    field: 'status',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"wms_status" // 对齐仓库通用状态字典
     },
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入状态: 创建,禁用, 启用!'},
          ];
     },
  },
  {
    label: '是否可售库存 0-否, 1-是',
    field: 'isSellable',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"yn"
     },
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入是否可售库存 0-否, 1-是!'},
          ];
     },
  },
  {
    label: '所属仓库',
    field: 'warehouseId',
    component: 'ApiSelect', // 动态调用后端接口加载仓库下拉列表
    componentProps: {
      api: warehouseList,          // 复用仓库列表接口
      params: { pageSize: 100 },   // 一次拉100条，防止仓库多了显示不全
      resultField: 'records',      // 后端分页返回的数据数组字段名
      labelField: 'warehouseName', // 下拉框里给人看的是中文仓库名
      valueField: 'id',            // 选中后真正提交给后端存库的是仓库ID
    },
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入所属仓库!'},
          ];
     },
  },
	// TODO 主键隐藏字段，目前写死为ID
	{
	  label: '',
	  field: 'id',
	  component: 'Input',
	  show: false
	},
];

// 高级查询数据
export const superQuerySchema = {
  zoneCode: {title: '库区编码',order: 0,view: 'text', type: 'string',},
  zoneName: {title: '库区名称',order: 1,view: 'text', type: 'string',},
  zoneType: {title: '库区类型',order: 2,view: 'list', type: 'string',distCode: 'zone_type',}, //高级查询库区类型下拉
  status: {title: '状态: 创建,禁用, 启用',order: 3,view: 'list', type: 'string',dictCode: 'wms_status',}, //高级查询状态下拉
  isSellable: {title: '是否可售库存 0-否, 1-是',order: 4,view: 'list', type: 'string',dictCode: 'yn',},
  warehouseId: {title: '所属仓库',order: 5,view: 'link_table', type: 'string',},
};

/**
* 流程表单调用这个方法获取formSchema
* @param param
*/
export function getBpmFormSchema(_formData): FormSchema[]{
  // 默认和原始表单保持一致 如果流程中配置了权限数据，这里需要单独处理formSchema
  return formSchema;
}