import { CKEditor } from '@ckeditor/ckeditor5-react';

import {
  ClassicEditor,
  Bold,
  Essentials,
  Italic,
  Paragraph,
  Heading,
  List,
  Link,
  BlockQuote,
  Alignment,
  Image,
  ImageToolbar,
  ImageCaption,
  ImageStyle,
  ImageResize,
  LinkImage,
  AutoImage,
  ImageResizeEditing,
  ImageResizeHandles,
  ImageInsert,
  SimpleUploadAdapter,
  Font,
} from 'ckeditor5';
import 'ckeditor5/ckeditor5.css';
import { useUser } from '../store/store';

interface EditorProps {
  data?: string | undefined | null;
  onReady?: (editor: ClassicEditor) => void;
  onChange?: (_: any, editor: ClassicEditor) => void;
  wImage?: boolean;
}

const Editor = ({
  data = '',
  onReady,
  onChange,
  wImage = false,
}: EditorProps) => {
  const { token } = useUser();
  const wImageEditorConfiguration = {
    placeholder: 'Type here...',
    plugins: [
      Font,
      Essentials,
      Bold,
      Italic,
      Paragraph,
      Heading,
      List,
      Link,
      BlockQuote,
      Alignment,
      Image,
      ImageToolbar,
      ImageCaption,
      ImageStyle,
      ImageResize,
      LinkImage,
      AutoImage,
      ImageResizeEditing,
      ImageResizeHandles,
      ImageInsert,
      SimpleUploadAdapter,
    ],
    toolbar: [
      'heading',
      '|',
      'fontSize',
      'fontColor',
      'fontFamily',
      'fontBackgroundColor',
      'alignment:left',
      'alignment:right',
      'alignment:center',
      'alignment:justify',
      'bold',
      'italic',
      'blockQuote',
      'link',
      'bulletedList',
      'numberedList',
      'insertImage',
    ],
    image: {
      toolbar: [
        'imageStyle:block',
        'imageStyle:side',
        '|',
        'toggleImageCaption',
        'imageTextAlternative',
        '|',
        'linkImage',
      ],
    },
    simpleUpload: {
      uploadUrl: `${import.meta.env.VITE_BASE_URL}/admin/gallery/upload`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  };

  const editorConfiguration = {
    placeholder: 'Type here...',
    plugins: [
      Font,
      Essentials,
      Bold,
      Italic,
      Alignment,
      Paragraph,
      Heading,
      List,
      Link,
      BlockQuote,
    ],
    toolbar: [
      'heading',
      '|',
      'fontSize',
      'fontColor',
      'fontFamily',
      'fontBackgroundColor',
      'alignment:left',
      'alignment:right',
      'alignment:center',
      'alignment:justify',
      'bold',
      'italic',
      'blockQuote',
      'link',
      'bulletedList',
      'numberedList',
    ],
  };

  const _config = wImage ? wImageEditorConfiguration : editorConfiguration;

  return (
    <CKEditor
      editor={ClassicEditor}
      config={_config}
      data={data}
      onReady={onReady}
      onChange={onChange}
    />
  );
};

export default Editor;
