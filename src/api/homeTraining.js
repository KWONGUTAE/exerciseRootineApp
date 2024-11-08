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

const getOptionForHomeTrainingChest = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'HomeTrainingChest');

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
const getOptionForHomeTrainingBack = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'HomeTrainingBack');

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
const getOptionForHomeTrainingShoulder = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'HomeTrainingShoulder');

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
const getOptionForHomeTrainingArm = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'HomeTrainingArm');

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
const getOptionForHomeTrainingLeg = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'HomeTrainingLeg');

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
const getOptionForHomeTrainingCore = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'HomeTrainingCore');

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

export const getHomeTrainingChest = async ({ after, uid }) => {
  const option = getOptionForHomeTrainingChest({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getHomeTrainingBack = async ({ after, uid }) => {
  const option = getOptionForHomeTrainingBack({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getHomeTrainingShoulder = async ({ after, uid }) => {
  const option = getOptionForHomeTrainingShoulder({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getHomeTrainingArm = async ({ after, uid }) => {
  const option = getOptionForHomeTrainingArm({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getHomeTrainingLeg = async ({ after, uid }) => {
  const option = getOptionForHomeTrainingLeg({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getHomeTrainingCore = async ({ after, uid }) => {
  const option = getOptionForHomeTrainingCore({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};

export const deleteHomeTrainingChest = async (id) => {
  await deleteDoc(doc(getFirestore(), `HomeTrainingChest/${id}`));
};
export const deleteHomeTrainingBack = async (id) => {
  await deleteDoc(doc(getFirestore(), `HomeTrainingBack/${id}`));
};
export const deleteHomeTrainingShoulder = async (id) => {
  await deleteDoc(doc(getFirestore(), `HomeTrainingShoulder/${id}`));
};
export const deleteHomeTrainingArm = async (id) => {
  await deleteDoc(doc(getFirestore(), `HomeTrainingArm/${id}`));
};
export const deleteHomeTrainingLeg = async (id) => {
  await deleteDoc(doc(getFirestore(), `HomeTrainingLeg/${id}`));
};
export const deleteHomeTrainingCore = async (id) => {
  await deleteDoc(doc(getFirestore(), `HomeTrainingCore/${id}`));
};

export const updateHomeTrainingChest = async (HomeTrainingChest) => {
  try {
    await setDoc(
      doc(getFirestore(), `HomeTrainingChest/${HomeTrainingChest.id}`),
      HomeTrainingChest
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateHealthChest error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateHomeTrainingBack = async (HomeTrainingBack) => {
  try {
    await setDoc(
      doc(getFirestore(), `HomeTrainingBack/${HomeTrainingBack.id}`),
      HomeTrainingBack
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateHomeTrainingBack error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateHomeTrainingShoulder = async (HomeTrainingShoulder) => {
  try {
    await setDoc(
      doc(getFirestore(), `HomeTrainingShoulder/${HomeTrainingShoulder.id}`),
      HomeTrainingShoulder
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateHomeTrainingShoulder error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateHomeTrainingArm = async (HomeTrainingArm) => {
  try {
    await setDoc(
      doc(getFirestore(), `HomeTrainingArm/${HomeTrainingArm.id}`),
      HomeTrainingArm
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateHomeTrainingArm error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateHomeTrainingLeg = async (HomeTrainingLeg) => {
  try {
    await setDoc(
      doc(getFirestore(), `HomeTrainingLeg/${HomeTrainingLeg.id}`),
      HomeTrainingLeg
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateHomeTrainingLeg error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateHomeTrainingCore = async (HomeTrainingCore) => {
  try {
    await setDoc(
      doc(getFirestore(), `HomeTrainingCore/${HomeTrainingCore.id}`),
      HomeTrainingCore
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateHomeTrainingCore error: ', e);
    throw new Error('글 수정 실패');
  }
};

export const createHomeTrainingChest = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'HomeTrainingChest');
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
    console.log('createHomeTrainingChest error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createHomeTrainingBack = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'HomeTrainingBack');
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
    console.log('createHomeTrainingBack error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createHomeTrainingShoulder = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'HomeTrainingShoulder');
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
    console.log('createHomeTrainingShoulder error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createHomeTrainingArm = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'HomeTrainingArm');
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
    console.log('createHomeTrainingArm error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createHomeTrainingLeg = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'HomeTrainingLeg');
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
    console.log('createHomeTrainingLeg error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createHomeTrainingCore = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'HomeTrainingCore');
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
    console.log('createHomeTrainingCore error: ', e);
    throw new Error('글 작성 실패');
  }
};
