export default function ScrollIndicator() {
  return (
    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center">
      <div className="w-[1px] h-12 bg-white/50 relative overflow-hidden">
        <div className="w-full h-1 bg-white rounded-full animate-scroll-indicator" />
      </div>
    </div>
  );
}
