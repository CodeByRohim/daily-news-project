import React from 'react'
import Link from 'next/link'
import localFont from 'next/font/local'
import Image from 'next/image'

const libertinusSans = localFont({
  src: [
    {
      path: '../../assets/fonts/LibertinusSans-Italic.ttf',
      weight: 'normal',
      style: 'bold',
    },
    {
      path: '../../assets/fonts/LibertinusSans-Regular.ttf',
      weight: 'normal',
      style: 'regular',
    },
   
  ],
  variable: '--font-libertinus-sans',
});

const advertise = [
  {
    src: "https://images.unsplash.com/photo-1616418625298-baef98bc34f8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGFkdmVydGlzaW5nfGVufDB8fDB8fHww",
    width: 200,
    height: 250,
    alt: "Advertisement 1"
  },
  {
    src: "https://images.unsplash.com/photo-1557858310-9052820906f7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    width: 200,
    height: 250,
    alt: "Advertisement 2"
  },
  {
    src: "https://plus.unsplash.com/premium_photo-1671638543170-8a1b232c11b9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YWR2ZXJ0aXNpbmd8ZW58MHx8MHx8fDA%3D",
    width: 200,
    height: 250,
    alt: "Advertisement 3"
  },
  {
    src: "https://plus.unsplash.com/premium_photo-1680859126164-ac4fd8f56625?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    width: 200,
    height: 250,
    alt: "Advertisement 4"
  },
  {
    src: "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    width: 200,
    height: 250,
    alt: "Advertisement 5"
  },
  {

    src: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    width: 200,
    height: 250,
    alt: "Advertisement 6"
  },
  {
    src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    width: 200,
    height: 250,
    alt: "Advertisement 7"
  }
]

const Newslayouts = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className={`${libertinusSans.variable} py-12`}>
      <div>
        <h1 className="text-3xl font-bold mb-8">Latest News</h1>
        <nav className="mb-8 space-x-4">
          <Link href="/news/sports">Sports</Link>
          <Link href="/news/health" className="ml-4">Health</Link>
          <Link href="/news/politics" className="ml-4">Politics</Link>
        </nav>
      </div>
      <div className='flex justify-between'>
        <div className="md:w-5/6 h- bg--300 flex justify-center">        
        {children}
        </div>
        <div className="hidden md:flex md:flex-col gap-3 md:w-1/6 p-2 rounded-lg">
        {advertise.map((ad, index) => (
          <Image 
            key={index}
            src={ad.src}
            width={ad.width}
            height={ad.height}
            alt={ad.alt}
            className="rounded-sm object-cover"
          />
        ))}
        
        </div>
      </div>
    </div>
  )
}

export default Newslayouts
