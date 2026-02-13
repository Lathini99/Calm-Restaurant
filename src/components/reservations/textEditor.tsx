import React, { useEffect, useRef } from 'react';
import Quill from 'quill';
import 'quill/dist/quill.snow.css'; // Import the Quill styles
import { UseFormRegister, UseFormSetValue, UseFormUnregister } from 'react-hook-form';

interface RichTextEditorProps {
  id: string;
  register?: UseFormRegister<any>;
  setValue: UseFormSetValue<any>;
  unregister?: UseFormUnregister<any>;
  value?: string;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ id, setValue, value, register, unregister }) => {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const quillRef = useRef<Quill | null>(null); // Store the Quill instance

  useEffect(() => {
    if (editorRef.current && !quillRef.current) {
      const quill = new Quill(editorRef.current, {
        theme: 'snow', 
        modules: {
          toolbar: [
            [{ header: [1, 2, false] }],
            ['bold', 'italic', 'underline'],
            ['link', 'image'],
            [{ list: 'ordered' }, { list: 'bullet' }],
          ],
        },
      });

      quillRef.current = quill;

      if (value) {
        quill.root.innerHTML = value; // Set initial value
      }

      quill.on('text-change', () => {
        const editorContent = quill.root.innerHTML;
        setValue(id, editorContent); // Update the form value
      });
    }

    return () => {
      if (unregister) {
        unregister(id);
      }
    };
  }, [id, setValue, value, unregister]);

  // Register the field with react-hook-form, if required
  useEffect(() => {
    if (register) {
      register(id);
    }
  }, [id, register]);

  return <div ref={editorRef} id={id} className="custom-quill-editor"/>;
};

export default RichTextEditor;

