export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] gap-6 text-center px-4 pt-32">
      <h1 className="text-5xl font-bold tracking-tighter sm:text-7xl text-brand-primary">
        Victory Mindset
      </h1>
      <p className="text-xl text-text-muted max-w-2xl">
         Design System Initialized. Global Theme Active. <br/>
         Header Component Coming Soon.
      </p>
      
      {/* Spacer to test scrolling later */}
      <div className="h-[200vh]"></div>
    </div>
  );
}
