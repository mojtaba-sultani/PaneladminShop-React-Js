import React from 'react'

export default function TextAreaComponent({titleLabel,textareaValue,onChangeTextArea,placeholder,rows}) {
    return (
        <>
            <div className='flex flex-col'>
                {titleLabel && <label className='mt-2'>{titleLabel} :</label>}
                <textarea name="" id="" rows={rows} placeholder={placeholder} value={textareaValue} onChange={onChangeTextArea} className='w-full resize-none border-2 border-colorBorder bg-bgBox rounded-md overflow-auto p-2 focus:outline-2 outline-primary my-2 text-sm'></textarea>
            </div>
        </>
    )
}
