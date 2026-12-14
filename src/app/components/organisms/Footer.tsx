// import Link from "next/link";
// import { Colors, Logo, Typography } from "@Coronation-ArchTouch/cor-ui";
// import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
// import { FaLinkedin } from "react-icons/fa6";

// const Footer = () => {
//   const currentYear = new Date().getFullYear();
//   const socialLinks = [
//     {
//       Icon: FaFacebook,
//       href: "https://www.facebook.com/coronationnggroup?mibextid=ZbWKwL",
//     },
//     {
//       Icon: FaLinkedin,
//       href: "http://linkedin.com/company/coronationgroup",
//     },
//     {
//       Icon: FaInstagram,
//       href: "https://www.instagram.com/coronationgroup/profilecard/?igsh=Y3FiYW5tcGh0OW54",
//     },
//     {
//       Icon: FaTwitter,
//       href: "https://x.com/coronation_ng?t=s8v4zjmlCv-B1xrlvBLAoQ&s=09",
//     },
//   ];

//   return (
//     <footer className="bg-black text-white px-4 py-12 md:py-16">
//       <div className="container mx-auto max-w-7xl">
//         <div className="mb-12 lg:mb-16">
//           <div className="flex items-center justify-start mb-6">
//             <Logo dark type="coronation" size={220} />
//           </div>
//           <Typography variant="p1-regular" className="text-gray-400 max-w-2xl">
//             Coronation is a premium African financial services provider ranging
//             from retail to institutional solutions
//           </Typography>
//         </div>

//         {/* 3-Column Grid for Main Services, Self Services, and Follow Us */}
//         <div className="grid !grid-cols-1 md:!grid-cols-3 !gap-10 lg:!gap-16">
//           {/* Main Services */}
//           <div>
//             <Typography
//               variant="h4-semibold"
//               as="h3"
//               className="text-xl mb-6 text-white"
//             >
//               MAIN SERVICES
//             </Typography>
//             <ul className="space-y-3">
//               <li>
//                 <Link
//                   href="https://coronation.ng/products-solutions/asset-management/"
//                   className="text-gray-400 hover:text-white transition-colors duration-200"
//                 >
//                   Asset Management
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   href="https://coronation.ng/products-solutions/insurance/"
//                   className="text-gray-400 hover:text-white transition-colors duration-200"
//                 >
//                   Insurance
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   href="https://coronation.ng/products-solutions/private-banking/"
//                   className="text-gray-400 hover:text-white transition-colors duration-200"
//                 >
//                   Private Banking & Wealth Management
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   href="https://coronation.ng/institutional/products-solutions/investment-banking/"
//                   className="text-gray-400 hover:text-white transition-colors duration-200"
//                 >
//                   Corporate & Investment Banking
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   href="https://coronation.ng/institutional/about-us/"
//                   className="text-gray-400 hover:text-white transition-colors duration-200"
//                 >
//                   All subsidiaries
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Self Services */}
//           <div>
//             <Typography
//               variant="h4-semibold"
//               as="h3"
//               className="text-xl mb-6 text-white"
//             >
//               SELF SERVICE
//             </Typography>
//             <ul className="space-y-3">
//               <li>
//                 <Link
//                   href="https://claims.coronation.ng"
//                   className="text-gray-400 hover:text-white transition-colors duration-200"
//                 >
//                   Submit Claim
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   href="https://coronation.ng/self-service/"
//                   className="text-gray-400 hover:text-white transition-colors duration-200"
//                 >
//                   Account Login
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Follow Us */}
//           <div>
//             <Typography
//               variant="h4-semibold"
//               as="h3"
//               className="text-xl mb-6 text-white"
//             >
//               Follow Us
//             </Typography>
//             <div className="flex flex-wrap gap-5">
//               {socialLinks.map((link, index) => (
//                 <a
//                   key={index}
//                   href={link.href}
//                   className="text-gray-400 hover:text-white transition-colors duration-200"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   // aria-label={`Visit us on ${link.Icon.replace("Fa", "")}`}
//                 >
//                   <link.Icon size={28} />
//                 </a>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Bottom Bar */}
//         <div className="mt-12 pt-8 border-t border-gray-800 text-center">
//           <Typography variant="p2-regular" className="text-gray-400">
//             &copy; {currentYear} Coronation. All rights reserved. Making a
//             difference, one donation at a time.
//           </Typography>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


"use client";

import Link from "next/link";
import { Colors, Logo, Typography } from "@Coronation-ArchTouch/cor-ui";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      href: "https://www.facebook.com/coronationnggroup?mibextid=ZbWKwL",
      Icon: FaFacebook,
    },
    {
      href: "http://linkedin.com/company/coronation-trustees",
      Icon: FaLinkedin,
    },
    {
      href: "https://www.instagram.com/coronationgroup/profilecard/?igsh=Y3FiYW5tcGh0OW54",
      Icon: FaInstagram,
    },
    {
      href: "https://x.com/coronation_ng?t=s8v4zjmlCv-B1xrlvBLAoQ&s=09",
      Icon: FaTwitter,
    },
  ];

  const sections = [
    {
      title: "Other Services",
      links: [
        { label: "Insurance", href: "https://coronation.ng/products-solutions/insurance", external: true },
        { label: "Private Banking", href: "https://coronation.ng/products-solutions/private-banking", external: true },
        { label: "Wealth Management", href: "https://coronation.ng/products-solutions/wealth-management", external: true },
        {
          label: "Securities Trading and Brokerage",
          href: "https://coronation.ng/products-solutions/securities-trading-and-brokerage",
          external: true,
        },
      ],
    },
    {
      title: "Self Services",
      links: [
        { label: "Login", href: "/dashboard", external: false },
        { label: "Signup", href: "/dashboard", external: false },
      ],
    },
    {
      title: "Affiliations",
      links: [
        { label: "Coronation Asset Management", href: "https://coronation.ng/institutional/about-us/asset-management", external: true },
        { label: "Coronation Insurance PLC", href: "https://coronation.ng/institutional/about-us/coronation-insurance", external: true },
        { label: "Coronation Life Assurance", href: "https://coronation.ng/institutional/about-us/coronation-life-assurance", external: true },
        { label: "Coronation Securities", href: "https://coronation.ng/institutional/about-us/coronation-securities", external: true },
        { label: "Coronation Capital", href: "https://coronation.ng/institutional/about-us/coronation-capital", external: true },
        { label: "Coronation Registrars", href: "https://coronation.ng/institutional/about-us/registrars", external: true },
        { label: "Coronation Insurance Ghana", href: "https://coronation.ng/institutional/about-us/coronation-insurance-ghana", external: true },
        { label: "Truim", href: "https://coronation.ng/institutional/about-us/trium", external: true },
      ],
    },
    {
      title: "Whistle Blowing",
      links: [
        { label: "Whistle Blowing: Coronation Trustees", href: "https://coronation.ng/whistle-blowing-coronation-trustees", external: true },
        { label: "Whistle Blowing: Asset Management", href: "https://coronation.ng/whistle-blowing-coronation-asset-management", external: true },
        { label: "Whistle Blowing: Registrars", href: "https://coronation.ng/whistle-blowing-coronation-registrars", external: true },
        { label: "Whistle Blowing: Coronation Insurance", href: "https://coronation.ng/whistle-blowing-coronation-insurance", external: true },
        { label: "Whistle Blowing: Coronation Insurance Ghana", href: "https://coronation.ng/whistle-blowing-coronation-insurance-ghana", external: true },
      ],
    },
  ];

  return (
    <footer className="w-full bg-black text-white px-4">
      <div className="container-custom py-16 lg:py-20">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_2fr] lg:gap-16">
          <div className="flex flex-col gap-6 lg:pr-6">
            <Logo dark type="coronation" size={220} />
            <Typography as="p" fontSize={18} fontWeight={400} style={{ color: Colors.primary.base.white, lineHeight: 1.6 }}>
              We are a leading financial service partner that helps build enduring legacies that lead to sustainable wealth creation in Africa.
            </Typography>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Typography as="p" fontSize={18} fontWeight={400} style={{ color: Colors.primary.base.white }}>
                Follow Us
              </Typography>
              <div className="flex items-center gap-3">
                {socialLinks.map(({ href, Icon }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={href}
                    className="inline-flex transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full !bg-white text-black">
                      <Icon size={18} />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-10 lg:pt-24">
              <Typography as="p" fontSize={18} fontWeight={400} className="uppercase underline" style={{ color: Colors.primary.base.white }}>
                Disclosure
              </Typography>
              <Typography as="p" fontSize={18} fontWeight={400} style={{ color: Colors.primary.base.white, lineHeight: 1.6, maxWidth: 460 }}>
                Coronation Trustees Limited is registered as Trustees and regulated by the Securities and Exchange Commission, Nigeria.
              </Typography>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-4 xl:gap-12">
            {sections.map((section) => (
              <div key={section.title} className="min-w-0">
                <Typography as="h3" fontWeight={500} style={{ color: Colors.primary.gray[400], textTransform: "uppercase", fontSize: "1.05rem", letterSpacing: "0.02em" }}>
                  {section.title}
                </Typography>
                <ul className="mt-5 space-y-4">
                  {section.links.map((link) => (
                    <li key={link.label} className="border-b border-white/30 pb-3">
                      {link.external ? (
                        <a href={link.href} target="_blank" rel="noreferrer" aria-label={link.label} className="block text-white transition-colors duration-200 hover:text-white/70">
                          <Typography as="p" fontWeight={400} style={{ color: Colors.primary.base.white, fontSize: "0.9rem", lineHeight: 1.45 }}>
                            {link.label}
                          </Typography>
                        </a>
                      ) : (
                        <Link href={link.href} aria-label={link.label} className="block text-white transition-colors duration-200 hover:text-white/70">
                          <Typography as="p" fontWeight={400} style={{ color: Colors.primary.base.white, fontSize: "0.9rem", lineHeight: 1.45 }}>
                            {link.label}
                          </Typography>
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-white/15 pt-8">
          <Typography as="p" style={{ color: Colors.primary.gray[500] }}>
            @ {currentYear} Coronation. All rights reserved.
          </Typography>
          <a href="https://www.coronation.ng/privacy-and-cookie-policy/" target="_blank" rel="noreferrer" className="transition-colors duration-200 hover:opacity-80">
            <Typography as="p" className="underline" style={{ color: Colors.primary.base.white }}>
              Privacy Policy
            </Typography>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
