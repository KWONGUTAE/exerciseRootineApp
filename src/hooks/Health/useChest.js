import { useCallback, useEffect, useRef, useState } from 'react';
import { getHealthChest } from '../../api/health';

const useChest = (uid, furniture) => {
  const [dataChest, setDataChest] = useState([]);
  const [refetchingChest, setRefetchingChest] = useState(false);

  const isLoadingRef = useRef(null);
  const lastRef = useRef(null);

  const fetchNextPageChest = useCallback(async () => {
    if (!isLoadingRef.current) {
      isLoadingRef.current = true;
      const { list, last } = await getHealthChest({
        after: lastRef.current,
        uid,
        furniture,
      });
      if (list.length > 0) {
        setDataChest((prev) => (lastRef.current ? [...prev, ...list] : list));
        lastRef.current = last;
      }
      isLoadingRef.current = false;
    }
  }, [uid, furniture]);

  const refetchChest = async () => {
    setRefetchingChest(true);
    lastRef.current = null;
    await fetchNextPageChest();
    setRefetchingChest(false);
  };

  useEffect(() => {
    fetchNextPageChest();
  }, [fetchNextPageChest]);

  const deleteChest = ({ id }) => {
    setDataChest((prev) => prev.filter((item) => item.id !== id));
  };

  const updateChest = (post) => {
    setDataChest((prev) =>
      prev.map((item) => (item.id === post.id ? post : item))
    );
  };

  return {
    dataChest,
    fetchNextPageChest,
    refetchChest,
    refetchingChest,
    deleteChest,
    updateChest,
  };
};

export default useChest;
