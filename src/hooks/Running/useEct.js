import { useCallback, useEffect, useRef, useState } from 'react';
import { getRunningEct } from '../../api/running';

const useEct = (uid) => {
  const [dataEct, setDataEct] = useState([]);
  const [refetchingEct, setRefetchingEct] = useState(false);

  const isLoadingRef = useRef(null);
  const lastRef = useRef(null);

  const fetchNextPageEct = useCallback(async () => {
    if (!isLoadingRef.current) {
      isLoadingRef.current = true;
      const { list, last } = await getRunningEct({
        after: lastRef.current,
        uid,
      });
      if (list.length > 0) {
        setDataEct((prev) => (lastRef.current ? [...prev, ...list] : list));
        lastRef.current = last;
      }
      isLoadingRef.current = false;
    }
  }, [uid]);

  const refetchEct = async () => {
    setRefetchingEct(true);
    lastRef.current = null;
    await fetchNextPageEct();
    setRefetchingEct(false);
  };

  useEffect(() => {
    fetchNextPageEct();
  }, [fetchNextPageEct]);

  const deleteEct = ({ id }) => {
    setDataEct((prev) => prev.filter((item) => item.id !== id));
  };

  const updateEct = (post) => {
    setDataEct((prev) =>
      prev.map((item) => (item.id === post.id ? post : item))
    );
  };

  return {
    dataEct,
    fetchNextPageEct,
    refetchEct,
    refetchingEct,
    deleteEct,
    updateEct,
  };
};

export default useEct;
