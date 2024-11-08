import { useCallback, useEffect, useRef, useState } from 'react';
import { getExerciseRootine } from '../api/post';

const useExerciseRootine = (uid) => {
  const [dataExerciseRootine, setDataExerciseRootine] = useState([]);
  const [refetchingExerciseRootine, setRefetchingExerciseRootine] =
    useState(false);

  const isLoadingRef = useRef(null);
  const lastRef = useRef(null);

  const fetchNextPageExerciseRootine = useCallback(async () => {
    if (!isLoadingRef.current) {
      isLoadingRef.current = true;
      const { list, last } = await getExerciseRootine({
        after: lastRef.current,
        uid,
      });
      if (list.length > 0) {
        setDataExerciseRootine((prev) =>
          lastRef.current ? [...prev, ...list] : list
        );
        lastRef.current = last;
      }
      isLoadingRef.current = false;
    }
  }, [uid]);

  const refetchExerciseRootine = async () => {
    setRefetchingExerciseRootine(true);
    lastRef.current = null;
    await fetchNextPageExerciseRootine();
    setRefetchingExerciseRootine(false);
  };

  useEffect(() => {
    fetchNextPageExerciseRootine();
  }, [fetchNextPageExerciseRootine]);

  const deleteExerciseRootine = ({ id }) => {
    setDataExerciseRootine((prev) => prev.filter((item) => item.id !== id));
  };

  const updateExerciseRootine = (post) => {
    setDataExerciseRootine((prev) =>
      prev.map((item) => (item.id === post.id ? post : item))
    );
  };

  return {
    dataExerciseRootine,
    fetchNextPageExerciseRootine,
    refetchExerciseRootine,
    refetchingExerciseRootine,
    deleteExerciseRootine,
    updateExerciseRootine,
  };
};

export default useExerciseRootine;
