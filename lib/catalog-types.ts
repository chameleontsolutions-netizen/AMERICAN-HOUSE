import type { StaticImageData } from 'next/image';

export type CategoryId = 'mattresses' | 'beddings' | 'compare' | 'videos';

export type BeddingSubType = 'comforters' | 'pillows' | 'protectors';

export type SocialPlatform = 'facebook' | 'instagram' | 'tiktok' | 'website';

export interface SocialLinkItem {
  id: SocialPlatform;
  label: string;
  href: string;
}

export interface FilterChip {
  key: string;
  label: string;
}

export interface CategoryMeta {
  id: CategoryId;
  titleAr: string;
  subtitleAr: string;
  image: StaticImageData | string;
  isVideoTile?: boolean;
  filters: FilterChip[];
}

export type LayerVisualKind =
  | 'fabric-top'
  | 'fiber'
  | 'interlining'
  | 'memory-foam'
  | 'pillow-top'
  | 'foam'
  | 'rebond'
  | 'felt'
  | 'springs-bonnell'
  | 'springs-pocket'
  | 'cotton'
  | 'fabric-bottom';

export interface MattressLayerSpec {
  id: string;
  order: number;
  titleAr: string;
  detailAr: string;
  kind: LayerVisualKind;
}

export interface ProductSizeOption {
  label: string;
  dimensions: string;
  price?: number;
}

export interface ProductColorOption {
  id: string;
  nameAr: string;
  hex: string;
}

export interface ProductItem {
  id: string;
  category: 'mattresses' | 'beddings';
  brandLine?: 'american-house' | 'white-bear';
  brandLabelAr?: string;
  beddingSubType?: BeddingSubType;
  nameAr: string;
  englishCode: string;
  taglineAr: string;
  filterTags: string[];
  image: StaticImageData | string;
  imageFit?: 'cover' | 'contain';
  explodedDiagramImage?: StaticImageData | string;
  gallery?: Array<StaticImageData | string>;
  officialUrl: string;
  // Mattress showcase fields
  heightCm?: number;
  firmnessAr?: string;
  coreTypeAr?: string;
  summerFaceAr?: string;
  winterFaceAr?: string;
  bestForAr?: string;
  warrantyYears?: number;
  layersCount?: number;
  explodedLayers?: MattressLayerSpec[];
  availableWidthsAr?: string[];
  // Bedding fields
  microBadgeAr?: string;
  bundleRibbonAr?: string;
  loftOrPositionAr?: string;
  seasonAr?: string;
  pieceCountAr?: string;
  sizes: ProductSizeOption[];
  colors?: ProductColorOption[];
  specsAr: string[];
}
