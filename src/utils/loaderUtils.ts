import { useLoaderStore } from '../store/useLoaderStore';

export const setGlobalLoading = (loading: boolean) => {
  const { setLoading } = useLoaderStore.getState();
  setLoading(loading);
};