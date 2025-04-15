import Link from "next/link"

const ContactUs = () => {
    return (
        <div className="flex h-screen flex-col justify-center">

            <div className="bg-secondary-blue text-primary-color mx-auto items-center  w-[500px] h-[300px] p-10 flex flex-col justify-center rounded-xl">
                <div className="mx-auto space-y-2">
                    <h1 className="text-3xl font-bold mb-5">Contact Us</h1>
                    <h4>E-Mail - <span className="font-bold "><Link href="mailto:tryrenowebhq@gmail.com" >tryrenowebhq@gmail.com</Link>.</span></h4>
                    <h4>Phone - <span className="font-bold ">+91 90384 67751</span></h4>
                    <h4>Website - <span className="font-bold "><a href="https://renowebhq.com/" target="_blank">
                        renowebhq.com
                    </a></span></h4>
                </div>
            </div>
        </div>
    )
}

export default ContactUs