"use client"

export function Loader() {
  return (
    <div className="relative h-10 w-10">
      {[...Array(8)].map((_, i) => (
        <span
          key={i}
          className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full"
          style={{
            backgroundColor: "var(--header-background)",
            transform: `
              rotate(${i * 45}deg)
              translate(16px)
            `,
            animation: "fade 1s linear infinite",
            animationDelay: `${i * 0.12}s`,
          }}
        />
      ))}

      <style jsx>{`
        @keyframes fade {
          0%,
          100% {
            opacity: 0.2;
          }
          50% {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}