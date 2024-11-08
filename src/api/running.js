import {
  collection,
  getFirestore,
  doc,
  setDoc,
  query,
  getDocs,
  orderBy,
  limit,
  startAfter,
  where,
  deleteDoc,
} from 'firebase/firestore';

const getOptionForRunningTrack = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'RunningTrack');

  if (uid) {
    return after
      ? query(
          collectionRef,
          where('user.uid', '==', uid),
          orderBy('createdTs', 'desc'),
          startAfter(after),
          limit(10)
        )
      : query(
          collectionRef,
          where('user.uid', '==', uid),
          orderBy('createdTs', 'desc'),
          limit(10)
        );
  } else {
    return after
      ? query(
          collectionRef,
          orderBy('createdTs', 'desc'),
          startAfter(after),
          limit(10)
        )
      : query(collectionRef, orderBy('createdTs', 'desc'), limit(10));
  }
};
const getOptionForRunningMachine = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'RunningMachine');

  if (uid) {
    return after
      ? query(
          collectionRef,
          where('user.uid', '==', uid),
          orderBy('createdTs', 'desc'),
          startAfter(after),
          limit(10)
        )
      : query(
          collectionRef,
          where('user.uid', '==', uid),
          orderBy('createdTs', 'desc'),
          limit(10)
        );
  } else {
    return after
      ? query(
          collectionRef,
          orderBy('createdTs', 'desc'),
          startAfter(after),
          limit(10)
        )
      : query(collectionRef, orderBy('createdTs', 'desc'), limit(10));
  }
};
const getOptionForRunningRiversideOrBeach = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'RunningRiversideOrBeach');

  if (uid) {
    return after
      ? query(
          collectionRef,
          where('user.uid', '==', uid),
          orderBy('createdTs', 'desc'),
          startAfter(after),
          limit(10)
        )
      : query(
          collectionRef,
          where('user.uid', '==', uid),
          orderBy('createdTs', 'desc'),
          limit(10)
        );
  } else {
    return after
      ? query(
          collectionRef,
          orderBy('createdTs', 'desc'),
          startAfter(after),
          limit(10)
        )
      : query(collectionRef, orderBy('createdTs', 'desc'), limit(10));
  }
};
const getOptionForRunningEct = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'RunningEct');

  if (uid) {
    return after
      ? query(
          collectionRef,
          where('user.uid', '==', uid),
          orderBy('createdTs', 'desc'),
          startAfter(after),
          limit(10)
        )
      : query(
          collectionRef,
          where('user.uid', '==', uid),
          orderBy('createdTs', 'desc'),
          limit(10)
        );
  } else {
    return after
      ? query(
          collectionRef,
          orderBy('createdTs', 'desc'),
          startAfter(after),
          limit(10)
        )
      : query(collectionRef, orderBy('createdTs', 'desc'), limit(10));
  }
};

export const getRunningTrack = async ({ after, uid }) => {
  const option = getOptionForRunningTrack({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getRunningMachine = async ({ after, uid }) => {
  const option = getOptionForRunningMachine({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getRunningRiversideOrBeach = async ({ after, uid }) => {
  const option = getOptionForRunningRiversideOrBeach({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getRunningEct = async ({ after, uid }) => {
  const option = getOptionForRunningEct({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};

export const deleteRunningTrack = async (id) => {
  await deleteDoc(doc(getFirestore(), `RunningTrack/${id}`));
};
export const deleteRunningMachine = async (id) => {
  await deleteDoc(doc(getFirestore(), `RunningMachine/${id}`));
};
export const deleteRunningRiversideOrBeach = async (id) => {
  await deleteDoc(doc(getFirestore(), `RunningRiversideOrBeach/${id}`));
};
export const deleteRunningEct = async (id) => {
  await deleteDoc(doc(getFirestore(), `RunningEct/${id}`));
};

export const updateRunningTrack = async (RunningTrack) => {
  try {
    await setDoc(
      doc(getFirestore(), `RunningTrack/${RunningTrack.id}`),
      RunningTrack
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateRunningTrack error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateRunningMachine = async (RunningMachine) => {
  try {
    await setDoc(
      doc(getFirestore(), `RunningMachine/${RunningMachine.id}`),
      RunningMachine
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateRunningMachine error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateRunningRiversideOrBeach = async (
  RunningRiversideOrBeach
) => {
  try {
    await setDoc(
      doc(
        getFirestore(),
        `RunningRiversideOrBeach/${RunningRiversideOrBeach.id}`
      ),
      RunningRiversideOrBeach
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateRunningRiversideOrBeach error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateRunningEct = async (RunningEct) => {
  try {
    await setDoc(
      doc(getFirestore(), `RunningEct/${RunningEct.id}`),
      RunningEct
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateRunningEct error: ', e);
    throw new Error('글 수정 실패');
  }
};

export const createRunningTrack = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'RunningTrack');
    const documentRef = doc(collectionRef);
    const id = documentRef.id;
    await setDoc(documentRef, {
      id,
      ExercisePhoto,
      ExerciseTitle,
      ExerciseExplanation,
      TypeOfEquipment,
      user: { uid, displayName, photoURL },
      createdTs: Date.now(),
    });
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('createRunningTrack error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createRunningMachine = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'RunningMachine');
    const documentRef = doc(collectionRef);
    const id = documentRef.id;
    await setDoc(documentRef, {
      id,
      ExercisePhoto,
      ExerciseTitle,
      ExerciseExplanation,
      TypeOfEquipment,
      user: { uid, displayName, photoURL },
      createdTs: Date.now(),
    });
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('createRunningMachine error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createRunningRiversideOrBeach = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'RunningRiversideOrBeach');
    const documentRef = doc(collectionRef);
    const id = documentRef.id;
    await setDoc(documentRef, {
      id,
      ExercisePhoto,
      ExerciseTitle,
      ExerciseExplanation,
      TypeOfEquipment,
      user: { uid, displayName, photoURL },
      createdTs: Date.now(),
    });
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('createRunningRiversideOrBeach error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createRunningEct = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'RunningEct');
    const documentRef = doc(collectionRef);
    const id = documentRef.id;
    await setDoc(documentRef, {
      id,
      ExercisePhoto,
      ExerciseTitle,
      ExerciseExplanation,
      TypeOfEquipment,
      user: { uid, displayName, photoURL },
      createdTs: Date.now(),
    });
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('createRunningEct error: ', e);
    throw new Error('글 작성 실패');
  }
};
