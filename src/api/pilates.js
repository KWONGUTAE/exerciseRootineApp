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

const getOptionForPilatesChest = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'PilatesChest');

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
const getOptionForPilatesBack = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'PilatesBack');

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
const getOptionForPilatesShoulder = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'PilatesShoulder');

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
const getOptionForPilatesArm = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'PilatesArm');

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
const getOptionForPilatesLeg = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'PilatesLeg');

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
const getOptionForPilatesCore = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'PilatesCore');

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

export const getPilatesChest = async ({ after, uid }) => {
  const option = getOptionForPilatesChest({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getPilatesBack = async ({ after, uid }) => {
  const option = getOptionForPilatesBack({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getPilatesShoulder = async ({ after, uid }) => {
  const option = getOptionForPilatesShoulder({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getPilatesArm = async ({ after, uid }) => {
  const option = getOptionForPilatesArm({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getPilatesLeg = async ({ after, uid }) => {
  const option = getOptionForPilatesLeg({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getPilatesCore = async ({ after, uid }) => {
  const option = getOptionForPilatesCore({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};

export const deletePilatesChest = async (id) => {
  await deleteDoc(doc(getFirestore(), `PilatesChest/${id}`));
};
export const deletePilatesBack = async (id) => {
  await deleteDoc(doc(getFirestore(), `PilatesBack/${id}`));
};
export const deletePilatesShoulder = async (id) => {
  await deleteDoc(doc(getFirestore(), `PilatesShoulder/${id}`));
};
export const deletePilatesArm = async (id) => {
  await deleteDoc(doc(getFirestore(), `PilatesArm/${id}`));
};
export const deletePilatesLeg = async (id) => {
  await deleteDoc(doc(getFirestore(), `PilatesLeg/${id}`));
};
export const deletePilatesCore = async (id) => {
  await deleteDoc(doc(getFirestore(), `PilatesCore/${id}`));
};

export const updatePilatesChest = async (PilatesChest) => {
  try {
    await setDoc(
      doc(getFirestore(), `PilatesChest/${PilatesChest.id}`),
      PilatesChest
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updatePilatesChest error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updatePilatesBack = async (PilatesBack) => {
  try {
    await setDoc(
      doc(getFirestore(), `PilatesBack/${PilatesBack.id}`),
      PilatesBack
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updatePilatesBack error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updatePilatesShoulder = async (PilatesShoulder) => {
  try {
    await setDoc(
      doc(getFirestore(), `PilatesShoulder/${PilatesShoulder.id}`),
      PilatesShoulder
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updatePilatesShoulder error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updatePilatesArm = async (PilatesArm) => {
  try {
    await setDoc(
      doc(getFirestore(), `PilatesArm/${PilatesArm.id}`),
      PilatesArm
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updatePilatesArm error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updatePilatesLeg = async (PilatesLeg) => {
  try {
    await setDoc(
      doc(getFirestore(), `PilatesLeg/${PilatesLeg.id}`),
      PilatesLeg
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updatePilatesLeg error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updatePilatesCore = async (PilatesCore) => {
  try {
    await setDoc(
      doc(getFirestore(), `PilatesCore/${PilatesCore.id}`),
      PilatesCore
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updatePilatesCore error: ', e);
    throw new Error('글 수정 실패');
  }
};

export const createPilatesChest = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'PilatesChest');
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
    console.log('createPilatesChest error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createPilatesBack = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'PilatesBack');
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
    console.log('createPilatesBack error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createPilatesShoulder = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'PilatesShoulder');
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
    console.log('createPilatesShoulder error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createPilatesArm = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'PilatesArm');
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
    console.log('createPilatesArm error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createPilatesLeg = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'PilatesLeg');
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
    console.log('createPilatesLeg error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createPilatesCore = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'PilatesCore');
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
    console.log('createPilatesCore error: ', e);
    throw new Error('글 작성 실패');
  }
};
