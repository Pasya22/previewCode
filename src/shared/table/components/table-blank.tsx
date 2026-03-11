import IconNoData from '@/assets/icons/no-data.svg';
import { capitalize } from '@/core/utils/global-utils';
import ButtonAdd from '@/shared/button/components/button-add';
import { Table } from '..';
import { TableBlankProps } from '../utils/models';

const TableBlank = ({ addDataHandler, plural, singular }: TableBlankProps) => {
  return (
    <Table.Row>
      <Table.Cell className="text-center" colSpan={999}>
        <div className="w-full flex flex-col gap-4 justify-center items-center">
          <img src={IconNoData} />
          <div className="flex flex-col items-center justify-center max-w-96">
            <h6 className="text-md text-grey-500">
              No List of {plural ? capitalize(plural) : 'Data'} Found
            </h6>

            {addDataHandler ? (
              <p className="text-base font-normal text-grey-400">
                Click the “Add Data” button to add a new{' '}
                {singular ? singular.toLowerCase() : 'data'} and start managing it here!
              </p>
            ) : null}
          </div>
          {addDataHandler ? <ButtonAdd label="Add Data" onClick={addDataHandler} /> : null}
        </div>
      </Table.Cell>
    </Table.Row>
  );
};

export default TableBlank;
