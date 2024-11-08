import { useCallback, useEffect, useRef, useState } from 'react';
import { getRunningMachine } from '../../api/running';

const useMachine = (uid) => {
  const [dataMachine, setDataMachine] = useState([]);
  const [refetchingMachine, setRefetchingMachine] = useState(false);

  const isLoadingRef = useRef(null);
  const lastRef = useRef(null);

  const fetchNextPageMachine = useCallback(async () => {
    if (!isLoadingRef.current) {
      isLoadingRef.current = true;
      const { list, last } = await getRunningMachine({
        after: lastRef.current,
        uid,
      });
      if (list.length > 0) {
        setDataMachine((prev) => (lastRef.current ? [...prev, ...list] : list));
        lastRef.current = last;
      }
      isLoadingRef.current = false;
    }
  }, [uid]);

  const refetchMachine = async () => {
    setRefetchingMachine(true);
    lastRef.current = null;
    await fetchNextPageMachine();
    setRefetchingMachine(false);
  };

  useEffect(() => {
    fetchNextPageMachine();
  }, [fetchNextPageMachine]);

  const deleteMachine = ({ id }) => {
    setDataMachine((prev) => prev.filter((item) => item.id !== id));
  };

  const updateMachine = (post) => {
    setDataMachine((prev) =>
      prev.map((item) => (item.id === post.id ? post : item))
    );
  };

  return {
    dataMachine,
    fetchNextPageMachine,
    refetchMachine,
    refetchingMachine,
    deleteMachine,
    updateMachine,
  };
};

export default useMachine;
