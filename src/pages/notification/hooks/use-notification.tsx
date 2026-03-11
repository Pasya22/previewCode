import { groupByDate } from '../utils/form';

export default function useNotification() {
  return {
    dataNotification: [],
    groupedDataNotification: groupByDate([]),
  };
}
