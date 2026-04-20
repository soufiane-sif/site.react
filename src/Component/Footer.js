function Footer() {
    return (
        <div className="bg-[#1e232e] text-white p-6 h-[400px] ">

            <div className="flex items-center justify-around h-64 ">

                <div className="h-24 flex justify-center   gap-[30px] flex-col">

                    <img className="h-32 w-32" src="https://startup.demo.nextjstemplates.com/images/logo/logo.svg" alt="Logo"></img>
                    <p className="w-96 text-[#959cb1]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer lobortis.</p>
                    <pan>

                        <div class="flex gap-4 ">
                            <i class="fa-brands fa-facebook-f bg-[#1e232e] text-white p-3 rounded hover:bg-[#2a3140] transition cursor-pointer"></i>
                            <i class="fa-brands fa-x-twitter bg-[#1e232e] text-white p-3 rounded hover:bg-[#2a3140] transition cursor-pointer"></i>
                            <i class="fa-brands fa-youtube bg-[#1e232e] text-white p-3 rounded hover:bg-[#2a3140] transition cursor-pointer"></i>
                            <i class="fa-brands fa-linkedin bg-[#1e232e] text-white p-3 rounded hover:bg-[#2a3140] transition cursor-pointer"></i>
                        </div>


                    </pan>
                </div>


                <div className="flex gap-[80px] h-48 ">
                    <div className="flex flex-col gap-4">
                        <h1 className="font-bold text-2xl">Useful Links</h1>
                        <p className="text-[#959cb1] hover:text-[#4a6cf7] transition">Blog</p>
                        <p className="text-[#959cb1] hover:text-[#4a6cf7] transition">Pricing</p>
                        <p className="text-[#959cb1] hover:text-[#4a6cf7] transition">About</p>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h1 className="font-bold text-2xl">Terms</h1>
                        <p className="text-[#959cb1] hover:text-[#4a6cf7] transition">TOS</p>
                        <p className="text-[#959cb1] hover:text-[#4a6cf7] transition">Privacy Policy</p>
                        <p className="text-[#959cb1] hover:text-[#4a6cf7] transition">Refund Policy</p>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h1 className="font-bold text-2xl">Support & Help</h1>
                        <p className="text-[#959cb1] hover:text-[#4a6cf7] transition">Open Support Ticket</p>
                        <p className="text-[#959cb1] hover:text-[#4a6cf7] transition">Terms of Use</p>
                        <p className="text-[#959cb1] hover:text-[#4a6cf7] transition">About</p>
                    </div>
                </div>

            </div>

            <div className="border-t border-gray-300 flex items-center justify-center h-32 mx-30">Template by UIdeck and Next.js Templates</div>

            


        </div>




    );
}

export default Footer;