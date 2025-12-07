import Image from 'next/image'

export default function Home() {
  return (
    <main className="min-h-[100vh] w-[100vw] flex flex-row">
      <section className="contact-main__left-section w-1/2 bg-[url(/gabriel.jpg)] bg-cover bg-center  flex-col justify-between flex">
        <header className='flex flex-row py-[50px] px-[20px]'> 
          <figure className='w-[50px] h-[50px] '>
            <Image className="object-fill w-full h-full" src="/onews.svg" alt="logo de onews" width={100} height={100} />
          </figure>
          <h1 className='text-white text-2xl font-bold flex flex-col leading-7'>
            <span aria-label="O'CLOCK<">O'CLOCK</span>
            <span aria-label="STUDENTS">STUDENTS</span>
            <span aria-label="NEWS">NEWS</span>
          </h1>
        </header>
        <section className="flex flex-col items-end w-2/3 self-end text-white px-[20px]">
            <h2 className="flex flex-row m-0 p-0 flex">
              <span className='font-bold text-2xl px-2' aria-label="Say a world">Say a word</span>
              <span className='italic text-[10px] p-[3px] self-end' aria-label="contact us">Contact us</span>
            </h2>
            <p className='text-right py-5'>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repellendus quis, hic illo odit officiis temporibus delectus tenetur cumque, nostrum accusantium praesentium earum nisi, doloribus nobis porro veniam asperiores minus consequatur.
              Consectetur
            </p>
        </section>
        <footer>

        </footer>
      </section>
      <section className="contact-main__right-section w-1/2">
      
      </section>
    </main>
  );
}
