import type { SyntheticEvent } from "react";
import { IMAGES } from "../constants/images";

export const getImage = (imageUrl: string | null) =>
  imageUrl ? import.meta.env.VITE_API_URL + imageUrl : IMAGES.noImage;

export const getImageError = (e: SyntheticEvent<HTMLImageElement>) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = IMAGES.noImage;
};
