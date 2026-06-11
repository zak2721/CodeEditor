// @ts-nocheck
export default function AIChatBubble({ message }) {
  return (
    <div className="border-l-4 border-primary bg-primary-soft/60 rounded-r-lg p-3 my-2">
      <div className="flex items-center gap-1.5 mb-1">
        <span className="text-primary">✦</span>
        <span className="text-xs font-semibold text-primary">InnovatED AI</span>
      </div>
      <p className="text-sm whitespace-pre-wrap leading-relaxed">{message}</p>
    </div>
  );
}
