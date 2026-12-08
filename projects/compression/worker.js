import { decode, encode } from 'https://esm.sh/@jsquash/jpeg';

self.onmessage = async (event) => {
  const { pixels, params } = event.data;
  const buffer = await encode(pixels, params);
  self.postMessage({ buffer }, [buffer]); // [buffer] hands it over without copying
};