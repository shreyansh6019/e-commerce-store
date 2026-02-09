import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { updateGrid } from "@/store/productsSlice/productsSlice";
import { Grid3x3, LayoutGrid } from "lucide-react";


export const GridLayoutIcons = () => {
    const grid = useAppSelector((state) => state.products.grid);
    const dispatch = useAppDispatch();

    return (
        <div className="hidden gap-1 md:flex">
            <button onClick={() => dispatch(updateGrid(3))} className="cursor-pointer">
                <Grid3x3 
                    className={`h-7 w-7 ${
                        grid === 3 ? "fill-[var(--text-color-hover)] text-[var(--background)]" : "text-[var(--text-color)]"
                    }`}
                />

            </button>

            <button onClick={() => dispatch(updateGrid(2))} className="cursor-pointer">
                <LayoutGrid 
                    className={`h-6 w-6 ${
                        grid === 2 ? "fill-[var(--text-color-hover)] text-[var(--text-color)]" : "text-[var(--text-color-hover)]"
                    }`}
                />
            </button>
        </div>
    )
}
