import { useCallback, useEffect, useRef, useState } from 'react';
import { getSelectDetailedExercise } from '../api/post';

const useNumberAndWeight = (uid) => {
  const [dataNumberAndWeight, setDataNumberAndWeight] = useState([]);
  const [refetchingNumberAndWeight, setRefetchingNumberAndWeight] =
    useState(false);

  const isLoadingRef = useRef(null);
  const lastRef = useRef(null);

  const fetchNextPageNumberAndWeight = useCallback(async () => {
    if (!isLoadingRef.current) {
      isLoadingRef.current = true;
      const { list, last } = await getSelectDetailedExercise({
        after: lastRef.current,
        uid,
      });
      if (list.length > 0) {
        setDataNumberAndWeight((prev) =>
          lastRef.current ? [...prev, ...list] : list
        );
        lastRef.current = last;
      }
      isLoadingRef.current = false;
    }
  }, [uid]);

  const refetchNumberAndWeight = async () => {
    setRefetchingNumberAndWeight(true);
    lastRef.current = null;
    await fetchNextPageNumberAndWeight();
    setRefetchingNumberAndWeight(false);
  };

  useEffect(() => {
    fetchNextPageNumberAndWeight();
  }, [fetchNextPageNumberAndWeight]);

  const deleteNumberAndWeight = ({ id }) => {
    setDataNumberAndWeight((prev) => prev.filter((item) => item.id !== id));
  };

  const updateNumberAndWeight = (post) => {
    setDataNumberAndWeight((prev) =>
      prev.map((item) => (item.id === post.id ? post : item))
    );
  };

  return {
    dataNumberAndWeight,
    fetchNextPageNumberAndWeight,
    refetchNumberAndWeight,
    refetchingNumberAndWeight,
    deleteNumberAndWeight,
    updateNumberAndWeight,
  };
};

export default useNumberAndWeight;
