export const LoadingResults = ({ text }: { text: string }) => {
  return (
    <div className="flex flex-col w-full gap-3">
      <h1 className="text-3xl font-mono font-bold text-title"> Progress </h1>
      <p className="animate-pulse font-mono font-bold text-fg">{text}</p>
    </div>
  );
};
