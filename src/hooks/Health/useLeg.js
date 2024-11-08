import { useCallback, useEffect, useRef, useState } from 'react';
import { getHealthLeg } from '../../api/health';

const useLeg = (uid, furniture) => {
  const [dataLeg, setDataLeg] = useState([]);
  const [refetchingLeg, setRefetchingLeg] = useState(false);

  const isLoadingRef = useRef(null);
  const lastRef = useRef(null);

  const fetchNextPageLeg = useCallback(async () => {
    if (!isLoadingRef.current) {
      isLoadingRef.current = true;
      const { list, last } = await getHealthLeg({
        after: lastRef.current,
        uid,
        furniture,
      });
      if (list.length > 0) {
        setDataLeg((prev) => (lastRef.current ? [...prev, ...list] : list));
        lastRef.current = last;
      }
      isLoadingRef.current = false;
    }
  }, [uid, furniture]);

  const refetchLeg = async () => {
    setRefetchingLeg(true);
    lastRef.current = null;
    await fetchNextPageLeg();
    setRefetchingLeg(false);
  };

  useEffect(() => {
    fetchNextPageLeg();
  }, [fetchNextPageLeg]);

  const deleteLeg = ({ id }) => {
    setDataLeg((prev) => prev.filter((item) => item.id !== id));
  };

  const updateLeg = (post) => {
    setDataLeg((prev) =>
      prev.map((item) => (item.id === post.id ? post : item))
    );
  };

  return {
    dataLeg,
    fetchNextPageLeg,
    refetchLeg,
    refetchingLeg,
    deleteLeg,
    updateLeg,
  };
};

export default useLeg;
