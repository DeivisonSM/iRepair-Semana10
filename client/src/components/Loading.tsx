interface LoadingProps {
  message?: string;
}

export function Loading({message = "Carregando..."}: LoadingProps) {
  return (
    <div className="p-12 flex justify-center items-center">
      <span className="text-sky-900 font-semibold animate-pulse">
        {message}
      </span>
    </div>
  );
}