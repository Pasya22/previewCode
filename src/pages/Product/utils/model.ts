import { UploadFile } from 'antd';

export interface UploadFileResponse {
  success: boolean;
  filePath: string;
}

export interface IProduct {
  id: string;
  name: string;
  series: string;
  brandId: string;
  brandName: string;
  categoryId: string;
  categoryName: string;
  subCategoryId: string;
  subCategoryName: string;
  spesifikasi: string[];
  technicalDatas: IProductTechnicalDataBody;
  downloads: UploadFileBody[];
  detail: {
    id?: string;
    title: string;
    content: string;
  }[];
  productVideo: IProductVideo;
  imagePaths: string[];
  createdAt: string;
}

export interface IProductVideo {
  id: string;
  productId: string;
  filePath: string;
}

export interface AddProduct
  extends Omit<IProduct, 'id' | 'createdAt' | 'brandName' | 'categoryName' | 'subCategoryName'> {}
export interface EditProduct
  extends Omit<IProduct, 'createdAt' | 'brandName' | 'categoryName' | 'subCategoryName'> {}

export interface IBasicInfoProductBody {
  id?: string;
  name: string;
  series: string;
  brandId: string;
  categoryId: string;
  subCategoryId: string;
  spesifikasi: string[];
  imagePaths: string[];
}

export interface IBasicInfoProductForm extends Omit<IBasicInfoProductBody, 'spesifikasi'> {
  specification: {
    name: string;
  }[];
}

export interface IProductDescriptionBody {
  id?: string;
  productId: string;
  title: string;
  content: string;
}

export interface IProductDescriptionForm extends Pick<IProductDescriptionBody, 'content' | 'id'> {}

export interface IProductApplicationBody {
  id?: string;
  productId: string;
  title: string;
  content: string;
}

export interface IProductApplicationForm extends Pick<IProductApplicationBody, 'content' | 'id'> {}

export interface IProductTechnicalDataBody {
  id?: string;
  productId?: string;
  menuTitle?: string;
  notes?: string;
  filePath?: string;
  typeGroups: GroupTechnicalData[];
}

export interface GroupTechnicalData {
  type: string;
  details: DetailTechnicaData[];
}

export interface DetailTechnicaData {
  title: string;
  dataDetail: DetailDataTechnicalData[];
}

export interface DetailDataTechnicalData {
  data: string;
  value: string;
}

export interface IProductTechnicalDataForm {
  id?: string;
  filePath?: string;
  name_file_csv?: string;
  notes: string;
  menuTitle: string;
  measurement: DetailTechnicalDataForm[];
  signalInterface: DetailTechnicalDataForm[];
  generalData: DetailTechnicalDataForm[];
}

export interface DetailTechnicalDataForm {
  title: string;
  list: DataDetailTechnicalDataForm[];
}

export interface DataDetailTechnicalDataForm {
  data: string;
  value: string;
}

export interface IProductUploadFileBody {
  downloads: UploadFileBody[];
}

export interface UploadFileBody {
  id?: string;
  productId: string;
  filePath: string;
  title: string;
  description: string;
}

export interface IProductUploadFileForm {
  fileDownload: FileDownload[];
}

export interface FileDownload {
  id?: string;
  title: string;
  description: string;
  filePath: string;
  downloadFile: UploadFile[];
}

export interface IProductUploadVideoForm {
  id?: string;
  fileVideo: UploadFile[];
}

export interface IProductUploadVideoBody {
  id?: string;
  productId: string;
  filePath: string;
}
