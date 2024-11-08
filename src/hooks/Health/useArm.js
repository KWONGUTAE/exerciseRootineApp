import { useCallback, useEffect, useRef, useState } from 'react';
import { getHealthArm } from '../../api/health';

const useArm = (uid, furniture) => {
  const [dataArm, setDataArm] = useState([]);
  const [refetchingArm, setRefetchingArm] = useState(false);

  const isLoadingRef = useRef(null);
  const lastRef = useRef(null);

  const fetchNextPageArm = useCallback(async () => {
    if (!isLoadingRef.current) {
      isLoadingRef.current = true;
      const { list, last } = await getHealthArm({
        after: lastRef.current,
        uid,
        furniture,
      });
      if (list.length > 0) {
        setDataArm((prev) => (lastRef.current ? [...prev, ...list] : list));
        lastRef.current = last;
      }
      isLoadingRef.current = false;
    }
  }, [uid, furniture]);

  const refetchArm = async () => {
    setRefetchingArm(true);
    lastRef.current = null;
    await fetchNextPageArm();
    setRefetchingArm(false);
  };

  useEffect(() => {
    fetchNextPageArm();
  }, [fetchNextPageArm]);

  const deleteArm = ({ id }) => {
    setDataArm((prev) => prev.filter((item) => item.id !== id));
  };

  const updateArm = (post) => {
    setDataArm((prev) =>
      prev.map((item) => (item.id === post.id ? post : item))
    );
  };

  return {
    dataArm,
    fetchNextPageArm,
    refetchArm,
    refetchingArm,
    deleteArm,
    updateArm,
  };
};

export default useArm;
