import { ReactNode, useState } from 'react';
import { LayoutSidebarContext } from '../../hooks/use-layout-sidebar-context';

// import useSection from '../../hooks/use-section';

// import { useNavigate } from "react-router-dom";

const LayoutSidebarProvider = ({ children }: { children: ReactNode }) => {
  // const navigate = useNavigate();
  const [search, setSearch] = useState('');
  // const { dataSection, refetchSection } = useSection();

  // useEffect(() => {
  //   if ((isErrorSection && statusCode == undefined) || statusCode == 500) {
  //     navigate("/login");
  //   }
  // }, []);
  return (
    <LayoutSidebarContext.Provider
      value={{
        search,
        setSearch,
        dataSection: [],
        refetchSection: () => {},
      }}
    >
      {children}
    </LayoutSidebarContext.Provider>
  );
};

export default LayoutSidebarProvider;
