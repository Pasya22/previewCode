import { forwardRef } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css'; // Import Quill styles

const fullToolbar = [
  [{ font: [] }, { size: [] }], // Font and size
  [{ header: [1, 2, 3, 4, 5, 6, false] }], // Headers
  ['bold', 'italic', 'underline', 'strike'], // Text formatting
  [{ color: [] }, { background: [] }], // Text color & background
  [{ script: 'sub' }, { script: 'super' }], // Subscript/Superscript
  [{ list: 'ordered' }, { list: 'bullet' }], // Lists
  [{ indent: '-1' }, { indent: '+1' }], // Indentation
  [{ align: [] }], // Text alignment
  ['blockquote', 'code-block'], // Blockquote & Code Block
  ['link', 'image', 'video'], // Media
  ['clean'], // Remove Formatting
];

const modules = {
  toolbar: fullToolbar,
};

type textEditorProps = {
  value: string;
  getData: (e: string) => void;
};

const TextEditorEid = forwardRef<ReactQuill, textEditorProps>(({ value, getData }, ref) => {
  return (
    <div className="w-full">
      <ReactQuill
        ref={ref}
        theme="snow"
        value={value}
        onChange={getData}
        modules={modules}
        className="h-40 "
      />
    </div>
  );
});

export default TextEditorEid;
