// components/admin/blog/TiptapEditor.tsx
"use client";
import { useEffect, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import "./tiptap.css";
import "@tiptap/core/style.css";
import "@tiptap/starter-kit/style.css";

export default function TiptapEditor({ value, onChange }: { value: string, onChange: (val: string) => void }) {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => { setIsClient(true); }, []);

  const editor = useEditor({
    extensions: [StarterKit, Link],
    content: value,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    immediatelyRender: false,
  });

  if (!isClient || !editor) return null;

  return <EditorContent editor={editor} />;
}