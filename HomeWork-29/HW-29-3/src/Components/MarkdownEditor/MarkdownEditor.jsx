import { useEffect, useRef } from "react";
import Editor from '@toast-ui/editor';

const MarkdownEditor = () => {
    const ref = useRef(null);

    useEffect(() => {
        const editor = new Editor({
            el: ref.current,
            height: '600px',
            initialEditType: 'markdown',
        }, []);

        editor.addHook('change', () => {
            const content = editor.getMarkdown();
            console.log(content);
        });

        return () => editor.destroy();
    })


    return (
        <div ref={ref}>
        </div>
    );
};

export default MarkdownEditor;