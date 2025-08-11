'use client';

export default function Footer() {
  const socialNetwork = [
    {
      index: "1",
      name: "Instagram",
      link: "https://www.instagram.com/ase.solo"
    },
    {
      index: "2",
      name: "Github",
      link: "https://github.com/itsaslanov"
    },
    {
      index: "3",
      name: "Linkedin",
      link: "https://www.linkedin.com/in/itsaslanov"
    }
  ]


  return (
    <>
    <div className="bg-gradient-to-r from-transparent via-neutral-700 md:mb-[40px] mb-[30px] to transparent h-[1px] w-full" />
      <div className="social flex gap-2 justify-center md:mb-[40px] mb-[30px]">
        {socialNetwork.map((social, index) => (
          <a
            key={social.index}
            href={social.link}
            target="_blank"
            className="font-semibold text-sm hover:opacity-[0.5] transition"
          >
            {/* Display the name of the social network */}
            {social.name}
          </a>
        ))}
      </div>
    </>
  )
}