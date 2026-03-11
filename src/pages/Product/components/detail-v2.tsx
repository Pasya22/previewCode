// import iconDelete from '@/assets/icons/delete-red.svg';
// import iconPlus from '@/assets/icons/plus.svg';
// import ButtonEID from '@/shared/button';
// import { Collapse, Form, Select } from 'antd';
// import UploadFileDownload from './form-create/upload-file-download';
// import UploadVideo from './form-create/upload-video';
// import TechnicalData from './technical-data';
// import TextEditor from './text-editor';

// const SectionOptions = [
//   {
//     label: 'DESCRIPTION',
//     value: 'DESCRIPTION',
//   },
//   {
//     label: 'APPLICATION',
//     value: 'APPLICATION',
//   },
//   {
//     label: 'TECHNICAL DATA',
//     value: 'TECHNICAL DATA',
//   },
//   {
//     label: 'DOWNLOAD',
//     value: 'DOWNLOAD',
//   },
//   {
//     label: 'VIDEO',
//     value: 'VIDEO',
//   },
// ];

// const Detail = () => {
//   const form = Form.useFormInstance();
//   const details = Form.useWatch('details', form);
//   const content = {
//     DESCRIPTION: <TextEditor />,
//     APPLICATION: <TextEditor />,
//     'TECHNICAL DATA': <TechnicalData />,
//     DOWNLOAD: <UploadFileDownload />,
//     VIDEO: <UploadVideo />,
//   };
//   return (
//     <Form.List name={'details'}>
//       {(fields, { add, remove }) => (
//         <>
//           <div className="flex justify-between items-center w-full">
//             <span className="text-[16px] font-bold border-l-2 h-5 px-[8px] text-center border-green-600">
//               Detail
//             </span>
//             <ButtonEID
//               type="button"
//               size="small"
//               variant="primary"
//               className="w-[20px] h-[26px]"
//               onClick={() => add()}
//             >
//               <img src={iconPlus} alt="plus" className="h-[16px]" />
//             </ButtonEID>
//           </div>
//           {fields.map(({ key, name }) => (
//             <div key={`title-${key}`} className="flex flex-col gap-2 w-full h-fit !bg-white">
//               <Form.Item className="w-full" name={[name, 'title']}>
//                 <Select className="w-full" placeholder="Select title" options={SectionOptions} />
//               </Form.Item>
//               {details?.[name] ? (
//                 <div className="flex flex-col gap-2 w-full h-fit !bg-white">
//                   <Collapse
//                     collapsible="header"
//                     className="w-full h-fit !bg-white"
//                     defaultActiveKey={['1']}
//                     items={[
//                       {
//                         key: '1',
//                         extra: (
//                           <img
//                             src={iconDelete}
//                             className="w-[20px] h-[20px] cursor-pointer"
//                             alt="delete"
//                             onClick={() => remove(name)}
//                           />
//                         ),
//                         label: `Detail ${details?.[name].title ? '|' : ''}  ${
//                           details?.[name].title
//                         } `,
//                         children: content[details?.[name].title],
//                       },
//                     ]}
//                   />
//                 </div>
//               ) : null}
//             </div>
//           ))}
//         </>
//       )}
//     </Form.List>
//   );
// };

// export default Detail;
