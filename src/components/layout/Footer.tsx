import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import Logo from '@/components/Logo';
import DonateButton from '@/components/DonateButton';

const Footer = () => {
  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/share/16NWPcbza3/' },
    { name: 'WhatsApp', icon: FaWhatsapp, href: 'https://wa.me/+919690623422' },
    { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/unnmayfoundation?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==' },
  ];

  const quickLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Our Work', href: '/our-work' },
    { name: 'Kha Chan Humra GM', href: '/kha-chan-humra-gm' },
    { name: 'Chess to Capital', href: '/chess-to-capital' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                <img src="/images/logo/logo.jpg" alt="Unnmay Foundation" className="w-10 h-10 object-contain" />
              </div>
              <span className="text-lg font-bold leading-tight">Unnmay Foundation</span>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Chess education and financial literacy for children across Uttarakhand.
              25,000+ students reached since 2013.
            </p>
            <div className="space-y-1 pt-2">
              <div className="text-xs font-semibold text-primary-foreground/60 uppercase tracking-wider">Registered as</div>
              <div className="flex flex-wrap gap-2 mt-1">
                {['12A', '80G', 'CSR-1'].map(tag => (
                  <span key={tag} className="text-xs font-semibold px-2 py-0.5 rounded bg-primary-foreground/15 text-primary-foreground/85">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-base font-semibold">Pages</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/75 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-base font-semibold">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm">
                <Mail size={15} className="text-primary-foreground/70 flex-shrink-0" />
                <a href="mailto:ngounnmay@gmail.com" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  ngounnmay@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Phone size={15} className="text-primary-foreground/70 flex-shrink-0" />
                <span className="text-primary-foreground/80">+91 96906 23422</span>
              </div>
              <div className="flex items-start space-x-2 text-sm">
                <MapPin size={15} className="text-primary-foreground/70 mt-0.5 flex-shrink-0" />
                <span className="text-primary-foreground/80 leading-relaxed">
                  Haldwani, Uttarakhand 263139
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-base font-semibold">Support the Mission</h3>
            <p className="text-sm text-primary-foreground/75 leading-relaxed">
              Rs.197 covers one child's complete chess and financial literacy programme. Donations are 80G deductible. CSR contributions qualify under Schedule VII.
            </p>
            <DonateButton
              className="inline-block text-sm font-semibold px-4 py-2 rounded-lg bg-primary-foreground/20 hover:bg-primary-foreground/30 transition-colors"
              presetAmount={197}
            >
              Sponsor a Child
            </DonateButton>
            <div className="flex space-x-3 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-primary-foreground/20 rounded-lg flex items-center justify-center hover:bg-primary-foreground/30 transition-colors"
                  aria-label={social.name}
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-primary-foreground/60 text-xs">
            &copy; {new Date().getFullYear()} Unnmay Foundation. All rights reserved.
          </p>
          <p className="text-primary-foreground/50 text-xs">
            Chess Education · Financial Literacy · SDG 4 · SDG 5 · Haldwani, Uttarakhand
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
