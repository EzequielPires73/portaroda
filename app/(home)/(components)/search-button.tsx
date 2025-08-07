// components/SearchButton.tsx
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

export function SearchButton() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="flex items-center gap-2 rounded-full border-2 bg-white text-gray-700 shadow-md transition hover:shadow-lg border-transparent bg-gradient-to-r from-red-500 to-orange-400 p-[2px]">
          <div className="w-full flex items-center justify-between gap-2 rounded-full bg-white px-4 pr-2 py-2">
            <div className="flex gap-2 items-center">
              <Search className="w-5 h-5 text-red-500" />
              <span className="font-medium">O que você procura?</span>
            </div>
            <div className="h-10 flex items-center justify-center px-6 bg-gradient-to-r from-red-500 to-orange-400 text-white rounded-full font-semibold">Buscar</div>
          </div>
        </button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>O que você procura?</DialogTitle>
        </DialogHeader>
        <div className="mt-4">
          <input
            type="text"
            placeholder="Digite sua busca..."
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
