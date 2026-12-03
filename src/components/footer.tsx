import Image from "next/image";
import Link from "next/link";

import XIcon from '@/components/icons/x-icon';
import MagnifierIcon from '@/components/icons/magnifier-icon';

export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-[#e8ecf1]">
      <div className="container px-5 md:px-0 py-6 flex justify-between">
        <div className="flex flex-col flex-start max-w-sm gap-2">
          <div className="flex items-center gap-1.5">
            <Link href="/">
              <Image
                alt="Spentify"
                width={193}
                height={34}
                decoding="async"
                className={'w-auto h-[36px]'}
                src="/logo.png"
              />
            </Link>
            <span className='font-base text-lg font-medium'>Spentify</span>
          </div>
          <p className="text-sm">
            A simple, clean expense tracker to manage spending, budgets, and savings.
          </p>

          <div className="flex gap-3 py-2">
            <Link href="https://x.com/spentify__app" target="_blank" aria-label="Spentify on X">
              <XIcon className="w-4 h-4" />
            </Link>
            <Link href="https://www.instagram.com/spentify.app/" target="_blank" aria-label="Spentify on Instagram">
              <MagnifierIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1 text-sm text-gray-600">
            <Link href="/tips" className="hover:text-gray-950">
              Money Tips
            </Link>
            <Link href="/blog" className="hover:text-gray-950">Blog</Link>
            <Link href="/calculators/50-30-20" className="hover:text-gray-950">Budget Calculator</Link>
            <Link href="/help" className="hover:text-gray-950">
              Help Center
            </Link>
            <Link href="/privacy-policy" className="hover:text-gray-950">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-gray-950">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>

      <div className="container px-5 md:px-0 py-5 border-t border-[#e8ecf1]">
        <p className="text-sm text-gray-500">© 2026 Spentify . All rights reserved.</p>
      </div>
    </footer>
  );
}
