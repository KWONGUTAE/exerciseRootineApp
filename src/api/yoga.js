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

const getOptionForYogaChest = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'YogaChest');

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
const getOptionForYogaBack = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'YogaBack');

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
const getOptionForYogaShoulder = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'YogaShoulder');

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
const getOptionForYogaArm = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'YogaArm');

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
const getOptionForYogaLeg = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'YogaLeg');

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
const getOptionForYogaCore = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'YogaCore');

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

export const getYogaChest = async ({ after, uid }) => {
  const option = getOptionForYogaChest({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getYogaBack = async ({ after, uid }) => {
  const option = getOptionForYogaBack({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getYogaShoulder = async ({ after, uid }) => {
  const option = getOptionForYogaShoulder({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getYogaArm = async ({ after, uid }) => {
  const option = getOptionForYogaArm({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getYogaLeg = async ({ after, uid }) => {
  const option = getOptionForYogaLeg({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};
export const getYogaCore = async ({ after, uid }) => {
  const option = getOptionForYogaCore({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};

export const deleteYogaChest = async (id) => {
  await deleteDoc(doc(getFirestore(), `YogaChest/${id}`));
};
export const deleteYogaBack = async (id) => {
  await deleteDoc(doc(getFirestore(), `YogaBack/${id}`));
};
export const deleteYogaShoulder = async (id) => {
  await deleteDoc(doc(getFirestore(), `YogaShoulder/${id}`));
};
export const deleteYogaArm = async (id) => {
  await deleteDoc(doc(getFirestore(), `YogaArm/${id}`));
};
export const deleteYogaLeg = async (id) => {
  await deleteDoc(doc(getFirestore(), `YogaLeg/${id}`));
};
export const deleteYogaCore = async (id) => {
  await deleteDoc(doc(getFirestore(), `YogaCore/${id}`));
};

export const updateYogaChest = async (YogaChest) => {
  try {
    await setDoc(doc(getFirestore(), `YogaChest/${YogaChest.id}`), YogaChest);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateYogaChest error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateYogaBack = async (YogaBack) => {
  try {
    await setDoc(doc(getFirestore(), `YogaBack/${YogaBack.id}`), YogaBack);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateYogaBack error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateYogaShoulder = async (YogaShoulder) => {
  try {
    await setDoc(
      doc(getFirestore(), `YogaShoulder/${YogaShoulder.id}`),
      YogaShoulder
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateYogaShoulder error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateYogaArm = async (YogaArm) => {
  try {
    await setDoc(doc(getFirestore(), `YogaArm/${YogaArm.id}`), YogaArm);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateYogaArm error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateYogaLeg = async (YogaLeg) => {
  try {
    await setDoc(doc(getFirestore(), `YogaLeg/${YogaLeg.id}`), YogaLeg);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateYogaLeg error: ', e);
    throw new Error('글 수정 실패');
  }
};
export const updateYogaCore = async (YogaCore) => {
  try {
    await setDoc(doc(getFirestore(), `YogaCore/${YogaCore.id}`), YogaCore);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateYogaCore error: ', e);
    throw new Error('글 수정 실패');
  }
};

export const createYogaChest = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'YogaChest');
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
    console.log('createYogaChest error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createYogaBack = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'YogaBack');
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
    console.log('createYogaBack error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createYogaShoulder = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'YogaShoulder');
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
    console.log('createYogaShoulder error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createYogaArm = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'YogaArm');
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
    console.log('createYogaArm error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createYogaLeg = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'YogaLeg');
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
    console.log('createYogaLeg error: ', e);
    throw new Error('글 작성 실패');
  }
};
export const createYogaCore = async ({
  user,
  ExercisePhoto,
  ExerciseTitle,
  ExerciseExplanation,
  TypeOfEquipment,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'YogaCore');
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
    console.log('createYogaCore error: ', e);
    throw new Error('글 작성 실패');
  }
};
