import Image from "next/image"

export default function Logo(){
    return(
        <div className="flex justify-center mt-5">
            <div className="relative w-40">
                <Image
                    width={400}
                    height={400}
                    alt="Logotipo Fresh Coffe"
                    src="/logo.svg"
                />
            </div>
        </div>
    )
}