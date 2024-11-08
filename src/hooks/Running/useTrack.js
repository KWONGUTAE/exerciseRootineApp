import { useCallback, useEffect, useRef, useState } from 'react';
import { getRunningTrack } from '../../api/running';

const useTrack = (uid) => {
  const [dataTrack, setDataTrack] = useState([]);
  const [refetchingTrack, setRefetchingTrack] = useState(false);

  const isLoadingRef = useRef(null);
  const lastRef = useRef(null);

  const fetchNextPageTrack = useCallback(async () => {
    if (!isLoadingRef.current) {
      isLoadingRef.current = true;
      const { list, last } = await getRunningTrack({
        after: lastRef.current,
        uid,
      });
      if (list.length > 0) {
        setDataTrack((prev) => (lastRef.current ? [...prev, ...list] : list));
        lastRef.current = last;
      }
      isLoadingRef.current = false;
    }
  }, [uid]);

  const refetchTrack = async () => {
    setRefetchingTrack(true);
    lastRef.current = null;
    await fetchNextPageTrack();
    setRefetchingTrack(false);
  };

  useEffect(() => {
    fetchNextPageTrack();
  }, [fetchNextPageTrack]);

  const deleteTrack = ({ id }) => {
    setDataTrack((prev) => prev.filter((item) => item.id !== id));
  };

  const updateTrack = (post) => {
    setDataTrack((prev) =>
      prev.map((item) => (item.id === post.id ? post : item))
    );
  };

  return {
    dataTrack,
    fetchNextPageTrack,
    refetchTrack,
    refetchingTrack,
    deleteTrack,
    updateTrack,
  };
};

export default useTrack;
