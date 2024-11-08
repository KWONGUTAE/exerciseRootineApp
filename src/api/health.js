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

const getOptionForHealthChest = ({ after, uid, furniture }) => {
  const collectionRef = collection(getFirestore(), 'HealthChest');
  if (uid) {
    return after
      ? query(
          collectionRef,
          where('user.uid', '==', uid),
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          startAfter(after),
          limit(10)
        )
      : query(
          collectionRef,
          where('user.uid', '==', uid),
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          limit(10)
        );
  } else {
    return after
      ? query(
          collectionRef,
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          startAfter(after),
          limit(10)
        )
      : query(
          collectionRef,
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          limit(10)
        );
  }
};
const getOptionForHealthBack = ({ after, uid, furniture }) => {
  const collectionRef = collection(getFirestore(), 'HealthBack');

  if (uid) {
    return after
      ? query(
          collectionRef,
          where('user.uid', '==', uid),
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          startAfter(after),
          limit(10)
        )
      : query(
          collectionRef,
          where('user.uid', '==', uid),
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          limit(10)
        );
  } else {
    return after
      ? query(
          collectionRef,
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          startAfter(after),
          limit(10)
        )
      : query(
          collectionRef,
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          limit(10)
        );
  }
};
const getOptionForHealthShoulder = ({ after, uid, furniture }) => {
  const collectionRef = collection(getFirestore(), 'HealthShoulder');

  if (uid) {
    return after
      ? query(
          collectionRef,
          where('user.uid', '==', uid),
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          startAfter(after),
          limit(10)
        )
      : query(
          collectionRef,
          where('user.uid', '==', uid),
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          limit(10)
        );
  } else {
    return after
      ? query(
          collectionRef,
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          startAfter(after),
          limit(10)
        )
      : query(
          collectionRef,
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          limit(10)
        );
  }
};
const getOptionForHealthArm = ({ after, uid, furniture }) => {
  const collectionRef = collection(getFirestore(), 'HealthArm');

  if (uid) {
    return after
      ? query(
          collectionRef,
          where('user.uid', '==', uid),
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          startAfter(after),
          limit(10)
        )
      : query(
          collectionRef,
          where('user.uid', '==', uid),
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          limit(10)
        );
  } else {
    return after
      ? query(
          collectionRef,
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          startAfter(after),
          limit(10)
        )
      : query(
          collectionRef,
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          limit(10)
        );
  }
};
const getOptionForHealthLeg = ({ after, uid, furniture }) => {
  const collectionRef = collection(getFirestore(), 'HealthLeg');

  if (uid) {
    return after
      ? query(
          collectionRef,
          where('user.uid', '==', uid),
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          startAfter(after),
          limit(10)
        )
      : query(
          collectionRef,
          where('user.uid', '==', uid),
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          limit(10)
        );
  } else {
    return after
      ? query(
          collectionRef,
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          startAfter(after),
          limit(10)
        )
      : query(
          collectionRef,
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          limit(10)
        );
  }
};
const getOptionForHealthCore = ({ after, uid, furniture }) => {
  const collectionRef = collection(getFirestore(), 'HealthCore');

  if (uid) {
    return after
      ? query(
          collectionRef,
          where('user.uid', '==', uid),
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          startAfter(after),
          limit(10)
        )
      : query(
          collectionRef,
          where('user.uid', '==', uid),
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          limit(10)
        );
  } else {
    return after
      ? query(
          collectionRef,
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          startAfter(after),
          limit(10)
        )
      : query(
          collectionRef,
          furniture !== 'All' && where('TypeOfEquipment', '==', furniture),
          orderBy('createdTs', 'desc'),
          limit(10)
        );
  }
};

export const getHealthChest = async ({ after, uid, furniture }) => {
  const option = getOptionForHealthChest({ after, uid, furniture });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getHealthBack = async ({ after, uid, furniture }) => {
  const option = getOptionForHealthBack({ after, uid, furniture });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getHealthShoulder = async ({ after, uid, furniture }) => {
  const option = getOptionForHealthShoulder({ after, uid, furniture });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getHealthArm = async ({ after, uid, furniture }) => {
  const option = getOptionForHealthArm({ after, uid, furniture });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getHealthLeg = async ({ after, uid, furniture }) => {
  const option = getOptionForHealthLeg({ after, uid, furniture });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getHealthCore = async ({ after, uid, furniture }) => {
  const option = getOptionForHealthCore({ after, uid, furniture });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};

export const deleteHealthChest = async (id) => {
  await deleteDoc(doc(getFirestore(), `HealthChest/${id}`));
};
export const deleteHealthBack = async (id) => {
  await deleteDoc(doc(getFirestore(), `HealthBack/${id}`));
};
export const deleteHealthShoulder = async (id) => {
  await deleteDoc(doc(getFirestore(), `HealthShoulder/${id}`));
};
export const deleteHealthArm = async (id) => {
  await deleteDoc(doc(getFirestore(), `HealthArm/${id}`));
};
export const deleteHealthLeg = async (id) => {
  await deleteDoc(doc(getFirestore(), `HealthLeg/${id}`));
};
export const deleteHealthCore = async (id) => {
  await deleteDoc(doc(getFirestore(), `HealthCore/${id}`));
};

export const updateHealthChest = async (HealthChest) => {
  try {
    await setDoc(
      doc(getFirestore(), `HealthChest/${HealthChest.id}`),
      HealthChest
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateHealthChest error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateHealthBack = async (HealthBack) => {
  try {
    await setDoc(
      doc(getFirestore(), `HealthBack/${HealthBack.id}`),
      HealthBack
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateHealthBack error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateHealthShoulder = async (HealthShoulder) => {
  try {
    await setDoc(
      doc(getFirestore(), `HealthShoulder/${HealthShoulder.id}`),
      HealthShoulder
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateHealthShoulder error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateHealthArm = async (HealthArm) => {
  try {
    await setDoc(doc(getFirestore(), `HealthArm/${HealthArm.id}`), HealthArm);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateHealthArm error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateHealthLeg = async (HealthLeg) => {
  try {
    await setDoc(doc(getFirestore(), `HealthLeg/${HealthLeg.id}`), HealthLeg);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateHealthLeg error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateHealthCore = async (HealthCore) => {
  try {
    await setDoc(
      doc(getFirestore(), `HealthCore/${HealthCore.id}`),
      HealthCore
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateHealthCore error: ', e);
    throw new Error('글 수정 실패');
  }
};

export const createHealthChest = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'HealthChest');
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
    console.log('createHealthChest error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createHealthBack = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'HealthBack');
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
    console.log('createHealthBack error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createHealthShoulder = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'HealthShoulder');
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
    console.log('createHealthShoulder error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createHealthArm = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'HealthArm');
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
    console.log('createHealthArm error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createHealthLeg = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'HealthLeg');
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
    console.log('createHealthLeg error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createHealthCore = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'HealthCore');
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
    console.log('createHealthCore error: ', e);
    throw new Error('글 작성 실패');
  }
};
