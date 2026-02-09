import { Loader } from "@/ui/Loader";

export default function GlobalLoading() {
  return (
    <div className="min-h-[81vh] w-full bg-transparent">
      <div className="mx-auto flex min-h-[81vh] max-w-4xl items-center justify-center px-4 py-12">
        <Loader />
      </div>
    </div>
  );
}