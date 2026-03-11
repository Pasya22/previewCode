import ButtonEID from '@/shared/button';
import Arrow from '@/shared/icon/arrow';
import { InputNumber } from 'antd';
import { useTableContext } from '../../hooks/table-context';

const PaginationSwitch = () => {
  const {
    pagination: { PageNumber, TotalPage },
    setPageNumber,
  } = useTableContext();
  const nextHandler = () => {
    setPageNumber?.(PageNumber + 1);
  };

  const prevHandler = () => {
    setPageNumber?.(PageNumber - 1);
  };

  return (
    <div className="flex items-center gap-2">
      <ButtonEID
        size="icon"
        variant="transparent"
        onClick={prevHandler}
        className="dark:bg-transparent border border-green-500 size-8"
      >
        <Arrow className="-rotate-90" width={16} height={16} mode="grey" />
      </ButtonEID>
      <div className="flex items-center gap-2">
        <InputNumber
          value={PageNumber}
          min={0}
          max={TotalPage}
          className="size-8"
          controls={false}
        />
        <p>/</p>
        <p>{TotalPage}</p>
      </div>
      <ButtonEID
        size="icon"
        variant="transparent"
        onClick={nextHandler}
        className="dark:bg-transparent border border-green-500 size-8"
      >
        <Arrow className="rotate-90" width={16} height={16} mode="green" />
      </ButtonEID>
    </div>
  );
};

export default PaginationSwitch;

// <Pagination
//   simple
//   style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
//   rootClassName="!flex !items-center !gap-2"
//   className="flex items-center gap-2"
//   size="default"
//   total={TotalCount}
//   current={PageNumber}
//   showSizeChanger={false}
//   onChange={(page) => setPageNumber?.(page)}
//   nextIcon={
//     <ButtonEID
//       size="icon"
//       variant="primary"
//       className="dark:bg-transparent border border-green-500 size-8"
//     >
//       <Arrow className="rotate-90" width={16} height={16} mode="white" />
//     </ButtonEID>
//   }
//   prevIcon={
//     <ButtonEID
//       size="icon"
//       variant="primary"
//       className="dark:bg-transparent border border-green-500 size-8"
//     >
//       <Arrow className="-rotate-90" width={16} height={16} mode="white" />
//     </ButtonEID>
//   }
// />
