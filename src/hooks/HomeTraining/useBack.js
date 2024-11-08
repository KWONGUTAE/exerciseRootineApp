import { useCallback, useEffect, useRef, useState } from 'react';
import { getHomeTrainingBack } from '../../api/homeTraining';

const useBack = (uid) => {
  const [dataBack, setDataBack] = useState([]);
  const [refetchingBack, setRefetchingBack] = useState(false);

  const isLoadingRef = useRef(null);
  const lastRef = useRef(null);

  const fetchNextPageBack = useCallback(async () => {
    if (!isLoadingRef.current) {
      isLoadingRef.current = true;
      const { list, last } = await getHomeTrainingBack({
        after: lastRef.current,
        uid,
      });
      if (list.length > 0) {
        setDataBack((prev) => (lastRef.current ? [...prev, ...list] : list));
        lastRef.current = last;
      }
      isLoadingRef.current = false;
    }
  }, [uid]);

  const refetchBack = async () => {
    setRefetchingBack(true);
    lastRef.current = null;
    await fetchNextPageBack();
    setRefetchingBack(false);
  };

  useEffect(() => {
    fetchNextPageBack();
  }, [fetchNextPageBack]);

  const deleteBack = ({ id }) => {
    setDataBack((prev) => prev.filter((item) => item.id !== id));
  };

  const updateBack = (post) => {
    setDataBack((prev) =>
      prev.map((item) => (item.id === post.id ? post : item))
    );
  };

  return {
    dataBack,
    fetchNextPageBack,
    refetchBack,
    refetchingBack,
    deleteBack,
    updateBack,
  };
};

export default useBack;
