export function PhoneMockup() {
  return (
    <div className="mx-auto w-full max-w-70 border-2 border-primary bg-primary p-2">
      <div className="relative aspect-video overflow-hidden bg-black">
        
        <iframe
          className="w-full h-full"
          src="https://www.youtube-nocookie.com/embed/bxJb3GG9o-s"
          title="e-Nirikshan Mobile App Demo"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          frameBorder={"0"}
        />

      </div>
    </div>
  )
}

export function BrowserMockup() {
  return (
    <div className="overflow-hidden border-2 border-primary bg-card">
      
      <div className="flex h-10 items-center gap-2 border-b-2 border-primary bg-secondary px-4">
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
          review / evidence trail
        </span>
      </div>

      <div className="aspect-video bg-primary p-1">
        
        <iframe
          className="w-full h-full"
          src="https://www.youtube-nocookie.com/embed/tZ58kRM_q00"
          title="e-Nirikshan Web Platform Demo"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          frameBorder={"0"}
        />

      </div>
    </div>
  )
}