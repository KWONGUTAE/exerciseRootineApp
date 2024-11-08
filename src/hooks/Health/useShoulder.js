import { useCallback, useEffect, useRef, useState } from 'react';
import { getHealthShoulder } from '../../api/health';

const useShoulder = (uid, furniture) => {
  const [dataShoulder, setDataShoulder] = useState([]);
  const [refetchingShoulder, setRefetchingShoulder] = useState(false);

  const isLoadingRef = useRef(null);
  const lastRef = useRef(null);

  const fetchNextPageShoulder = useCallback(async () => {
    if (!isLoadingRef.current) {
      isLoadingRef.current = true;
      const { list, last } = await getHealthShoulder({
        after: lastRef.current,
        uid,
        furniture,
      });
      if (list.length > 0) {
        setDataShoulder((prev) =>
          lastRef.current ? [...prev, ...list] : list
        );
        lastRef.current = last;
      }
      isLoadingRef.current = false;
    }
  }, [uid, furniture]);

  const refetchShoulder = async () => {
    setRefetchingShoulder(true);
    lastRef.current = null;
    await fetchNextPageShoulder();
    setRefetchingShoulder(false);
  };

  useEffect(() => {
    fetchNextPageShoulder();
  }, [fetchNextPageShoulder]);

  const deleteShoulder = ({ id }) => {
    setDataShoulder((prev) => prev.filter((item) => item.id !== id));
  };

  const updateShoulder = (post) => {
    setDataShoulder((prev) =>
      prev.map((item) => (item.id === post.id ? post : item))
    );
  };

  return {
    dataShoulder,
    fetchNextPageShoulder,
    refetchShoulder,
    refetchingShoulder,
    deleteShoulder,
    updateShoulder,
  };
};

export default useShoulder;
