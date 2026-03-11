import { createContext, Dispatch, SetStateAction, useContext } from 'react';
import { IProduct } from '../utils/model';

interface CreateProductContext {
  isEdit: boolean;
  activeTab: string;
  product?: IProduct;
  refetchProductById: VoidFunction;
  setActiveTab: Dispatch<SetStateAction<string>>;
}

export const CreateProductContext = createContext<CreateProductContext>(null);

export const useCreateProductContext = () => {
  const context = useContext(CreateProductContext);
  if (!context) {
    throw new Error('useCreateProductContext must be used within a CreateProductProvider');
  }
  return context;
};
