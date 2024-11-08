import { useCallback, useEffect, useRef, useState } from 'react';
import { getHealthCore } from '../../api/health';

const useCore = (uid, furniture) => {
  const [dataCore, setDataCore] = useState([]);
  const [refetchingCore, setRefetchingCore] = useState(false);

  const isLoadingRef = useRef(null);
  const lastRef = useRef(null);

  const fetchNextPageCore = useCallback(async () => {
    if (!isLoadingRef.current) {
      isLoadingRef.current = true;
      const { list, last } = await getHealthCore({
        after: lastRef.current,
        uid,
        furniture,
      });
      if (list.length > 0) {
        setDataCore((prev) => (lastRef.current ? [...prev, ...list] : list));
        lastRef.current = last;
      }
      isLoadingRef.current = false;
    }
  }, [uid, furniture]);

  const refetchCore = async () => {
    setRefetchingCore(true);
    lastRef.current = null;
    await fetchNextPageCore();
    setRefetchingCore(false);
  };

  useEffect(() => {
    fetchNextPageCore();
  }, [fetchNextPageCore]);

  const deleteCore = ({ id }) => {
    setDataCore((prev) => prev.filter((item) => item.id !== id));
  };

  const updateCore = (post) => {
    setDataCore((prev) =>
      prev.map((item) => (item.id === post.id ? post : item))
    );
  };

  return {
    dataCore,
    fetchNextPageCore,
    refetchCore,
    refetchingCore,
    deleteCore,
    updateCore,
  };
};

export default useCore;
