import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="relative z-20 border-b border-[#e8ecf1]">
      <div className="container px-5 md:px-0 py-4 flex items-center justify-between">
        <div className="flex justify-center items-center gap-1.5">
          <Link href="/">
            <Image
              alt="Spentify"
              width={193}
              height={34}
              loading='eager'
              fetchPriority="high"
              decoding="async"
              className={'w-auto h-[36px]'}
              src="/logo.png"
            />
          </Link>
          <span className='font-base text-lg font-medium'>Spentify</span>
        </div>
        <nav aria-label="Main navigation" className="flex items-center gap-3 sm:gap-5 text-sm font-medium text-gray-600">
          <Link href="/tips" className="transition-colors hover:text-gray-950">
            Money Tips
          </Link>
          <Link href="/help" className="transition-colors hover:text-gray-950">
            Help Center
          </Link>
        </nav>
      </div>
    </header>
  );
}
