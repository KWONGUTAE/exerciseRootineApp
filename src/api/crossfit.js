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

const getOptionForCrossfitChest = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'CrossfitChest');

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
const getOptionForCrossfitBack = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'CrossfitBack');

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
const getOptionForCrossfitShoulder = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'CrossfitShoulder');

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
const getOptionForCrossfitArm = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'CrossfitArm');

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
const getOptionForCrossfitLeg = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'CrossfitLeg');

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
const getOptionForCrossfitCore = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'CrossfitCore');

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

export const getCrossfitChest = async ({ after, uid }) => {
  const option = getOptionForCrossfitChest({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getCrossfitBack = async ({ after, uid }) => {
  const option = getOptionForCrossfitBack({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getCrossfitShoulder = async ({ after, uid }) => {
  const option = getOptionForCrossfitShoulder({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getCrossfitArm = async ({ after, uid }) => {
  const option = getOptionForCrossfitArm({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getCrossfitLeg = async ({ after, uid }) => {
  const option = getOptionForCrossfitLeg({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getCrossfitCore = async ({ after, uid }) => {
  const option = getOptionForCrossfitCore({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};

export const deleteCrossfitChest = async (id) => {
  await deleteDoc(doc(getFirestore(), `CrossfitChest/${id}`));
};
export const deleteCrossfitBack = async (id) => {
  await deleteDoc(doc(getFirestore(), `CrossfitBack/${id}`));
};
export const deleteCrossfitShoulder = async (id) => {
  await deleteDoc(doc(getFirestore(), `CrossfitShoulder/${id}`));
};
export const deleteCrossfitArm = async (id) => {
  await deleteDoc(doc(getFirestore(), `CrossfitArm/${id}`));
};
export const deleteCrossfitLeg = async (id) => {
  await deleteDoc(doc(getFirestore(), `CrossfitLeg/${id}`));
};
export const deleteCrossfitCore = async (id) => {
  await deleteDoc(doc(getFirestore(), `CrossfitCore/${id}`));
};

export const updateCrossfitChest = async (CrossfitChest) => {
  try {
    await setDoc(
      doc(getFirestore(), `CrossfitChest/${CrossfitChest.id}`),
      CrossfitChest
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateCrossfitChest error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateCrossfitBack = async (CrossfitBack) => {
  try {
    await setDoc(
      doc(getFirestore(), `CrossfitBack/${CrossfitBack.id}`),
      CrossfitBack
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateCrossfitBack error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateCrossfitShoulder = async (CrossfitShoulder) => {
  try {
    await setDoc(
      doc(getFirestore(), `CrossfitShoulder/${CrossfitShoulder.id}`),
      CrossfitShoulder
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateCrossfitShoulder error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateCrossfitArm = async (CrossfitArm) => {
  try {
    await setDoc(
      doc(getFirestore(), `CrossfitArm/${CrossfitArm.id}`),
      CrossfitArm
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateCrossfitArm error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateCrossfitLeg = async (CrossfitLeg) => {
  try {
    await setDoc(
      doc(getFirestore(), `CrossfitLeg/${CrossfitLeg.id}`),
      CrossfitLeg
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateCrossfitLeg error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateCrossfitCore = async (CrossfitCore) => {
  try {
    await setDoc(
      doc(getFirestore(), `CrossfitCore/${CrossfitCore.id}`),
      CrossfitCore
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateCrossfitCore error: ', e);
    throw new Error('글 수정 실패');
  }
};

export const createCrossfitChest = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'CrossfitChest');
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
    console.log('createCrossfitChest error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createCrossfitBack = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'CrossfitBack');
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
    console.log('createCrossfitBack error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createCrossfitShoulder = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'CrossfitShoulder');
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
    console.log('createCrossfitShoulder error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createCrossfitArm = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'CrossfitArm');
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
    console.log('createCrossfitArm error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createCrossfitLeg = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'CrossfitLeg');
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
    console.log('createCrossfitLeg error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createCrossfitCore = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'CrossfitCore');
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
    console.log('createCrossfitCore error: ', e);
    throw new Error('글 작성 실패');
  }
};
