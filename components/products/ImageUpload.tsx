"use client"
import { CldUploadWidget } from "next-cloudinary"
import { TbPhotoPlus } from 'react-icons/tb'
import { useState } from "react"
import Image from "next/image"
import { getImagePath } from "@/utils"

export default function ImageUpload({image}: {image: string | undefined |  null}){

    const [imageUrl, setImageUrl] = useState<string>('')

    return (
        <CldUploadWidget
            onSuccess={(result, { widget }) =>{
                if(result.event === 'success'){
                    widget.close()
                    //@ts-expect-error Cloudinary no-updated error
                    setImageUrl(result.info?.secure_url)
                }
            }}
            uploadPreset={'x7i01spk'}
            options={{
                maxFiles: 1
            }}
        >
            {({open}) => (
                <>
                    <div className='space-y-2'>
                        <label className='text-slate-800'>Imagen del producto</label>
                        <div 
                            className="relative cursor-pointer hover:opacity-70 p-10 border-neutral flex flex-col justify-center items-center gap-4 text-neutral-600 bg-slate-100"
                            onClick={() => open()}
                        >
                            <TbPhotoPlus
                                size={50}
                            />
                            <p className="text-lg font-semibold">Agregar imagen</p>
                            {imageUrl && (
                                <div className="absolute inset-0 w-full h-full">
                                    <Image
                                        fill
                                        style={{objectFit: 'contain'}}
                                        src={imageUrl}
                                        alt="Imagen de producto"
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                    {image && !imageUrl && (
                        <div className="space-y-2">
                            <label>Imagen Actual:</label>
                            <div className="relative w-64 h-64">
                                <Image 
                                    fill
                                    src={getImagePath(image)}
                                    alt="Imagen del Producto"
                                    style={{objectFit: 'contain'}}
                                />
                            </div>
                        </div>
                    )}
                    <input 
                        type="hidden"
                        name="image"
                        defaultValue={imageUrl ? imageUrl : image || ''}
                    />
                </>
            )}
        </CldUploadWidget>
    )
}