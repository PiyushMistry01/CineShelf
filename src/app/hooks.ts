import { useDispatch, useSelector } from "react-redux";
import type { RootState,AppDispatch } from "./store";

export const UseAppDispatch = useDispatch.withTypes<AppDispatch>();
export const UseAppSelector = useSelector.withTypes<RootState>();

//UseAppDispatch aur UseAppSelector bhi basically wahi type inference aur type safety provide karte hain—bas ek level upar, direct aapke React components ke andar.