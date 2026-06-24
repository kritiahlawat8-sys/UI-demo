import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="bg-black text-white w-full py-24 select-none min-h-[70vh] flex flex-col items-center justify-center text-center">
      <div className="max-w-[600px] px-6 flex flex-col items-center gap-8">
        
        <span className="mono-num text-[18px]">404 // ERROR</span>

        <h1 className="font-display text-[48px] md:text-[64px] font-bold text-white uppercase tracking-tight leading-tight">
          CASE NOT FOUND.
        </h1>

        <p className="font-sans text-[14px] text-text-muted max-w-[420px] leading-relaxed">
          The registry page you are searching for does not exist or has been archived. Check your query parameters and try again.
        </p>

        <div>
          <Link href="/" className="btn-pill-cta">
            RETURN TO DIRECTORY
          </Link>
        </div>

      </div>
    </div>
  );
}
