import { Form } from 'antd';
import { UploadChangeParam, UploadFile } from 'antd/es/upload';
import { MdUpload } from 'react-icons/md';
import { Upload } from 'antd';

const { Dragger } = Upload;

interface PdfUploadProps {
  onChange?: ((info: UploadChangeParam<UploadFile<any>>) => void) | undefined;
  fileList?: UploadFile[] | any;
  name: string;
  label: string;
  isPdfRequired?: boolean;
  onRemovePdf?: () => void;
}

const acceptedFormats = ['application/pdf'];

const retrieveThumbFile = (e: any) => {
  return e && e.fileList;
};

const PdfUpload = ({
  onChange,
  fileList,
  name,
  label,
  isPdfRequired = true,
  onRemovePdf = () => true,
}: PdfUploadProps) => {
  return (
    <Form.Item
      name={name}
      label={label}
      rules={[
        { required: isPdfRequired, message: `Please upload a ${label}!` },
      ]}
      valuePropName="fileList"
      getValueFromEvent={retrieveThumbFile}
    >
      <Dragger
        accept={acceptedFormats.join()}
        showUploadList={{
          showDownloadIcon: false,
          showPreviewIcon: false,
          showRemoveIcon: true,
        }}
        name="pdf"
        beforeUpload={() => false} // Prevent auto-upload
        onRemove={onRemovePdf}
        onChange={onChange}
        style={{ borderStyle: 'dashed' }}
      >
        {fileList && fileList.length > 0 ? (
          <div>{fileList[0].name}</div> // Show uploaded file name
        ) : (
          <div>
            <MdUpload className="text-2xl" />
            <div>Drag and drop a PDF file here, or click to upload</div>
          </div>
        )}
      </Dragger>
    </Form.Item>
  );
};

export default PdfUpload;
