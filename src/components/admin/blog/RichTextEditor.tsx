"use client";
import { useState, useEffect } from "react";
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import TextAlign from '@tiptap/extension-text-align';
import Link from '@tiptap/extension-link';

interface BlogRichTextEditorProps {
  value: string;
  onChange: (val: string) => void;
}

export default function BlogRichTextEditor({ value, onChange }: BlogRichTextEditorProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3, 4, 5, 6], 
        },
        bulletList: {
          keepMarks: true,
          keepAttributes: false,
        },
        orderedList: {
          keepMarks: true,
          keepAttributes: false,
        },
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-[#EAB308] underline decoration-[#EAB308] underline-offset-2 transition-all duration-200 hover:text-[#FF7700] hover:decoration-[#FF7700] hover:bg-[#FF7700]/10 hover:px-1 hover:rounded',
        },
      }),
    ],
    content: value,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      if (html !== value) {
        onChange(html);
      }
    },
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: 'min-h-[200px] p-4 focus:outline-none text-[#ffff] text-base md:text-lg leading-relaxed',
      },
    },
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value);
    }
  }, [editor, value]);

  if (!isClient || !editor) {
    return <div className="h-[200px] bg-gray-100 rounded-xl animate-pulse"></div>;
  }

  const ToolbarButton = ({
    onClick,
    isActive,
    children,
    title,
    disabled = false,
  }: {
    onClick: () => void;
    isActive?: boolean;
    children: React.ReactNode;
    title: string;
    disabled?: boolean;
  }) => (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`p-2 rounded text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
        isActive
          ? 'bg-blue-500 text-white shadow-md'
          : 'hover:bg-gray-200 text-gray-700'
      }`}
      title={title}
    >
      {children}
    </button>
  );

  const addLink = () => {
    const url = window.prompt('Enter URL:');
    if (url) {
      editor.chain().focus().setLink({ href: url }).run();
    }
  };


  const setHeading = (level: 1 | 2 | 3 | 4 | 5 | 6) => {

    const isCurrentlyHeading = editor.isActive('heading', { level });
    
    if (isCurrentlyHeading) {
     
      editor.chain().focus().setParagraph().run();
    } else {
    
      editor.chain().focus().setHeading({ level }).run();
    }
  };

  return (
    <div className="border border-gray-300 rounded-xl focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all bg-white shadow-sm overflow-hidden">
      <div className="flex flex-wrap gap-1 p-2 border-b border-gray-200 bg-gray-50 rounded-t-xl">
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBold().run()}
          isActive={editor.isActive('bold')}
          title="Bold (Ctrl+B)"
        >
          <strong>B</strong>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleItalic().run()}
          isActive={editor.isActive('italic')}
          title="Italic (Ctrl+I)"
        >
          <em>I</em>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleStrike().run()}
          isActive={editor.isActive('strike')}
          title="Strikethrough"
        >
          <s>S</s>
        </ToolbarButton>
        <div className="w-px h-6 bg-gray-300 mx-1"></div>
        
        {/* Fixed heading buttons */}
        <ToolbarButton
          onClick={() => setHeading(1)}
          isActive={editor.isActive('heading', { level: 1 })}
          title="Heading 1"
        >
          <strong>H1</strong>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => setHeading(2)}
          isActive={editor.isActive('heading', { level: 2 })}
          title="Heading 2"
        >
          <strong>H2</strong>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => setHeading(3)}
          isActive={editor.isActive('heading', { level: 3 })}
          title="Heading 3"
        >
          <strong>H3</strong>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => setHeading(4)}
          isActive={editor.isActive('heading', { level: 4 })}
          title="Heading 4"
        >
          <strong>H4</strong>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => setHeading(5)}
          isActive={editor.isActive('heading', { level: 5 })}
          title="Heading 5"
        >
          <strong>H5</strong>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => setHeading(6)}
          isActive={editor.isActive('heading', { level: 6 })}
          title="Heading 6"
        >
          <strong>H6</strong>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().setParagraph().run()}
          isActive={editor.isActive('paragraph')}
          title="Paragraph"
        >
          P
        </ToolbarButton>
        <div className="w-px h-6 bg-gray-300 mx-1"></div>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          isActive={editor.isActive('bulletList')}
          title="Bullet List"
        >
          • List
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          isActive={editor.isActive('orderedList')}
          title="Numbered List"
        >
          1. List
        </ToolbarButton>
        <div className="w-px h-6 bg-gray-300 mx-1"></div>
        <ToolbarButton
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          isActive={editor.isActive({ textAlign: 'left' })}
          title="Align Left"
        >
          ←
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          isActive={editor.isActive({ textAlign: 'center' })}
          title="Align Center"
        >
          ↔
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          isActive={editor.isActive({ textAlign: 'right' })}
          title="Align Right"
        >
          →
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().setTextAlign('justify').run()}
          isActive={editor.isActive({ textAlign: 'justify' })}
          title="Align Justify"
        >
          ≡
        </ToolbarButton>
        <div className="w-px h-6 bg-gray-300 mx-1"></div>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          isActive={editor.isActive('blockquote')}
          title="Quote"
        >
          Quote
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          isActive={editor.isActive('codeBlock')}
          title="Code Block"
        >
          {'</>'}
        </ToolbarButton>
        <ToolbarButton
          onClick={addLink}
          isActive={editor.isActive('link')}
          title="Add Link"
        >
          🔗
        </ToolbarButton>
        <div className="w-px h-6 bg-gray-300 mx-1"></div>
        <ToolbarButton
          onClick={() => editor.chain().focus().unsetAllMarks().run()}
          title="Clear Formatting"
        >
          Clear
        </ToolbarButton>
        
        {/* Add line break button */}
        <div className="w-px h-6 bg-gray-300 mx-1"></div>
        <ToolbarButton
          onClick={() => editor.chain().focus().setHardBreak().run()}
          title="Line Break"
        >
          ↵
        </ToolbarButton>
      </div>

      {/* Updated Tailwind Classes to Match BlogContentSection */}
      <EditorContent
        editor={editor}
        className="min-h-[200px] p-4 text-black text-base md:text-lg leading-relaxed
          [&_.ProseMirror]:outline-none
          [&_.ProseMirror]:min-h-[200px]
          [&_.ProseMirror]:p-4
          [&_.ProseMirror_h1]:text-3xl [&_.ProseMirror_h1]:md:text-4xl [&_.ProseMirror_h1]:font-bold [&_.ProseMirror_h1]:text-[#FF7700] [&_.ProseMirror_h1]:mb-6 [&_.ProseMirror_h1]:mt-8 [&_.ProseMirror_h1]:leading-tight
          [&_.ProseMirror_h2]:text-2xl [&_.ProseMirror_h2]:md:text-3xl [&_.ProseMirror_h2]:font-bold [&_.ProseMirror_h2]:text-[#FF7700] [&_.ProseMirror_h2]:mb-5 [&_.ProseMirror_h2]:mt-7 [&_.ProseMirror_h2]:leading-tight
          [&_.ProseMirror_h3]:text-xl [&_.ProseMirror_h3]:md:text-2xl [&_.ProseMirror_h3]:font-bold [&_.ProseMirror_h3]:text-[#EAB308] [&_.ProseMirror_h3]:mb-4 [&_.ProseMirror_h3]:mt-6 [&_.ProseMirror_h3]:leading-tight
          [&_.ProseMirror_h4]:text-lg [&_.ProseMirror_h4]:md:text-xl [&_.ProseMirror_h4]:font-bold [&_.ProseMirror_h4]:text-[#EAB308] [&_.ProseMirror_h4]:mb-3 [&_.ProseMirror_h4]:mt-5
          [&_.ProseMirror_h5]:text-base [&_.ProseMirror_h5]:md:text-lg [&_.ProseMirror_h5]:font-bold [&_.ProseMirror_h5]:text-[#EAB308] [&_.ProseMirror_h5]:mb-2 [&_.ProseMirror_h5]:mt-4
          [&_.ProseMirror_h6]:text-sm [&_.ProseMirror_h6]:md:text-base [&_.ProseMirror_h6]:font-bold [&_.ProseMirror_h6]:text-[#EAB308] [&_.ProseMirror_h6]:mb-2 [&_.ProseMirror_h6]:mt-3
          [&_.ProseMirror_p]:text-black [&_.ProseMirror_p]:mb-4 [&_.ProseMirror_p]:leading-relaxed [&_.ProseMirror_p]:text-base [&_.ProseMirror_p]:md:text-lg
          [&_.ProseMirror_ul]:list-disc [&_.ProseMirror_ul]:pl-6 [&_.ProseMirror_ul]:mb-4 [&_.ProseMirror_ul]:text-black [&_.ProseMirror_ul]:space-y-2
          [&_.ProseMirror_ol]:list-decimal [&_.ProseMirror_ol]:pl-6 [&_.ProseMirror_ol]:mb-4 [&_.ProseMirror_ol]:text-black [&_.ProseMirror_ol]:space-y-2
          [&_.ProseMirror_li]:text-black [&_.ProseMirror_li]:leading-relaxed [&_.ProseMirror_li]:text-base [&_.ProseMirror_li]:md:text-lg
          [&_.ProseMirror_ul_li]:marker:text-[#FF7700]
          [&_.ProseMirror_ol_li]:marker:text-[#FF7700] [&_.ProseMirror_ol_li]:marker:font-bold
          [&_.ProseMirror_ul_ul]:mt-2 [&_.ProseMirror_ul_ul]:mb-2 [&_.ProseMirror_ul_ul]:text-sm [&_.ProseMirror_ul_ul]:md:text-base
          [&_.ProseMirror_ol_ol]:mt-2 [&_.ProseMirror_ol_ol]:mb-2 [&_.ProseMirror_ol_ol]:text-sm [&_.ProseMirror_ol_ol]:md:text-base
          [&_.ProseMirror_blockquote]:border-l-4 [&_.ProseMirror_blockquote]:border-[#FF7700] [&_.ProseMirror_blockquote]:pl-4 [&_.ProseMirror_blockquote]:md:pl-6
          [&_.ProseMirror_blockquote]:italic [&_.ProseMirror_blockquote]:text-[#EAB308] [&_.ProseMirror_blockquote]:bg-gray-900/30
          [&_.ProseMirror_blockquote]:py-3 [&_.ProseMirror_blockquote]:md:py-4 [&_.ProseMirror_blockquote]:my-6 [&_.ProseMirror_blockquote]:rounded-r-lg
          [&_.ProseMirror_blockquote]:text-base [&_.ProseMirror_blockquote]:md:text-lg
          [&_.ProseMirror_code]:bg-gray-800 [&_.ProseMirror_code]:text-[#EAB308] [&_.ProseMirror_code]:px-2 [&_.ProseMirror_code]:py-1
          [&_.ProseMirror_code]:rounded [&_.ProseMirror_code]:text-sm [&_.ProseMirror_code]:font-mono
          [&_.ProseMirror_pre]:bg-gray-900 [&_.ProseMirror_pre]:text-black [&_.ProseMirror_pre]:p-3 [&_.ProseMirror_pre]:md:p-4 [&_.ProseMirror_pre]:rounded-lg
          [&_.ProseMirror_pre]:overflow-x-auto [&_.ProseMirror_pre]:my-4 [&_.ProseMirror_pre]:border [&_.ProseMirror_pre]:border-gray-700
          [&_.ProseMirror_pre_code]:bg-transparent [&_.ProseMirror_pre_code]:text-black [&_.ProseMirror_pre_code]:p-0
          [&_.ProseMirror_a]:text-[#EAB308] [&_.ProseMirror_a]:underline [&_.ProseMirror_a]:decoration-[#EAB308]
          [&_.ProseMirror_a]:underline-offset-2 [&_.ProseMirror_a]:transition-all [&_.ProseMirror_a]:duration-200
          hover:[&_.ProseMirror_a]:text-[#FF7700] hover:[&_.ProseMirror_a]:decoration-[#FF7700]
          [&_.ProseMirror_a]:hover:bg-[#FF7700]/10 [&_.ProseMirror_a]:hover:px-1 [&_.ProseMirror_a]:hover:rounded
          [&_.ProseMirror_strong]:font-bold [&_.ProseMirror_strong]:text-black
          [&_.ProseMirror_em]:italic [&_.ProseMirror_em]:text-gray-200
          [&_.ProseMirror_s]:line-through [&_.ProseMirror_s]:text-gray-400
          [&_.ProseMirror_del]:line-through [&_.ProseMirror_del]:text-gray-400
          [&_.ProseMirror_ins]:underline [&_.ProseMirror_ins]:text-[#EAB308]
          [&_.ProseMirror_mark]:bg-[#EAB308] [&_.ProseMirror_mark]:text-black [&_.ProseMirror_mark]:px-1 [&_.ProseMirror_mark]:rounded
          [&_.ProseMirror_table]:w-full [&_.ProseMirror_table]:border-collapse [&_.ProseMirror_table]:my-6 [&_.ProseMirror_table]:text-white
          [&_.ProseMirror_table]:border [&_.ProseMirror_table]:border-gray-700 [&_.ProseMirror_table]:rounded-lg [&_.ProseMirror_table]:overflow-hidden
          [&_.ProseMirror_th]:bg-[#FF7700] [&_.ProseMirror_th]:text-white [&_.ProseMirror_th]:font-bold [&_.ProseMirror_th]:p-2 [&_.ProseMirror_th]:md:p-3 [&_.ProseMirror_th]:text-left
          [&_.ProseMirror_td]:p-2 [&_.ProseMirror_td]:md:p-3 [&_.ProseMirror_td]:border-t [&_.ProseMirror_td]:border-gray-700 [&_.ProseMirror_td]:text-white
          [&_.ProseMirror_tr:nth-child(even)]:bg-gray-900/20
          [&_.ProseMirror_hr]:border-0 [&_.ProseMirror_hr]:h-px [&_.ProseMirror_hr]:bg-gradient-to-r [&_.ProseMirror_hr]:from-transparent
          [&_.ProseMirror_hr]:via-[#FF7700] [&_.ProseMirror_hr]:to-transparent [&_.ProseMirror_hr]:my-6 [&_.ProseMirror_hr]:md:my-8
          [&_.ProseMirror_*[style*='text-align: left']]:text-left
          [&_.ProseMirror_*[style*='text-align: center']]:text-center
          [&_.ProseMirror_*[style*='text-align: right']]:text-right
          [&_.ProseMirror_*[style*='text-align: justify']]:text-justify
        "
      />
    </div>
  );
}