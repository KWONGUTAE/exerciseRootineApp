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
  updateDoc,
  addDoc,
} from 'firebase/firestore';

export const createPost = async ({ photos, location, text, user }) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'posts');
    const documentRef = doc(collectionRef);
    const id = documentRef.id;
    await setDoc(documentRef, {
      id,
      photos,
      location,
      text,
      user: { uid, displayName, photoURL },
      createdTs: Date.now(),
    });
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('createPost error: ', e);
    throw new Error('글 작성 실패');
  }
};

const getOption = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'posts');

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

export const getPosts = async ({ after, uid }) => {
  const option = getOption({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};

export const deletePost = async (id) => {
  await deleteDoc(doc(getFirestore(), `posts/${id}`));
};

export const updatePost = async (post) => {
  try {
    await setDoc(doc(getFirestore(), `posts/${post.id}`), post);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updatePost error: ', e);
    throw new Error('글 수정 실패');
  }
};

const getOptionExerciseRootine = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'SaveExerciseRootine');

  return after
    ? query(
        collectionRef,
        where('userUid', '==', uid),
        orderBy('createdTs', 'desc'),
        startAfter(after),
        limit(10)
      )
    : query(
        collectionRef,
        where('userUid', '==', uid),
        orderBy('createdTs', 'desc'),
        limit(10)
      );
};

export const getExerciseRootine = async ({ after, uid }) => {
  const option = getOptionExerciseRootine({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};

const getOptionForHealthChest = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'HealthChest');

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

export const getHealthChest = async ({ after, uid }) => {
  const option = getOptionForHealthChest({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};

export const deleteHealthChest = async (id) => {
  await deleteDoc(doc(getFirestore(), `HealthChest/${id}`));
};

export const updateHealthChest = async (post) => {
  try {
    await setDoc(doc(getFirestore(), `HealthChest/${post.id}`), post);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateHealthChest error: ', e);
    throw new Error('글 수정 실패');
  }
};

export const getPostsByLocation = async ({ after, location }) => {
  const collectionRef = collection(getFirestore(), 'posts');

  const option = after
    ? query(
        collectionRef,
        where('location', '==', location),
        orderBy('createdTs', 'desc'),
        startAfter(after),
        limit(10)
      )
    : query(
        collectionRef,
        where('location', '==', location),
        orderBy('createdTs', 'desc'),
        limit(10)
      );

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};

export const createSelectDetailedExercise = async ({
  ExerciseTitle,
  ExerciseExplanation,
  ExercisePhoto,
  ExerciseItemsId,
  setCount,
  user,
  ExerciseEvent,
}) => {
  try {
    const { uid, displayName, photoURL } = user;
    const collectionRef = collection(getFirestore(), 'SelectDetailedExercise');
    const documentRef = doc(collectionRef);
    const id = documentRef.id;
    await setDoc(documentRef, {
      id,
      ExerciseTitle,
      ExerciseExplanation,
      ExerciseItemsId,
      ExercisePhoto,
      setCount,
      ExerciseEvent,
      user: { uid, displayName, photoURL },
      createdTs: Date.now(),
    });
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('createSelectDetailedExercise error: ', e);
    throw new Error('글 작성 실패');
  }
};

const getOptionForSelectDetailedExercise = ({ after, uid }) => {
  const collectionRef = collection(getFirestore(), 'SelectDetailedExercise');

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

export const getSelectDetailedExercise = async ({ after, uid }) => {
  const option = getOptionForSelectDetailedExercise({ after, uid });

  const documentSnapshot = await getDocs(option);
  const list = documentSnapshot.docs.map((doc) => doc.data());
  const last = documentSnapshot.docs[documentSnapshot.docs.length - 1];

  return { list, last };
};

export const deleteSelectDetailedExercise = async (id) => {
  await deleteDoc(doc(getFirestore(), `SelectDetailedExercise/${id}`));
};

// SelectDetailedExercise에 있는 나의 문서들을 모두 지우는 함수
export const deleteSelectDetailedExerciseByUserUID = async (uid) => {
  const db = getFirestore();

  try {
    // 해당 사용자의 모든 문서를 가져옵니다.
    const querySnapshot = await getDocs(
      query(
        collection(db, 'SelectDetailedExercise'),
        where('user.uid', '==', uid)
      )
    );

    // 각 문서를 순회하면서 삭제합니다.
    querySnapshot.forEach(async (doc) => {
      await deleteDoc(doc.ref);
    });

    console.log('문서 삭제가 완료되었습니다.');
  } catch (error) {
    console.error('문서 삭제 중 오류가 발생했습니다:', error);
    throw new Error('문서 삭제 실패');
  }
};

// SaveDaysExercise에 있는 나의 문서들을 모두 지우는 함수
export const deleteSaveDaysExerciseByUserUID = async (uid) => {
  const db = getFirestore();

  try {
    // 해당 사용자의 모든 문서를 가져옵니다.
    const querySnapshot = await getDocs(
      query(collection(db, 'SaveDaysExercise'), where('userUid', '==', uid))
    );

    // 각 문서를 순회하면서 삭제합니다.
    querySnapshot.forEach(async (doc) => {
      await deleteDoc(doc.ref);
    });

    console.log('문서 삭제가 완료되었습니다.');
  } catch (error) {
    console.error('문서 삭제 중 오류가 발생했습니다:', error);
    throw new Error('문서 삭제 실패');
  }
};

export const updateSelectDetailedExercise = async (SelectDetailedExercise) => {
  try {
    await setDoc(
      doc(
        getFirestore(),
        `SelectDetailedExercise/${SelectDetailedExercise.id}`
      ),
      SelectDetailedExercise
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('updateSelectDetailedExercise error: ', e);
    throw new Error('글 수정 실패');
  }
};

export const findMatchingSelectDetailedExercise = async (
  userUid,
  ExerciseItemsId
) => {
  const collectionRef = collection(getFirestore(), 'SelectDetailedExercise');

  const querySnapshot = await getDocs(
    query(
      collectionRef,
      where('user.uid', '==', userUid),
      where('ExerciseItemsId', '==', ExerciseItemsId)
    )
  );

  if (querySnapshot.empty) {
    return null; // 일치하는 문서가 없을 경우 null 반환
  }

  // 일치하는 문서의 ID 반환
  const matchingDocument = querySnapshot.docs[0];
  return matchingDocument.id;
};

// 세부 운동 선택 시 한 번 클릭했던 운동은 다른 화면을 넘어갔다가 와도 계속해서 선택이 되어있도록 하기 위해 만든 함수.
export const checkMatchingSelectDetailedHealth = async (
  userUid,
  ExerciseItemsId
) => {
  const collectionRef = collection(getFirestore(), 'SelectDetailedExercise');

  const querySnapshot = await getDocs(
    query(
      collectionRef,
      where('user.uid', '==', userUid),
      where('ExerciseItemsId', '==', ExerciseItemsId)
    )
  );

  return !querySnapshot.empty;
};

// 세부 운동 선택 시 해당 운동의 세트 수를 반환해주는 함수. 세트 수를 변경한 값을 유지하기 위한 함수.
export const getSelectDetailedExerciseCount = async (
  userUid,
  ExerciseItemsId
) => {
  const collectionRef = collection(getFirestore(), 'SelectDetailedExercise');

  const querySnapshot = await getDocs(
    query(
      collectionRef,
      where('user.uid', '==', userUid),
      where('ExerciseItemsId', '==', ExerciseItemsId)
    )
  );

  if (!querySnapshot.empty) {
    // Assuming there's only one document matching the criteria
    const doc = querySnapshot.docs[0];
    return doc.data().setCount || 0; // Return setCount field value, or 0 if not found
  } else {
    return 0; // No document found, return 0
  }
};

//세부 운동 선택에서 원하는 운동을 선택한 후 세트 수를 눌렀을 때 firebase의 문서필드에 count(세트 수)를 추가하는, 수정하는 함수.
export const updateSelectDetailedExerciseWithCount = async (
  userUid,
  ExerciseItemsId,
  setCount
) => {
  try {
    const querySnapshot = await getDocs(
      query(
        collection(getFirestore(), 'SelectDetailedExercise'),
        where('user.uid', '==', userUid),
        where('ExerciseItemsId', '==', ExerciseItemsId)
      )
    );

    querySnapshot.forEach(async (doc) => {
      try {
        const docRef = doc.ref;
        await updateDoc(docRef, {
          setCount: setCount,
        });
      } catch (e) {
        console.error('Error updating document:', e);
        throw new Error('문서 업데이트 실패');
      }
    });
  } catch (e) {
    console.error('Error getting documents:', e);
    throw new Error('문서 가져오기 실패');
  }
};

//무게나 시간 횟수 등을 입력하고 이를 업데이트 할 때 사용하는 함수
export const updateSelectDetailedExerciseWithWeightEctAndDay = async (
  userUid,
  ExerciseItemsId,
  day,
  weights,
  numbers,
  seconds,
  km
) => {
  try {
    const querySnapshot = await getDocs(
      query(
        collection(getFirestore(), 'SelectDetailedExercise'),
        where('user.uid', '==', userUid),
        where('id', '==', ExerciseItemsId)
      )
    );

    querySnapshot.forEach(async (doc) => {
      try {
        const docRef = doc.ref;
        const data = {
          day: day,
          weights: weights,
          numbers: numbers,
          seconds: seconds,
          km: km,
        };

        // 문서가 존재하는지 확인하고 setDoc 또는 updateDoc를 사용하여 업데이트합니다.
        if (doc.exists()) {
          await updateDoc(docRef, data);
        } else {
          await setDoc(docRef, data);
        }
      } catch (e) {
        console.error('Error updating document:', e);
        throw new Error('문서 업데이트 실패');
      }
    });
  } catch (e) {
    console.error('Error getting documents:', e);
    throw new Error('문서 가져오기 실패');
  }
};

//SelectDetailedExercise에 있는 문서들을 SaveDaysExercise 컬렉션에 복사하는 함수
export const copyDocumentsToSaveDaysExercise = async (uid, day) => {
  const db = getFirestore();

  try {
    // SelectDetailedExercise 컬렉션에서 해당 유저의 문서들을 가져옵니다.
    const querySnapshot = await getDocs(
      query(
        collection(db, 'SelectDetailedExercise'),
        where('user.uid', '==', uid)
      )
    );

    // 합칠 상위 문서를 생성합니다.
    const combinedData = [];

    querySnapshot.forEach((doc) => {
      combinedData.push(doc.data());
    });

    // 합친 데이터를 하나의 문서로 만들어 SaveDaysExercise 컬렉션에 저장합니다.
    await addDoc(collection(db, 'SaveDaysExercise'), {
      // 사용자의 UID 필드 추가
      userUid: uid,
      day: day,
      combinedExercises: combinedData,
    });

    console.log('문서 복사가 완료되었습니다.');
  } catch (error) {
    console.error('문서 복사 중 오류가 발생했습니다:', error);
    throw new Error('문서 복사 실패');
  }
};

// SaveExerciseRootine에 SaveDaysExercise의 문서들을 복사해서 저장하는 함수
const getSaveExerciseRootineCount = async (uid) => {
  const db = getFirestore();
  const querySnapshot = await getDocs(
    query(collection(db, 'SaveExerciseRootine'), where('userUid', '==', uid))
  );
  return querySnapshot.size;
};

export const copyDocumentsToSaveExerciseRootine = async (uid) => {
  const db = getFirestore();

  try {
    // SaveExerciseRootine 컬렉션에 해당 userUid를 가진 문서의 개수를 가져옵니다.
    const count = await getSaveExerciseRootineCount(uid);

    // createdTs 변수에 1을 더한 값을 할당합니다.
    const createdTs = count + 1;

    // SaveDaysExercise 컬렉션에서 해당 유저의 문서들을 가져옵니다.
    const querySnapshot = await getDocs(
      query(collection(db, 'SaveDaysExercise'), where('userUid', '==', uid))
    );

    // 합칠 상위 문서를 생성합니다.
    const combinedData = [];

    querySnapshot.forEach((doc) => {
      const data = doc.data();
      combinedData[data.day - 1] = data; // day 필드 값을 기준으로 순서대로 저장합니다.
    });

    // 합친 데이터를 하나의 문서로 만들어 SaveDaysExercise 컬렉션에 저장합니다.
    await addDoc(collection(db, 'SaveExerciseRootine'), {
      userUid: uid,
      createdTs: createdTs,
      combinedDays: combinedData,
    });

    console.log('문서 복사가 완료되었습니다.');
  } catch (error) {
    console.error('문서 복사 중 오류가 발생했습니다:', error);
    throw new Error('문서 복사 실패');
  }
};

//n일차 버튼의 스타일을 다르게 적용할 때 사용하는 함수
//예를 들어 1일차 루틴의 데이터가 저장되었는지 확인해주는 함수
export const checkDaysExistence = async (uid) => {
  const db = getFirestore();
  const daysExistence = {};

  try {
    const querySnapshot = await getDocs(
      query(collection(db, 'SaveDaysExercise'), where('userUid', '==', uid))
    );

    querySnapshot.forEach((doc) => {
      const data = doc.data();
      const day = data.day;

      if (day && !daysExistence.hasOwnProperty(day)) {
        daysExistence[day] = true;
      }
    });
  } catch (error) {
    console.error('Error checking days existence:', error);
    throw new Error('일별 데이터 확인 실패');
  }

  return daysExistence;
};
