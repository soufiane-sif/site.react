function About() {
  return (
    <div className="bg-[#121723] text-white p-4 h-[1300px] ">
      <div className="flex justify-around h-64 items-center ">
        <div className="flex flex-col gap-4">
          <h1 className="font-bold text-3xl">About Page</h1>
          <p className="w-[550px] text-[#788293]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. In varius eros eget sapien consectetur ultrices. Ut quis dapibus libero.</p>
        </div>
        <div className="text-[#788293]">
          Home→ <span className="text-[#4A6CF7] font-bold">About Page</span>

        </div>
      </div>
      <div className="flex flex-col gap-[60px] ">
        <div className="flex items-center justify-center gap-[50px]">
          <div className="flex  flex-col gap-[30px]  ">

            <div className="flex flex-col items-start gap-[30px]">
              <h1 className="font-bold text-4xl w-[620px] text-left">Crafted for Startup, SaaS and Business Sites.</h1>
              <p className="w-[550px] text-left text-[#959cb1] text-xl ">The main ‘thrust’ is to focus on educating attendees on how to best protect highly vulnerable business applications with interactive panel discussions and roundtables.</p>
            </div>

            <div className="flex gap-[90px]">

              <div className="flex flex-col gap-4 text-left">

                <p>☑️ Premium quality</p>
                <p>☑️ Tailwind CSS</p>
                <p>☑️ Use for lifetime</p>

              </div>

              <div className="flex flex-col gap-4 text-left">

                <p>☑️ Next.js</p>
                <p>☑️ Rich documentation</p>
                <p>☑️ Developer friendly</p>

              </div>
            </div>
          </div>
          <div>
            <img className="h-[400px] w-[400px]"
              src="https://startup.demo.nextjstemplates.com/images/about/about-image-dark.svg"
              alt="about"
            />
          </div>
        </div>

        <div className="border-t border-gray-600 flex items-center justify-center h-[40px] mx-29"></div>
      </div>
      <div className="flex justify-around items-center">


        <img className="h-[500px] w-[400px]"
          src="https://startup.demo.nextjstemplates.com/images/about/about-image-dark.svg"
          alt="about"
        />

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4">
            <p className="font-bold text-2xl">Bug free code</p>
            <p className="w-96 text-[#788293]">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          </div>

          <div className="flex flex-col gap-4">
            <p className="font-bold text-2xl">Premier support</p>
            <p className="w-96 text-[#788293]">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
          </div>

          <div className="flex flex-col gap-4">
            <p className="font-bold text-2xl">Next.js</p>
            <p className="w-96 text-[#788293] ">Lorem ipsum dolor sit amet, sed do eiusmod tempor incididunt consectetur adipiscing elit setim.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;