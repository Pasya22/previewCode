export interface ISubCategory {
  name: string;
}

export interface IMasterCategory {
  id: string;
  brandId: string;
  brandName: string;
  name: string;
  subCategories: ISubCategory[];
}

export interface IMasterCategoryBody extends IMasterCategory {}
export interface IMasterCategoryForm extends IMasterCategoryBody {}
