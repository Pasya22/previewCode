import { Dayjs } from 'dayjs';

export const commonFormatDate = (date: Dayjs) => date?.format('YYYY-MM-DD 00:00:00.000 +0700');
export const utcFormatDate = (date: Dayjs) => {
  if (date) {
    return date.format('YYYY-MM-DDT00:00:00.000') + 'Z';
  }
};
export const monthYearFormatDate = (date: Dayjs) => date?.format('MMMM YYYY');

export const initialFormatter = (value: string) =>
  value
    .split(' ')
    .map((name) => name.charAt(0))
    .join('');

export const rupiahFormatter = (value?: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
  }).format(value!);
};

export const rupiahInputFormatter = (value?: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
  })
    .format(value!)
    .split('Rp')[1];
};

export const rupiahParser = (val?: string) => {
  // for when the input gets clears
  if (typeof val === 'string' && !val.length) {
    val = '0.0';
  }

  // detecting and parsing between comma and dot
  const group = new Intl.NumberFormat('id-ID').format(1111).replace(/1/g, '');
  const decimal = new Intl.NumberFormat('id-ID').format(1.1).replace(/1/g, '');
  let reversedVal = val?.replace(new RegExp('\\' + group, 'g'), '');
  reversedVal = reversedVal?.replace(new RegExp('\\' + decimal, 'g'), '.');
  //  => 1232.21 €

  // removing everything except the digits and dot
  reversedVal = reversedVal?.replace(/[^0-9.]/g, '');
  //  => 1232.21

  // appending digits properly
  const digitsAfterDecimalCount = (reversedVal?.split('.')[1] || []).length;
  const needsDigitsAppended = digitsAfterDecimalCount > 2;

  if (needsDigitsAppended) {
    reversedVal = (Number(reversedVal) * Math.pow(10, digitsAfterDecimalCount - 2)).toString();
  }
  return Number(reversedVal);
};

export const formatNPWP = (value?: string | number): string => {
  const cleaned = ('' + value).replace(/\D/g, '');
  const match = cleaned.match(/(\d{0,2})?(\d{0,3})?(\d{0,3})?(\d{0,1})?(\d{0,3})?(\d{0,3})$/);
  return [
    match?.[1],
    match?.[2] ? '.' : '',
    match?.[2],
    match?.[3] ? '.' : '',
    match?.[3],
    match?.[4] ? '.' : '',
    match?.[4],
    match?.[5] ? '-' : '',
    match?.[5],
    match?.[6] ? '.' : '',
    match?.[6],
  ].join('');
};
