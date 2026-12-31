import { useCallback, useState } from 'react';

type ProductBrandPrefill = {
  brandName?: string | null;
  productName?: string | null;
};

export function useProductBrand(prefill: ProductBrandPrefill | null) {
  const [brandName, setBrandName] = useState(prefill?.brandName ?? '');
  const [productName, setProductName] = useState(prefill?.productName ?? '');

  const reset = useCallback(() => {
    setBrandName('');
    setProductName('');
  }, []);

  const prefillFrom = useCallback(
    (source: {
      brand_name: string | null | undefined;
      product_name: string | null | undefined;
    }) => {
      setBrandName(source.brand_name ?? '');
      setProductName(source.product_name ?? '');
    },
    [],
  );

  return { brandName, setBrandName, productName, setProductName, reset, prefillFrom };
}
