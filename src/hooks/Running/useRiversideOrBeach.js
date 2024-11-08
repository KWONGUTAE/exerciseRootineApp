import { useCallback, useEffect, useRef, useState } from 'react';
import { getRunningRiversideOrBeach } from '../../api/running';

const useRiversideOrBeach = (uid) => {
  const [dataRiversideOrBeach, setDataRiversideOrBeach] = useState([]);
  const [refetchingRiversideOrBeach, setRefetchingRiversideOrBeach] =
    useState(false);

  const isLoadingRef = useRef(null);
  const lastRef = useRef(null);

  const fetchNextPageRiversideOrBeach = useCallback(async () => {
    if (!isLoadingRef.current) {
      isLoadingRef.current = true;
      const { list, last } = await getRunningRiversideOrBeach({
        after: lastRef.current,
        uid,
      });
      if (list.length > 0) {
        setDataRiversideOrBeach((prev) =>
          lastRef.current ? [...prev, ...list] : list
        );
        lastRef.current = last;
      }
      isLoadingRef.current = false;
    }
  }, [uid]);

  const refetchRiversideOrBeach = async () => {
    setRefetchingRiversideOrBeach(true);
    lastRef.current = null;
    await fetchNextPageRiversideOrBeach();
    setRefetchingRiversideOrBeach(false);
  };

  useEffect(() => {
    fetchNextPageRiversideOrBeach();
  }, [fetchNextPageRiversideOrBeach]);

  const deleteRiversideOrBeach = ({ id }) => {
    setDataRiversideOrBeach((prev) => prev.filter((item) => item.id !== id));
  };

  const updateRiversideOrBeach = (post) => {
    setDataRiversideOrBeach((prev) =>
      prev.map((item) => (item.id === post.id ? post : item))
    );
  };

  return {
    dataRiversideOrBeach,
    fetchNextPageRiversideOrBeach,
    refetchRiversideOrBeach,
    refetchingRiversideOrBeach,
    deleteRiversideOrBeach,
    updateRiversideOrBeach,
  };
};

export default useRiversideOrBeach;
