import Link from 'next/link';

export default function Header() {
  return (
    <div className="flex items-center justify-between my-2">
      <Link href={'/'} className="text-xl font-bold text-white">
        Home
      </Link>
      <div className="flex gap-5 justify-center items-center font-normal text-white">
        <Link href={'/performance'}>Performance</Link>
        <Link href={'/reliability'}>Reliability</Link>
        <Link href={'/scale'}>Scale</Link>
      </div>
    </div>
  );
}
